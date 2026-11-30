import { isJsonTemplateId, JSON_TEMPLATE_IDS, TEMPLATE_META, type TemplateLang } from '@muicv/shared';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { planResumeLayout } from '@/app/(zh)/r/render/[token]/templates/kit/plan';
import { jsonTemplates } from '@/app/(zh)/r/render/[token]/templates/registry';
import { LAYOUT_FIXTURE_NAMES, LAYOUT_FIXTURES, type LayoutFixtureName } from '@/lib/render/fixtures';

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
  const data = LAYOUT_FIXTURES[fixture];
  const Template = jsonTemplates[templateId];
  const plan = planResumeLayout(data, templateId, lang);

  function href(patch: Partial<Search>): string {
    const query = new URLSearchParams({ template: templateId, fixture, lang, ...patch });
    return `/dev/template-lab?${query.toString()}`;
  }

  return (
    <div className="min-h-screen bg-paper-deep/60 pb-16">
      <div className="sticky top-0 z-10 border-b border-rule bg-cream/95 backdrop-blur">
        <div className="mx-auto max-w-6xl px-5 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-yellow-deep">Style</span>
            {JSON_TEMPLATE_IDS.map((id) => (
              <Link
                key={id}
                href={href({ template: id })}
                className={`rounded-md px-2 py-1 text-[12px] font-bold ${
                  id === templateId ? 'bg-ink text-cream' : 'border border-rule bg-paper text-ink-soft hover:text-ink'
                }`}
              >
                {TEMPLATE_META[id].label}
              </Link>
            ))}
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-yellow-deep">Fixture</span>
            {LAYOUT_FIXTURE_NAMES.map((name) => (
              <Link
                key={name}
                href={href({ fixture: name })}
                className={`rounded-md px-2 py-1 text-[12px] font-bold ${
                  name === fixture ? 'bg-ink text-cream' : 'border border-rule bg-paper text-ink-soft hover:text-ink'
                }`}
              >
                {name}
              </Link>
            ))}
            <span className="mx-2 h-4 w-px bg-rule" />
            {(['zh', 'en'] as const).map((value) => (
              <Link
                key={value}
                href={href({ lang: value })}
                className={`rounded-md px-2 py-1 text-[12px] font-bold ${
                  value === lang ? 'bg-ink text-cream' : 'border border-rule bg-paper text-ink-soft hover:text-ink'
                }`}
              >
                {value.toUpperCase()}
              </Link>
            ))}
          </div>
          <p className="mt-2 font-mono text-[11px] text-mute">
            {templateId} · {fixture} · density={plan.density} · educationFirst={String(plan.educationFirst)} · order=
            {plan.order.join(' → ')}
            {plan.aside.length > 0 ? ` · aside=${plan.aside.join(',')}` : ''}
          </p>
        </div>
      </div>

      <div className="mx-auto mt-8 w-[794px] shadow-2xl">
        <Template resume={data} lang={lang} />
      </div>
    </div>
  );
}
