import {
  CONTENT_LOCALES,
  type ContentLocale,
  type ContentPost,
  contentLocalePrefix,
  type PostSection,
  type SkillCatalogItem,
} from '@muicv/shared';
import type { Metadata } from 'next';

import { EN_ROUTES, fromContentLocale, LOCALES, LOCALIZED_ROUTES, type Locale, localizedHref } from './_i18n/locale.ts';

const SITE_URL = 'https://muicv.com';

export const SOCIAL_IMAGE_ALT = 'MuiCV · AI 求职工作台——把真实经历整理成更好的简历';
export const DEFAULT_OPEN_GRAPH_IMAGE = {
  url: '/opengraph-image.png',
  width: 1200,
  height: 630,
  alt: SOCIAL_IMAGE_ALT,
};
export const DEFAULT_TWITTER_IMAGE = {
  url: '/twitter-image.png',
  width: 1200,
  height: 630,
  alt: SOCIAL_IMAGE_ALT,
};

// hreflang 的 locale 键：默认语言用 zh-CN，其余与 URL 段同名。
function hreflangKey(locale: Locale): string {
  return locale === 'zh' ? 'zh-CN' : locale;
}

export function ogLocale(locale: Locale): string {
  return locale === 'zh' ? 'zh_CN' : locale === 'en' ? 'en_US' : locale;
}

function siteBrandName(locale: Locale): string {
  return locale === 'zh' ? 'Mui简历' : 'MuiCV';
}

// 由 LOCALIZED_ROUTES / EN_ROUTES 推导 hreflang：9 语言齐备的页面列全 9 条，
// 只有英文版的列 zh/en，都没有的只列默认语言——避免指向 404（对 SEO 有害）。
// zh/en 与新语言页共用同一函数，保证各语言页的 hreflang 互指对称。
export function alternateLanguages(path: string): Record<string, string> {
  const base = path.split(/[?#]/)[0] || '/';
  const matches = (routes: readonly string[]) => routes.some((p) => base === p || base.startsWith(`${p}/`));
  const locales: Locale[] = matches(LOCALIZED_ROUTES) ? [...LOCALES] : matches(EN_ROUTES) ? ['zh', 'en'] : ['zh'];
  const languages: Record<string, string> = {};
  for (const locale of locales) languages[hreflangKey(locale)] = localizedHref(locale, path);
  return languages;
}

// 营销页统一 metadata：canonical 自指 + hreflang 互指 + 完整 openGraph/twitter。
// title 为纯串，走各自 layout 的模板（zh ' · Mui简历' / 其它 ' · MuiCV'）。首页用 title.absolute。
export function pageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: string;
  title: string | { absolute: string };
  description: string;
}): Metadata {
  const canonical = localizedHref(locale, path);
  const languages = { ...alternateLanguages(path), 'x-default': path };
  const plainTitle = typeof title === 'string' ? title : title.absolute;
  return {
    title,
    description,
    alternates: { canonical, languages },
    openGraph: {
      type: 'website',
      siteName: siteBrandName(locale),
      url: `${SITE_URL}${canonical}`,
      locale: ogLocale(locale),
      title: plainTitle,
      description,
      images: [DEFAULT_OPEN_GRAPH_IMAGE],
    },
    twitter: { card: 'summary_large_image', title: plainTitle, description, images: [DEFAULT_TWITTER_IMAGE] },
  };
}

// 单语页面（暂无 /en/... 对应版本）metadata：canonical 自指 + 完整 openGraph/twitter，
// 不放 hreflang languages（放了会指向一个不存在的 /en/... 404）。
// 一旦这批路由有了英文版，改用 pageMetadata()。
export function soloPageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: 'Mui简历',
      url: `${SITE_URL}${path}`,
      locale: 'zh_CN',
      title,
      description,
      images: [DEFAULT_OPEN_GRAPH_IMAGE],
    },
    twitter: { card: 'summary_large_image', title, description, images: [DEFAULT_TWITTER_IMAGE] },
  };
}

