import { type ContentLocale, contentLocalePrefix, isContentLocale } from '@muicv/shared';

import {
  type CmsArticleDocument,
  CmsAuthError,
  type CmsChangelogDocument,
  type CmsPostDocument,
  type CmsSkillDocument,
} from './payload-client.ts';

export type ToolTextResult = {
  isError?: boolean;
  content: Array<{
    type: 'text';
    text: string;
  }>;
};

const ARTICLE_SITE_URLS: Record<string, string> = {
  muicv: 'https://muicv.com',
  dyqr: 'https://dyqr.net',
  taomenu: 'https://taomenu.com',
  muirouter: 'https://muirouter.com',
  gamebook: 'https://muistory.com',
  muistory: 'https://muistory.com',
};

function cmsAdminBaseUrl(): string {
  return process.env.MUICV_CMS_URL ?? 'https://cms.muicv.com';
}

export async function withToolErrors(callback: () => Promise<ToolTextResult>): Promise<ToolTextResult> {
  try {
    return await callback();
  } catch (error: unknown) {
    return errorResult(formatErrorMessage(error));
  }
}

export function jsonResult(value: unknown): ToolTextResult {
  return {
    content: [
      {
        type: 'text' as const,
        text: JSON.stringify(value, null, 2),
      },
    ],
  };
}

export function errorResult(message: string): ToolTextResult {
  return {
    isError: true,
    content: [
      {
        type: 'text' as const,
        text: message,
      },
    ],
  };
}

export function formatErrorMessage(error: unknown): string {
  if (error instanceof CmsAuthError) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return String(error);
}

export function toPostResult(
  post: Pick<CmsPostDocument, 'id' | 'slug' | 'locale' | 'section' | 'status' | 'title' | 'updatedAt'>,
) {
  const prefix = isContentLocale(post.locale)
    ? contentLocalePrefix(post.locale as ContentLocale)
    : post.locale === 'zh-CN'
      ? ''
      : `/${post.locale}`;
  return {
    id: post.id,
    slug: post.slug,
    locale: post.locale,
    section: post.section,
    status: post.status,
    title: post.title,
    url: `https://muicv.com${prefix}/posts/${post.section}/${post.slug}`,
    cmsUrl: `${cmsAdminBaseUrl()}/admin/collections/posts/${post.id}`,
    updatedAt: post.updatedAt,
  };
}

export function toSkillResult(
  skill: Pick<CmsSkillDocument, 'id' | 'slug' | 'status' | 'title' | 'publisher' | 'updatedAt'>,
) {
  return {
    id: skill.id,
    slug: skill.slug,
    status: skill.status,
    title: skill.title,
    publisher: skill.publisher,
    url: `https://muicv.com/skills/${skill.slug}`,
    cmsUrl: `${cmsAdminBaseUrl()}/admin/collections/skillExtensions/${skill.id}`,
    updatedAt: skill.updatedAt,
  };
}

export function toChangelogResult(
  item: Pick<CmsChangelogDocument, 'id' | 'slug' | 'status' | 'title' | 'version' | 'updatedAt'>,
) {
  return {
    id: item.id,
    slug: item.slug,
    status: item.status,
    title: item.title,
    version: item.version,
    url: 'https://muicv.com/changelog',
    cmsUrl: `${cmsAdminBaseUrl()}/admin/collections/changelog/${item.id}`,
    updatedAt: item.updatedAt,
  };
}

export function toArticleResult(
  article: Pick<CmsArticleDocument, 'id' | 'site' | 'slug' | 'locale' | 'status' | 'title' | 'updatedAt'>,
) {
  const base = ARTICLE_SITE_URLS[article.site] ?? 'https://muistory.com';
  return {
    id: article.id,
    site: article.site,
    slug: article.slug,
    locale: article.locale,
    status: article.status,
    title: article.title,
    url: `${base}/blog/${article.slug}`,
    cmsUrl: `${cmsAdminBaseUrl()}/admin/collections/articles/${article.id}`,
    updatedAt: article.updatedAt,
  };
}
