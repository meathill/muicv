'use client';

import {
  JSON_TEMPLATE_IDS,
  type JsonTemplateId,
  TEMPLATE_META,
  TEMPLATE_STYLE_LABELS,
  type TemplateLang,
} from '@muicv/shared';
import {
  CaretDown as CaretDownIcon,
  Check as CheckIcon,
  FileText as FileTextIcon,
  Palette as PaletteIcon,
  X as XIcon,
} from '@phosphor-icons/react';
import { type MouseEvent, useEffect, useRef, useState } from 'react';

import { planResumeLayout } from '@/app/(zh)/r/render/[token]/templates/kit/plan';
import { jsonTemplates } from '@/app/(zh)/r/render/[token]/templates/registry';
import { LAYOUT_FIXTURE_NAMES, LAYOUT_FIXTURES, type LayoutFixtureName } from '@/lib/render/fixtures';

type DialogMode = 'style' | 'fixture';

type TemplateLabProps = {
  initialTemplate: JsonTemplateId;
  initialFixture: LayoutFixtureName;
  initialLang: TemplateLang;
};

const PREVIEW_SCALE = 0.45;
const PREVIEW_WIDTH = Math.round(794 * PREVIEW_SCALE);
const PREVIEW_HEIGHT = Math.round(1123 * PREVIEW_SCALE);

function describeFixture(name: LayoutFixtureName, templateId: JsonTemplateId, lang: TemplateLang): string {
  const data = LAYOUT_FIXTURES[name];
  const plan = planResumeLayout(data, templateId, lang);
  const education = data.education[0]?.period ?? '无教育经历';
  return `${data.experience.length} 段经历 · ${data.projects.length} 个项目 · 教育 ${education} · ${plan.density}${
    plan.educationFirst ? ' · 教育前置' : ''
  }`;
}

