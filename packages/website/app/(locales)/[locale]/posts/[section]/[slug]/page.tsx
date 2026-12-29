import { CONTENT_LOCALES, type ContentLocale, type PostSection } from '@muicv/shared';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MarketingShell } from '@/app/(zh)/(marketing)/_content/marketing-shell';
import { PostDetailView } from '@/app/(zh)/(marketing)/_content/post-detail-view';
import { fromContentLocale } from '@/app/(zh)/(marketing)/_i18n/locale';
import { postDetailMetadata } from '@/app/(zh)/(marketing)/_page-meta';
import { getPostAlternateLanguages, getWebsitePostBySlug, getWebsitePublishedPosts } from '@/lib/cms-content';

export const revalidate = 604800;

type Params = { locale: string; section: string; slug: string };

function isLocale(value: string): value is ContentLocale {
  return (CONTENT_LOCALES as readonly string[]).includes(value);
}

function isPostSection(value: string): value is PostSection {
  return value === 'jobs' || value === 'product' || value === 'guide';
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, section, slug } = await params;
  if (!isLocale(locale) || !isPostSection(section)) return {};
  const post = await getWebsitePostBySlug(locale, section, slug);
  if (!post) return {};
  // 只链到确实有译文的语言，避免 hreflang 指向 404。
  const languages = await getPostAlternateLanguages(post.section, post.slug);
  return postDetailMetadata({ locale, post, languages });
}

export async function generateStaticParams() {
  const params: Array<{ locale: string; section: PostSection; slug: string }> = [];
  for (const locale of CONTENT_LOCALES) {
    if (locale === 'zh-CN') continue;
    const posts = await getWebsitePublishedPosts(locale);
    for (const post of posts) {
      params.push({ locale, section: post.section, slug: post.slug });
    }
  }
  return params;
}

export default async function LocalePostDetailPage({ params }: { params: Promise<Params> }) {
  const { locale, section, slug } = await params;
  if (!isLocale(locale) || !isPostSection(section)) notFound();
  const post = await getWebsitePostBySlug(locale, section, slug);
  if (!post) notFound();

  // 语言切换器只显示真实有译文的语言，避免链到不存在的 /<locale>/posts/... 404。
  const languages = await getPostAlternateLanguages(post.section, post.slug);
  const availableLocales = (Object.keys(languages) as ContentLocale[]).map(fromContentLocale);

  return (
    <MarketingShell locale={fromContentLocale(locale)} availableLocales={availableLocales}>
      <PostDetailView locale={locale} post={post} />
    </MarketingShell>
  );
}
