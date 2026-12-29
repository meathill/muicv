import { POST_SECTION_META, type PostSection } from '@muicv/shared';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getWebsitePublishedPosts } from '@/lib/cms-content';

import { MarketingShell } from '../../_content/marketing-shell';
import { PostsLayout } from '../../_content/posts-layout';
import { postsListMetadata } from '../../_page-meta';

export const revalidate = 3600;

type Params = { section: string };

function isPostSection(value: string): value is PostSection {
  return value === 'jobs' || value === 'product' || value === 'guide';
}

export function generateStaticParams() {
  return (['jobs', 'product', 'guide'] as const).map((section) => ({ section }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const resolvedParams = await params;
  if (!isPostSection(resolvedParams.section)) return {};
  const meta = POST_SECTION_META[resolvedParams.section];
  const sectionTitle =
    resolvedParams.section === 'jobs'
      ? '求职博文：校招社招简历面试与 offer 决策指南'
      : resolvedParams.section === 'product'
        ? '产品文章：Mui 简历功能与能力说明'
        : '使用教程：下载、素材整理、简历与面试复盘';
  return postsListMetadata({
    locale: 'zh-CN',
    section: resolvedParams.section,
    title: sectionTitle,
    description: meta.description,
  });
}

export default async function PostSectionPage({ params }: { params: Promise<Params> }) {
  const resolvedParams = await params;
  if (!isPostSection(resolvedParams.section)) notFound();

  // 取全量用于侧边栏计数，当前分类的过滤在 PostsLayout 内完成。
  const posts = await getWebsitePublishedPosts('zh-CN');

  return (
    <MarketingShell>
      <PostsLayout locale="zh-CN" active={resolvedParams.section} allPosts={posts} />
    </MarketingShell>
  );
}
