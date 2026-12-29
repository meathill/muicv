import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { CONTENT_LOCALES, type SqlDatabase, type SqlStatement } from '@muicv/shared';

import { LOCALES } from '../app/(zh)/(marketing)/_i18n/locale.ts';
import { WEBSITE_CMS_DETAIL_REVALIDATE, WEBSITE_CMS_LIST_REVALIDATE } from '../lib/cms-content.ts';
import { loadWebsiteOpportunityById } from '../lib/opportunity-loader.ts';

const TEST_DIR = path.dirname(fileURLToPath(import.meta.url));
const WEBSITE_DIR = path.resolve(TEST_DIR, '..');
const APP_DIR = path.join(WEBSITE_DIR, 'app');
const PRERENDER_MANIFEST_PATH = path.join(WEBSITE_DIR, '.next', 'prerender-manifest.json');

type PrerenderRouteEntry = {
  initialRevalidateSeconds?: number | false;
  initialExpireSeconds?: number;
  srcRoute?: string | null;
};

type PrerenderManifest = {
  routes: Record<string, PrerenderRouteEntry>;
  dynamicRoutes: Record<string, unknown>;
};

function createFakeDb(handler: (sql: string, boundValues: unknown[]) => Promise<Record<string, unknown>[]>): {
  db: SqlDatabase;
  calls: Array<{ sql: string; boundValues: unknown[] }>;
} {
  const calls: Array<{ sql: string; boundValues: unknown[] }> = [];
  const db: SqlDatabase = {
    prepare(sql: string): SqlStatement {
      let boundValues: unknown[] = [];
      const statement: SqlStatement = {
        bind(...values: unknown[]) {
          boundValues = values;
          return statement;
        },
        async run() {
          calls.push({ sql, boundValues });
          return {};
        },
        async all<T = Record<string, unknown>>() {
          calls.push({ sql, boundValues });
          const results = (await handler(sql, boundValues)) as T[];
          return { results };
        },
      };
      return statement;
    },
  };
  return { db, calls };
}

test('loadWebsiteOpportunityById：D1 主键直读完整还原 published 与 expired 岗位，过滤非法 ID 且不冗余请求 CMS', async () => {
  const { db, calls } = createFakeDb(async (_sql, boundValues) => {
    const id = boundValues[0];
    if (id === 5424) {
      return [
        {
          id: 5424,
          title: 'Senior Program Manager, Contracts & Analytics',
          company: 'Coinbase',
          location: 'Remote - USA',
          workplace: 'remote',
          allowed_countries: '["us","ca"]',
          allowed_regions: '["north-america"]',
          utc_offset_min: '-8',
          utc_offset_max: -5,
          office_locations: '["San Francisco, CA"]',
          category: 'product',
          employment_type: 'Full-time',
          summary: 'Lead contracts analytics.',
          description_markdown: '## Responsibilities\n\nDrive analytics.',
          apply_url: 'https://www.coinbase.com/careers/positions/5424',
          source: 'greenhouse',
          source_id: 'gh-5424',
          dedupe_key: 'greenhouse:gh-5424',
          fingerprint: 'coinbase:senior-program-manager',
          posted_at: '2026-12-20 08:30:00',
          status: 'published',
          updated_at: '2026-12-21T10:00:00.000Z',
          tags_json: '["analytics","contracts"]',
        },
      ];
    }
    if (id === 663) {
      return [
        {
          id: 663,
          title: 'Archived Staff Engineer',
          company: 'Acme',
          location: null,
          workplace: 'hybrid',
          allowed_countries: null,
          allowed_regions: null,
          utc_offset_min: null,
          utc_offset_max: null,
          office_locations: null,
          category: 'engineering',
          employment_type: null,
          summary: null,
          description_markdown: 'Archived body',
          apply_url: 'https://acme.example/jobs/663',
          source: 'lever',
          source_id: 'lv-663',
          dedupe_key: 'lever:lv-663',
          fingerprint: 'acme:archived-staff-engineer',
          posted_at: '2026-10-01T00:00:00.000Z',
          status: 'expired',
          updated_at: null,
          tags_json: '[]',
        },
      ];
    }
    return [];
  });

  let cmsFetchCount = 0;
  async function unexpectedFetch(): Promise<Response> {
    cmsFetchCount += 1;
    throw new Error('不应触发远端 CMS fetch');
  }

  for (const invalidId of ['', '0', '-1', 'abc', '5424-slug', '5424/extra']) {
    const res = await loadWebsiteOpportunityById(invalidId, { db, fetchImpl: unexpectedFetch });
    assert.equal(res, null, `非法 ID ${invalidId} 应直接返回 null`);
  }
  assert.equal(calls.length, 0, '非法 ID 必须在触达 D1 前短路');

  const activeDoc = await loadWebsiteOpportunityById('5424', { db, fetchImpl: unexpectedFetch });
  assert.ok(activeDoc);
  assert.equal(activeDoc.id, '5424');
  assert.equal(activeDoc.status, 'published');
  assert.deepEqual(activeDoc.allowedCountries, ['US', 'CA']);
  assert.deepEqual(activeDoc.allowedRegions, ['north-america']);
  assert.equal(activeDoc.utcOffsetMin, -8);
  assert.equal(activeDoc.utcOffsetMax, -5);
  assert.deepEqual(activeDoc.officeLocations, ['San Francisco, CA']);
  assert.deepEqual(activeDoc.tags, ['analytics', 'contracts']);
  assert.ok(activeDoc.postedAt.startsWith('2026-12-20T'));
  assert.ok(calls[0]?.sql.includes("status IN ('published', 'expired')"));
  assert.deepEqual(calls[0]?.boundValues, [5424]);

  const expiredDoc = await loadWebsiteOpportunityById('663', { db, fetchImpl: unexpectedFetch });
  assert.equal(expiredDoc?.status, 'expired');

  const missingOrDraftDoc = await loadWebsiteOpportunityById('999999', { db, fetchImpl: unexpectedFetch });
  assert.equal(missingOrDraftDoc, null);
  assert.equal(cmsFetchCount, 0, 'D1 正常返回空集代表不存在或 draft，不应二次回源 CMS');
});

