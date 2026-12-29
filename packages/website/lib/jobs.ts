import {
  fetchAllCmsOpportunities,
  INDEXABLE_SOURCES,
  type JobSearchRequest,
  type JobSearchResponse,
  type SqlDatabase,
  searchJobs,
} from '@muicv/shared';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { headers } from 'next/headers';
import { cache } from 'react';

import { loadWebsiteOpportunityById } from './opportunity-loader';

/**
 * /jobs 统一岗位频道的数据入口：列表 / 搜索统一走 api `/jobs/search`（与桌面端同一套逻辑），
 * 采集岗位详情直读 CMS。
 */

type ServiceFetcher = { fetch: typeof fetch };

async function apiFetch(): Promise<typeof fetch> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    const binding = (env as unknown as { MUICV_API?: ServiceFetcher }).MUICV_API;
    if (binding) return (input, init) => binding.fetch(input, init);
  } catch {
    /* 本地 next dev 无 Cloudflare context，走公网 */
  }
  return fetch;
}

export async function searchWebsiteJobs(req: JobSearchRequest): Promise<JobSearchResponse | null> {
  const fetchImpl = await apiFetch();
  // service binding 请求没有 cf-connecting-ip，把访客 IP 透传给 api 做匿名限流
  const clientIp = (await headers()).get('cf-connecting-ip') ?? '';
  try {
    return await searchJobs(req, {
      baseUrl: process.env.MUICV_API_URL ?? 'https://api.muicv.com',
      fetchImpl: (input, init) =>
        fetchImpl(input, { ...init, headers: { ...(init?.headers ?? {}), 'x-muicv-client-ip': clientIp } }),
    });
  } catch {
    return null;
  }
}

/** sitemap 数据与路由 ISR 对齐；不显式设置时 force-cache 会被 Next 当成约一年。 */
const CMS_REVALIDATE_SECONDS = 3600;

function cmsBaseOptions() {
  const baseUrl = process.env.MUICV_CMS_URL;
  return baseUrl ? { baseUrl } : {};
}

function tryGetWebsiteDb(): SqlDatabase | null {
  if (process.env.NEXT_PHASE === 'phase-production-build') return null;
  try {
    const { env } = getCloudflareContext();
    return (env as unknown as { MUICV_DB?: SqlDatabase }).MUICV_DB ?? null;
  } catch {
    return null;
  }
}

function sitemapCmsOptions() {
  return { ...cmsBaseOptions(), cache: 'force-cache' as const, revalidate: CMS_REVALIDATE_SECONDS };
}

// React.cache 保证同一次请求内 generateMetadata 与页面正文共享同一次查询；
// 运行时优先直读与 CMS 共库的 MUICV_DB（主键单表+标签子查询 ~5ms），无绑定或本地缺表时回退 CMS REST。
export const getWebsiteOpportunity = cache(function getWebsiteOpportunity(id: string) {
  const baseUrl = process.env.MUICV_CMS_URL;
  return loadWebsiteOpportunityById(id, {
    db: tryGetWebsiteDb(),
    ...(baseUrl ? { cmsBaseUrl: baseUrl } : {}),
    revalidate: CMS_REVALIDATE_SECONDS,
  });
});

/** sitemap 用：全部在架的可收录岗位（Remotive 条款不允许转投搜索引擎，排除）。 */
export function getSitemapOpportunities() {
  return fetchAllCmsOpportunities(
    { pageSize: 500, onlySources: INDEXABLE_SOURCES, omitDescription: true },
    sitemapCmsOptions(),
  );
}