export function TemplateLab({ initialTemplate, initialFixture, initialLang }: TemplateLabProps) {
  const [templateId, setTemplateId] = useState(initialTemplate);
  const [fixture, setFixture] = useState(initialFixture);
  const [lang, setLang] = useState(initialLang);
  const [dialog, setDialog] = useState<DialogMode | null>(null);
  const [previewTemplate, setPreviewTemplate] = useState(initialTemplate);
  const [previewFixture, setPreviewFixture] = useState(initialFixture);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialogRef.current;
    if (!element) return;
    if (dialog && !element.open) {
      element.showModal();
    } else if (!dialog && element.open) {
      element.close();
    }
  }, [dialog]);

  function syncUrl(nextTemplate: JsonTemplateId, nextFixture: LayoutFixtureName, nextLang: TemplateLang) {
    const query = new URLSearchParams({ template: nextTemplate, fixture: nextFixture, lang: nextLang });
    window.history.replaceState(null, '', `${window.location.pathname}?${query.toString()}`);
  }

  function applySelection(next: { template?: JsonTemplateId; fixture?: LayoutFixtureName; lang?: TemplateLang }) {
    const nextTemplate = next.template ?? templateId;
    const nextFixture = next.fixture ?? fixture;
    const nextLang = next.lang ?? lang;
    setTemplateId(nextTemplate);
    setFixture(nextFixture);
    setLang(nextLang);
    syncUrl(nextTemplate, nextFixture, nextLang);
  }

  function openDialog(mode: DialogMode) {
    setPreviewTemplate(templateId);
    setPreviewFixture(fixture);
    setDialog(mode);
  }

  function closeDialog() {
    setDialog(null);
  }

  function handleDialogClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === dialogRef.current) closeDialog();
  }

  const Template = jsonTemplates[templateId];
  const plan = planResumeLayout(LAYOUT_FIXTURES[fixture], templateId, lang);
  const previewSrc = `/dev/template-lab/preview?${new URLSearchParams({
    template: dialog === 'fixture' ? templateId : previewTemplate,
    fixture: dialog === 'style' ? fixture : previewFixture,
    lang,
  }).toString()}`;
  const dialogTitle = dialog === 'style' ? '选择样式' : '选择简历';

  return (
    <div className="min-h-screen bg-paper-deep/50 pb-16">
      <div className="sticky top-0 z-10 border-b border-rule bg-cream/95 backdrop-blur">
        <div className="mx-auto max-w-6xl px-5 py-4">
          <div className="flex flex-wrap items-stretch gap-3">
            <button
              type="button"
              onClick={() => openDialog('style')}
              className="group flex min-w-[250px] flex-1 items-center gap-3 rounded-xl border-2 border-rule bg-paper px-4 py-3 text-left transition hover:border-ink hover:shadow-sm md:flex-none"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-yellow/30 text-ink">
                <PaletteIcon size={20} weight="bold" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-yellow-deep">
                  样式
                </span>
                <span className="block truncate text-[15px] font-extrabold text-ink">
                  {TEMPLATE_META[templateId].label} · {TEMPLATE_STYLE_LABELS[templateId]?.zh ?? templateId}
                </span>
                <span className="block truncate text-[11.5px] text-ink-soft">{TEMPLATE_META[templateId].tagline}</span>
              </span>
              <CaretDownIcon size={16} className="shrink-0 text-mute" />
            </button>

            <button
              type="button"
              onClick={() => openDialog('fixture')}
              className="group flex min-w-[250px] flex-1 items-center gap-3 rounded-xl border-2 border-rule bg-paper px-4 py-3 text-left transition hover:border-ink hover:shadow-sm md:flex-none"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-yellow/30 text-ink">
                <FileTextIcon size={20} weight="bold" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-yellow-deep">
                  简历
                </span>
                <span className="block truncate text-[15px] font-extrabold text-ink">{fixture}</span>
                <span className="block truncate text-[11.5px] text-ink-soft">
                  {describeFixture(fixture, templateId, lang)}
                </span>
              </span>
              <CaretDownIcon size={16} className="shrink-0 text-mute" />
            </button>

            <div className="ml-auto flex items-center gap-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-yellow-deep">语言</span>
              <div className="inline-flex rounded-lg border border-rule bg-paper p-0.5">
                {(['zh', 'en'] as const).map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => applySelection({ lang: value })}
                    className={`rounded-md px-3 py-1.5 text-[12px] font-bold transition ${
                      value === lang ? 'bg-ink text-cream shadow-sm' : 'text-ink-soft hover:text-ink'
                    }`}
                    aria-pressed={value === lang}
                  >
                    {value === 'zh' ? '中文' : 'EN'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <p className="mt-3 font-mono text-[10.5px] leading-relaxed text-mute">
            {templateId} · {fixture} · density={plan.density} · educationFirst={String(plan.educationFirst)} · order=
            {plan.order.join(' → ')}
            {plan.aside.length > 0 ? ` · aside=${plan.aside.join(',')}` : ''}
          </p>
        </div>
      </div>

      <div className="mx-auto mt-8 w-[794px] shadow-2xl">
        <Template resume={LAYOUT_FIXTURES[fixture]} lang={lang} />
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="lab-dialog-title"
        onClose={closeDialog}
        onClick={handleDialogClick}
        onKeyDown={(event) => {
          if (event.key === 'Escape') closeDialog();
        }}
        className="m-auto max-h-[90vh] w-[min(1120px,calc(100vw-32px))] rounded-2xl border-2 border-rule bg-cream p-0 text-ink backdrop:bg-ink/45"
      >
        {dialog ? (
          <div className="flex max-h-[90vh] flex-col">
            <header className="flex items-center justify-between gap-4 border-b border-rule px-5 py-4">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-yellow-deep">
                  {dialog === 'style' ? 'Style' : 'Resume'}
                </p>
                <h2 id="lab-dialog-title" className="text-[18px] font-extrabold text-ink">
                  {dialogTitle}
                </h2>
                <p className="mt-1 text-[12px] text-ink-soft">悬停或聚焦选项即可预览，点击直接应用。</p>
              </div>
              <button
                type="button"
                onClick={closeDialog}
                aria-label="关闭"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-rule bg-paper text-ink-soft hover:border-ink hover:text-ink"
              >
                <XIcon size={18} weight="bold" />
              </button>
            </header>

            <div className="grid min-h-0 flex-1 gap-5 overflow-hidden p-5 md:grid-cols-[minmax(0,1fr)_auto]">
              <div className="min-h-0 overflow-y-auto pr-1">
                <div className="grid gap-2">
                  {dialog === 'style'
                    ? JSON_TEMPLATE_IDS.map((id) => {
                        const selected = id === templateId;
                        return (
                          <button
                            key={id}
                            type="button"
                            onMouseEnter={() => setPreviewTemplate(id)}
                            onFocus={() => setPreviewTemplate(id)}
                            onClick={() => {
                              applySelection({ template: id });
                              closeDialog();
                            }}
                            // biome-ignore lint/a11y/noAutofocus: 打开选择器时把当前项滚进视野
                            autoFocus={selected}
                            aria-pressed={selected}
                            className={`flex items-center gap-3 rounded-xl border-2 px-3 py-2.5 text-left transition ${
                              selected
                                ? 'border-ink bg-yellow/20'
                                : 'border-rule bg-paper hover:border-ink hover:bg-fluff/40'
                            }`}
                          >
                            <span className="min-w-0 flex-1">
                              <span className="block text-[14px] font-bold text-ink">
                                {TEMPLATE_META[id].label} · {TEMPLATE_STYLE_LABELS[id]?.zh ?? id}
                              </span>
                              <span className="block text-[12px] text-ink-soft">{TEMPLATE_META[id].tagline}</span>
                            </span>
                            {selected ? (
                              <CheckIcon size={18} weight="bold" className="shrink-0 text-yellow-deep" />
                            ) : null}
                          </button>
                        );
                      })
                    : LAYOUT_FIXTURE_NAMES.map((name) => {
                        const selected = name === fixture;
                        return (
                          <button
                            key={name}
                            type="button"
                            onMouseEnter={() => setPreviewFixture(name)}
                            onFocus={() => setPreviewFixture(name)}
                            onClick={() => {
                              applySelection({ fixture: name });
                              closeDialog();
                            }}
                            // biome-ignore lint/a11y/noAutofocus: 打开选择器时把当前项滚进视野
                            autoFocus={selected}
                            aria-pressed={selected}
                            className={`flex items-center gap-3 rounded-xl border-2 px-3 py-2.5 text-left transition ${
                              selected
                                ? 'border-ink bg-yellow/20'
                                : 'border-rule bg-paper hover:border-ink hover:bg-fluff/40'
                            }`}
                          >
                            <span className="min-w-0 flex-1">
                              <span className="block text-[14px] font-bold text-ink">{name}</span>
                              <span className="block text-[12px] text-ink-soft">
                                {describeFixture(name, templateId, lang)}
                              </span>
                            </span>
                            {selected ? (
                              <CheckIcon size={18} weight="bold" className="shrink-0 text-yellow-deep" />
                            ) : null}
                          </button>
                        );
                      })}
                </div>
              </div>

              <div className="hidden flex-col items-center md:flex">
                <div
                  className="overflow-hidden rounded-lg border border-rule-strong bg-white shadow-xl"
                  style={{ width: PREVIEW_WIDTH, height: PREVIEW_HEIGHT }}
                >
                  <iframe
                    key={previewSrc}
                    src={previewSrc}
                    title="模板预览"
                    width={794}
                    height={1123}
                    style={{ transform: `scale(${PREVIEW_SCALE})`, transformOrigin: 'top left', border: 0 }}
                  />
                </div>
                <p className="mt-2 max-w-[357px] text-center font-mono text-[10.5px] text-mute">
                  {dialog === 'style' ? previewTemplate : templateId} ·{' '}
                  {dialog === 'fixture' ? previewFixture : fixture}
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