test('loadWebsiteOpportunityById：本地 D1 缺表平滑回退 CMS；生产 D1 故障或 CMS 5xx 直抛防 ISR 误缓存假 404', async () => {
  const { db: localDbWithoutCmsTable } = createFakeDb(async () => {
    throw new Error('D1_ERROR: no such table: opportunities: SQLITE_ERROR');
  });

  let seenUrl = '';
  const fallbackDoc = await loadWebsiteOpportunityById('5424', {
    db: localDbWithoutCmsTable,
    cmsBaseUrl: 'https://cms.muicv.com',
    revalidate: 3600,
    fetchImpl: async (input) => {
      seenUrl = String(input);
      return Response.json({
        docs: [
          {
            id: 5424,
            title: 'Senior Program Manager',
            company: 'Coinbase',
            applyUrl: 'https://www.coinbase.com/careers/5424',
            postedAt: '2026-12-20T00:00:00.000Z',
            source: 'greenhouse',
            status: 'published',
          },
        ],
      });
    },
  });
  assert.equal(fallbackDoc?.id, '5424');
  assert.ok(seenUrl.includes('/api/opportunities?'));
  assert.ok(seenUrl.includes('where%5Bstatus%5D%5Bin%5D=published%2Cexpired'));

  const { db: brokenProdDb } = createFakeDb(async () => {
    throw new Error('D1_ERROR: database connection lost');
  });
  await assert.rejects(
    () => loadWebsiteOpportunityById('5424', { db: brokenProdDb }),
    /database connection lost/,
    'D1 运行时 I/O 错误必须上抛触发不缓存的 500，绝不可吞错成 404',
  );

  await assert.rejects(
    () =>
      loadWebsiteOpportunityById('5424', {
        fetchImpl: async () => new Response('Bad Gateway', { status: 502 }),
      }),
    /HTTP 502/,
    'CMS 上游 502 必须上抛，防止 ISR 将瞬时故障写入 R2 404 缓存',
  );
});

test('路由缓存与隐私边界源码守卫：/jobs/o/[id] 与 /posts/[section] 启用 ISR，所有私有/鉴权路由维持 force-dynamic', () => {
  assert.equal(WEBSITE_CMS_LIST_REVALIDATE, 3600);
  assert.equal(WEBSITE_CMS_DETAIL_REVALIDATE, 604800);

  const opportunityPageSource = fs.readFileSync(
    path.join(APP_DIR, '(zh)', '(marketing)', 'jobs', 'o', '[id]', 'page.tsx'),
    'utf8',
  );
  assert.equal(opportunityPageSource.includes('force-dynamic'), false, '/jobs/o/[id] 不应再使用 force-dynamic');
  assert.match(opportunityPageSource, /export const revalidate = 3600;/);
  assert.match(opportunityPageSource, /export function generateStaticParams\(\)/);

  const zhPostSectionSource = fs.readFileSync(
    path.join(APP_DIR, '(zh)', '(marketing)', 'posts', '[section]', 'page.tsx'),
    'utf8',
  );
  assert.match(zhPostSectionSource, /export const revalidate = 3600;/);
  assert.match(zhPostSectionSource, /export function generateStaticParams\(\)/);

  const privateRouteFiles = [
    '(zh)/(dashboard)/layout.tsx',
    '(en)/en/(dashboard)/layout.tsx',
    '(zh)/admin/layout.tsx',
    '(zh)/preview/[token]/page.tsx',
    '(zh)/r/render/[token]/page.tsx',
    '(zh)/connect/page.tsx',
    '(en)/en/connect/page.tsx',
    '(zh)/(auth)/sign-in/page.tsx',
    '(zh)/(auth)/sign-up/page.tsx',
    '(en)/en/(auth)/sign-in/page.tsx',
    '(en)/en/(auth)/sign-up/page.tsx',
  ];
  for (const relPath of privateRouteFiles) {
    const content = fs.readFileSync(path.join(APP_DIR, relPath), 'utf8');
    assert.match(
      content,
      /export const dynamic = 'force-dynamic';/,
      `${relPath} 必须保持 force-dynamic 严禁进公开缓存`,
    );
  }
});

