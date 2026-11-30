import { isJsonTemplateId, type TemplateLang } from '@muicv/shared';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { jsonTemplates } from '@/app/(zh)/r/render/[token]/templates/registry';
import { LAYOUT_FIXTURE_NAMES, LAYOUT_FIXTURES, type LayoutFixtureName } from '@/lib/render/fixtures';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Template Preview',
  robots: { index: false, follow: false },
};

type Search = { template?: string; fixture?: string; lang?: string };

/** Template Lab dialog 用：单模板纯 A4 渲染，供 iframe 预览。 */
export default async function TemplateLabPreviewPage({ searchParams }: { searchParams: Promise<Search> }) {
  if (process.env.NODE_ENV !== 'development') notFound();

  const params = await searchParams;
  const templateId = isJsonTemplateId(params.template) ? params.template : 't1-classic';
  const fixture: LayoutFixtureName = LAYOUT_FIXTURE_NAMES.includes(params.fixture as LayoutFixtureName)
    ? (params.fixture as LayoutFixtureName)
    : 'entry-level';
  const lang: TemplateLang = params.lang === 'en' ? 'en' : 'zh';
  const Template = jsonTemplates[templateId];

  return (
    <div className="w-[794px] bg-white">
      <Template resume={LAYOUT_FIXTURES[fixture]} lang={lang} />
    </div>
  );
}
