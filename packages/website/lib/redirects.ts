import type { NextConfig } from 'next';

export type WebsiteRedirect = Awaited<ReturnType<NonNullable<NextConfig['redirects']>>>[number];

export const MUISTORY_BLOG_BASE_URL = 'https://muistory.com/blog';

// 2026-11-30（issue #28）从 muicv CMS 删除、已迁至 muistory.com 的游戏书指南 slug。
// 历史上仅发布过 zh-CN（无前缀）与 en（/en 前缀）共 4 个 URL；
// 目标站 muistory.com 仅无前缀 /blog/<slug> 返回 200（/en/blog/<slug> 为 404，/zh/blog/<slug> 为 307）。
export const MIGRATED_MUISTORY_GUIDE_SLUGS = [
  'ai-agent-gamebook-creation-guide',
  'how-to-create-interactive-fiction-with-markdown',
] as const;

const MIGRATED_MUISTORY_GUIDE_REDIRECTS: WebsiteRedirect[] = MIGRATED_MUISTORY_GUIDE_SLUGS.flatMap((slug) => {
  const destination = `${MUISTORY_BLOG_BASE_URL}/${slug}`;
  return [
    {
      source: `/posts/guide/${slug}`,
      destination,
      statusCode: 301,
    },
    {
      source: `/en/posts/guide/${slug}`,
      destination,
      statusCode: 301,
    },
  ];
});

export const WEBSITE_REDIRECTS: WebsiteRedirect[] = [
  // /create 与 /en/create 从来不是 muicv.com 的页面：历史游戏书正文相对链接兜底跳站内下载页（issue #28）。
  { source: '/create', destination: '/download', permanent: true },
  { source: '/en/create', destination: '/en/download', permanent: true },
  // 已迁移至 muistory.com 的 4 个中英文游戏书指南旧 URL：跨域永久迁移统一返回 HTTP 301（issue #31）。
  ...MIGRATED_MUISTORY_GUIDE_REDIRECTS,
];