test('prerender-manifest 构建产物核验（issue #32）：9 语言首页与详情页恢复 604800s，列表页 3600s，/jobs/o/[id] 纳入按需 ISR 且零私有路由入缓存', (t) => {
  if (!fs.existsSync(PRERENDER_MANIFEST_PATH)) {
    t.skip('尚未执行 next build，跳过 prerender-manifest 产物断言');
    return;
  }

  const manifest = JSON.parse(fs.readFileSync(PRERENDER_MANIFEST_PATH, 'utf8')) as PrerenderManifest;

  // 1. 按需 ISR 动态路由必须包含 /jobs/o/[id]
  assert.ok('/jobs/o/[id]' in manifest.dynamicRoutes, 'prerender-manifest dynamicRoutes 缺少 /jobs/o/[id]');

  // 2. 全部 9 语言首页、about、contact 必须为 604800s（7 天），不能被 CMS fetch 压回 3600s
  for (const locale of LOCALES) {
    const homePath = locale === 'zh' ? '/' : `/${locale}`;
    const aboutPath = locale === 'zh' ? '/about' : `/${locale}/about`;
    const contactPath = locale === 'zh' ? '/contact' : `/${locale}/contact`;
    const downloadPath = locale === 'zh' ? '/download' : `/${locale}/download`;
    const pricingPath = locale === 'zh' ? '/pricing' : `/${locale}/pricing`;

    assert.equal(manifest.routes[homePath]?.initialRevalidateSeconds, 604800, `${homePath} 应为 604800s ISR`);
    assert.equal(manifest.routes[aboutPath]?.initialRevalidateSeconds, 604800, `${aboutPath} 应为 604800s ISR`);
    assert.equal(manifest.routes[contactPath]?.initialRevalidateSeconds, 604800, `${contactPath} 应为 604800s ISR`);
    assert.equal(manifest.routes[downloadPath]?.initialRevalidateSeconds, 300, `${downloadPath} 应为 300s ISR`);
    assert.equal(manifest.routes[pricingPath]?.initialRevalidateSeconds, false, `${pricingPath} 应为纯静态`);
  }

  // 3. 全部 9 语言文章列表与 3 个分区列表（含中文 /posts/jobs 等）、/skills、/changelog、/sitemap.xml 为 3600s
  for (const locale of CONTENT_LOCALES) {
    const prefix = locale === 'zh-CN' ? '' : `/${locale}`;
    assert.equal(manifest.routes[`${prefix}/posts`]?.initialRevalidateSeconds, 3600, `${prefix}/posts 应预渲染 3600s`);
    for (const section of ['jobs', 'product', 'guide']) {
      const sectionPath = `${prefix}/posts/${section}`;
      assert.equal(manifest.routes[sectionPath]?.initialRevalidateSeconds, 3600, `${sectionPath} 应预渲染 3600s`);
    }
  }
  assert.equal(manifest.routes['/skills']?.initialRevalidateSeconds, 3600);
  assert.equal(manifest.routes['/changelog']?.initialRevalidateSeconds, 3600);
  assert.equal(manifest.routes['/sitemap.xml']?.initialRevalidateSeconds, 3600);

  // 4. 所有已预渲染的文章详情页、Skill 详情页、模板详情页均须保持 604800s
  for (const [routePath, entry] of Object.entries(manifest.routes)) {
    const isPostDetail = /^(?:\/[a-z]{2})?\/posts\/(?:jobs|product|guide)\/[^/]+$/.test(routePath);
    const isSkillDetail = /^\/skills\/[^/]+$/.test(routePath);
    const isTemplateDetail = /^(?:\/en)?\/templates\/[^/]+$/.test(routePath);
    if (isPostDetail || isSkillDetail || isTemplateDetail) {
      assert.equal(entry.initialRevalidateSeconds, 604800, `详情页 ${routePath} 应为 604800s ISR`);
    }
  }

  // 5. 隐私红线：任何登录态、控制台、后台、预览或 API 路由不得出现在预渲染静态/ISR 清单中
  const forbiddenPrefixes = [
    '/dashboard',
    '/en/dashboard',
    '/admin',
    '/preview/',
    '/r/render/',
    '/connect',
    '/en/connect',
    '/sign-in',
    '/en/sign-in',
    '/sign-up',
    '/en/sign-up',
    '/api/',
  ];
  const allCachedKeys = [...Object.keys(manifest.routes), ...Object.keys(manifest.dynamicRoutes)];
  for (const cachedKey of allCachedKeys) {
    for (const prefix of forbiddenPrefixes) {
      assert.equal(cachedKey.startsWith(prefix), false, `私有/动态路由 ${cachedKey} 严禁进入 prerender-manifest`);
    }
  }
});
