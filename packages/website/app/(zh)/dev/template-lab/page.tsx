import { isJsonTemplateId, type TemplateLang } from '@muicv/shared';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { LAYOUT_FIXTURE_NAMES, type LayoutFixtureName } from '@/lib/render/fixtures';

import { TemplateLab } from './template-lab';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Template Lab',
  robots: { index: false, follow: false },
};

type Search = { template?: string; fixture?: string; lang?: string };

/**
 * 开发态模板实验室：12 套样式 × 6 种简历形状的纯 A4 目检台。
 * 生产环境直接 404；不进 sitemap、不被索引。
 */
export default async function TemplateLabPage({ searchParams }: { searchParams: Promise<Search> }) {
  if (process.env.NODE_ENV !== 'development') notFound();

  const params = await searchParams;
  const templateId = isJsonTemplateId(params.template) ? params.template : 't1-classic';
  const fixture: LayoutFixtureName = LAYOUT_FIXTURE_NAMES.includes(params.fixture as LayoutFixtureName)
    ? (params.fixture as LayoutFixtureName)
    : 'entry-level';
  const lang: TemplateLang = params.lang === 'en' ? 'en' : 'zh';

  return <TemplateLab initialTemplate={templateId} initialFixture={fixture} initialLang={lang} />;
}
