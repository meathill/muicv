import type { Metadata } from 'next';
import { getWebsitePublishedPosts } from '@/lib/cms-content';

import { MarketingShell } from '../_content/marketing-shell';
import { PostsLayout } from '../_content/posts-layout';
import { postsListMetadata } from '../_page-meta';

export const metadata: Metadata = postsListMetadata({
  locale: 'zh-CN',
  title: '求职内容中心：简历、校招、面试与 offer 实战文章',
  description:
    '围绕简历、校招、面试、offer 和 AI agent 的求职文章。涵盖程序员简历优化、ATS 关键词、模拟面试、岗位匹配与求职决策，帮助你逐步拿 offer。',
});

export const revalidate = 3600;

export default async function PostsIndexPage() {
  const posts = await getWebsitePublishedPosts('zh-CN');

  return (
    <MarketingShell>
      <PostsLayout locale="zh-CN" active="all" allPosts={posts} />
    </MarketingShell>
  );
}