// 文章列表与分区页在 9 种语言下全部存在，统一输出 9 语言 + x-default，确保中/外文列表页完全对称互指。
export function postListAlternateLanguages(section?: PostSection): Record<string, string> {
  const defaultPath = section ? `/posts/${section}` : '/posts';
  const languages: Record<string, string> = {};
  for (const locale of CONTENT_LOCALES) {
    const prefix = contentLocalePrefix(locale);
    languages[locale] = `${prefix}${defaultPath}`;
  }
  languages['x-default'] = defaultPath;
  return languages;
}

// 9 语言博客列表页与分区页统一 metadata：显式声明 openGraph / twitter 图片与 canonical 对齐的 og:url。
export function postsListMetadata({
  locale,
  section,
  title,
  description,
}: {
  locale: ContentLocale;
  section?: PostSection;
  title: string;
  description: string;
}): Metadata {
  const siteLocale = fromContentLocale(locale);
  const prefix = contentLocalePrefix(locale);
  const canonical = section ? `${prefix}/posts/${section}` : `${prefix}/posts`;
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: postListAlternateLanguages(section),
    },
    openGraph: {
      type: 'website',
      siteName: siteBrandName(siteLocale),
      url: `${SITE_URL}${canonical}`,
      locale: ogLocale(siteLocale),
      title,
      description,
      images: [DEFAULT_OPEN_GRAPH_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [DEFAULT_TWITTER_IMAGE],
    },
  };
}

type PostSeoFields = Pick<
  ContentPost,
  'section' | 'slug' | 'seoTitle' | 'seoDescription' | 'keywords' | 'publishedAt' | 'updatedAt'
>;

// 9 语言文章详情页统一 metadata。
// 不显式传入 openGraph.images 与 twitter.images：由同级目录的 opengraph-image.tsx 生成专属动态文章卡片，
// Next.js postProcessMetadata 会自动将该动态 OG 图同步给 twitter:image，避免回退静态默认图或重复渲染两套路由。
export function postDetailMetadata({
  locale,
  post,
  languages,
}: {
  locale: ContentLocale;
  post: PostSeoFields;
  languages: Record<string, string>;
}): Metadata {
  const siteLocale = fromContentLocale(locale);
  const canonical = `${contentLocalePrefix(locale)}/posts/${post.section}/${post.slug}`;
  return {
    title: post.seoTitle,
    description: post.seoDescription,
    keywords: post.keywords,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      type: 'article',
      siteName: siteBrandName(siteLocale),
      url: `${SITE_URL}${canonical}`,
      locale: ogLocale(siteLocale),
      title: post.seoTitle,
      description: post.seoDescription,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seoTitle,
      description: post.seoDescription,
    },
  };
}

type SkillSeoFields = Pick<
  SkillCatalogItem,
  'slug' | 'seoTitle' | 'seoDescription' | 'keywords' | 'publishedAt' | 'updatedAt'
>;

// Skill 详情页 metadata：同级有 skills/[slug]/opengraph-image.tsx 动态图，显式声明 twitter 文案以防串台首页标题。
export function skillDetailMetadata(skill: SkillSeoFields): Metadata {
  const canonical = `/skills/${skill.slug}`;
  return {
    title: skill.seoTitle,
    description: skill.seoDescription,
    keywords: skill.keywords,
    alternates: { canonical },
    openGraph: {
      type: 'article',
      siteName: 'Mui简历',
      url: `${SITE_URL}${canonical}`,
      locale: 'zh_CN',
      title: skill.seoTitle,
      description: skill.seoDescription,
      publishedTime: skill.publishedAt,
      modifiedTime: skill.updatedAt,
    },
    twitter: {
      card: 'summary_large_image',
      title: skill.seoTitle,
      description: skill.seoDescription,
    },
  };
}
