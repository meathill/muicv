import {
  CONTENT_LOCALES,
  type ContentLocale,
  DEFAULT_CONTENT_LOCALE,
  fetchCmsPostBySlug,
  fetchCmsPublishedChangelog,
  fetchCmsPublishedPosts,
  fetchCmsPublishedSkills,
  fetchCmsSkillBySlug,
  type PostSection,
} from '@muicv/shared';
import { postListAlternateLanguages } from '../app/(zh)/(marketing)/_page-meta.ts';
import { postAlternateLanguages } from './post-alternates.ts';

const WEBSITE_CMS_CACHE = 'force-cache' as const;
// Next.js 会取 min(page.revalidate, fetch.revalidate) 作为路由实际 ISR 周期：
// 列表页与 sitemap 走 1 小时（3600s），首页与文章/Skill 详情页走 1 周（604800s），严禁混用短 TTL 压低长效页缓存。
export const WEBSITE_CMS_LIST_REVALIDATE = 3600;
export const WEBSITE_CMS_DETAIL_REVALIDATE = 604800;

function getCmsOptions(revalidate: number = WEBSITE_CMS_LIST_REVALIDATE) {
  const baseUrl = process.env.MUICV_CMS_URL;
  return {
    ...(baseUrl ? { baseUrl } : {}),
    cache: WEBSITE_CMS_CACHE,
    revalidate,
  };
}

export function getWebsitePublishedPosts(
  locale: ContentLocale = DEFAULT_CONTENT_LOCALE,
  section?: PostSection,
  revalidate: number = WEBSITE_CMS_LIST_REVALIDATE,
) {
  return fetchCmsPublishedPosts(locale, section, getCmsOptions(revalidate));
}

export function getWebsitePostBySlug(locale: ContentLocale, section: PostSection, slug: string) {
  return fetchCmsPostBySlug(locale, section, slug, getCmsOptions(WEBSITE_CMS_DETAIL_REVALIDATE));
}

export function getWebsitePublishedSkills(revalidate: number = WEBSITE_CMS_LIST_REVALIDATE) {
  return fetchCmsPublishedSkills(getCmsOptions(revalidate));
}

export function getWebsiteSkillBySlug(slug: string) {
  return fetchCmsSkillBySlug(slug, getCmsOptions(WEBSITE_CMS_DETAIL_REVALIDATE));
}

export function getWebsitePublishedChangelog(revalidate: number = WEBSITE_CMS_LIST_REVALIDATE) {
  return fetchCmsPublishedChangelog(getCmsOptions(revalidate));
}

/**
 * 某篇文章在各语言下真实存在的 URL 映射（用于 hreflang / sitemap alternates）。
 * 只收录确实有译文的语言——不存在的语言链过去是 404，对 SEO 有害。
 * 详情页路由周期为 1 周（604800s），此处同步使用长效 TTL，避免把详情页压回 3600s。
 * 规则实现见 postAlternateLanguages（与 sitemap 共用）。
 */
export async function getPostAlternateLanguages(section: PostSection, slug: string): Promise<Record<string, string>> {
  const lists = await Promise.all(
    CONTENT_LOCALES.map(
      async (locale) =>
        [locale, await getWebsitePublishedPosts(locale, undefined, WEBSITE_CMS_DETAIL_REVALIDATE)] as const,
    ),
  );
  const postsByLocale = Object.fromEntries(lists) as Record<
    ContentLocale,
    Awaited<ReturnType<typeof getWebsitePublishedPosts>>
  >;
  return postAlternateLanguages(postsByLocale, section, slug, '');
}

// 文章列表页（含分类页）在各语言下都存在，hreflang 规则统一收口到 _page-meta。
export function getListAlternateLanguages(section?: PostSection): Record<string, string> {
  return postListAlternateLanguages(section);
}
