'use client';

import type { TemplateId, TemplateLang, TemplateResumeData } from '@muicv/shared';
import { ArrowUpRight as ArrowUpRightIcon, PencilSimple as PencilSimpleIcon, X as XIcon } from '@phosphor-icons/react';
import { type MouseEvent, useEffect, useRef, useState } from 'react';

import { trackClarityEvent } from '@/components/analytics';
import { computePreviewZoom } from '@/lib/fit';

import { jsonTemplates } from '../../r/render/[token]/templates/registry';

export type TemplatePreviewViewerProps = {
  templateId: Exclude<TemplateId, 'default'>;
  resume: TemplateResumeData;
  accent?: string;
  initialLang?: TemplateLang;
  showControls?: boolean;
  /** 文案与下载链接语言；默认中文。 */
  locale?: 'zh' | 'en';
};

type ViewerCopy = {
  langLabel: string;
  langZh: string;
  langEn: string;
  copyJson: string;
  copiedJson: string;
  useInApp: string;
  badge: string;
  badgeAria: string;
  hintTitle: string;
  hintBody: string;
  hintCta: string;
  hintClose: string;
  ctaTitle: string;
  ctaButton: string;
};

const COPY: Record<'zh' | 'en', ViewerCopy> = {
  zh: {
    langLabel: '语言视图:',
    langZh: '中文版',
    langEn: 'English',
    copyJson: '复制 JSON 数据',
    copiedJson: '✓ 已复制 JSON',
    useInApp: '在 App 中使用',
    badge: '静态预览 · 怎么改？',
    badgeAria: '这是静态排版预览；查看如何在桌面 App 中编辑',
    hintTitle: '这是静态排版预览，不能直接编辑',
    hintBody: '下载桌面 App 即可套用这套模板，用 AI 把示例内容改写成你自己的经历，并导出 A4 PDF。',
    hintCta: '下载 App 套用此模板',
    hintClose: '关闭提示',
    ctaTitle: '想把上面的示例换成自己的经历？在桌面 App 中套用此模板，AI 帮你改写并导出 A4 PDF。',
    ctaButton: '下载 App · 免费套用',
  },
  en: {
    langLabel: 'Language:',
    langZh: '中文',
    langEn: 'English',
    copyJson: 'Copy JSON',
    copiedJson: '✓ Copied',
    useInApp: 'Use in app',
    badge: 'Static preview · how to edit?',
    badgeAria: 'This is a static layout preview; see how to edit it in the desktop app',
    hintTitle: 'This is a static layout preview',
    hintBody:
      'Download the desktop app to use this template, rewrite the sample into your own experience with AI, and export an A4 PDF.',
    hintCta: 'Download app to use this template',
    hintClose: 'Dismiss',
    ctaTitle:
      'Want this layout with your own experience? Import it in the desktop app, rewrite it with AI, and export an A4 PDF.',
    ctaButton: 'Download app · free to use',
  },
};

export function TemplatePreviewViewer({
  templateId,
  resume,
  accent,
  initialLang = 'zh',
  showControls = true,
  locale = 'zh',
}: TemplatePreviewViewerProps) {
  const copy = COPY[locale];
  const downloadHref = locale === 'en' ? '/en/download' : '/download';

  const [lang, setLang] = useState<TemplateLang>(initialLang);
  const [copied, setCopied] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  // A4 纸固定 794px 宽；容器更窄时按比例缩小，避免窄屏横向溢出（issue #29）。
  const [previewZoom, setPreviewZoom] = useState(1);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    function updateZoom() {
      if (!frame) return;
      setPreviewZoom(computePreviewZoom(frame.clientWidth));
    }

    updateZoom();
    const observer = new ResizeObserver(updateZoom);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hintOpen) return;
    const timer = setTimeout(() => setHintOpen(false), 8000);
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setHintOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [hintOpen]);

  const TemplateComponent = jsonTemplates[templateId] || jsonTemplates['t1-classic'];

  function openHint() {
    if (!hintOpen) trackClarityEvent('preview_edit_hint');
    setHintOpen(true);
  }

  function handleCopyJson() {
    navigator.clipboard.writeText(JSON.stringify(resume, null, 2)).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  /**
   * 点击预览正文即视为「想编辑它」。真实浏览器里点击无法捕捉鼠标意图，
   * 只能事后反馈：弹一条说明 + 下载 App 的 CTA。
   * 正在拖选文本（复制内容）时不打扰；点击气泡内的链接/按钮也不重复触发。
   */
  function handleFrameClick(event: MouseEvent<HTMLDivElement>) {
    const selection = window.getSelection();
    if (selection && !selection.isCollapsed && selection.toString().trim().length > 0) return;
    if (event.target instanceof Element && event.target.closest('a, button, [role="button"]')) return;
    openHint();
  }

  return (
    <div className="flex w-full flex-col items-center">
      {showControls && (
        <div className="mb-6 flex w-full max-w-[794px] flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-rule bg-cream/90 px-4 py-2.5 shadow-sm backdrop-blur">
          {/* 语言切换 */}
          <div className="flex items-center gap-2">
            <span className="text-[12px] font-bold text-ink-soft">{copy.langLabel}</span>
            <div className="inline-flex rounded-lg border border-rule bg-paper p-0.5">
              <button
                type="button"
                onClick={() => setLang('zh')}
                className={`rounded-md px-3 py-1 text-[12px] font-bold transition ${
                  lang === 'zh' ? 'bg-yellow text-ink shadow-sm' : 'text-ink-soft hover:text-ink'
                }`}
              >
                {copy.langZh}
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`rounded-md px-3 py-1 text-[12px] font-bold transition ${
                  lang === 'en' ? 'bg-yellow text-ink shadow-sm' : 'text-ink-soft hover:text-ink'
                }`}
              >
                {copy.langEn}
              </button>
            </div>
          </div>

          {/* 快捷操作 */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyJson}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-rule bg-cream px-3 py-1.5 text-[12px] font-bold text-ink hover:border-ink hover:bg-fluff"
            >
              {copied ? copy.copiedJson : copy.copyJson}
            </button>
            <a
              href={downloadHref}
              className="press inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-yellow px-4 py-1.5 text-[12px] font-bold text-ink"
            >
              {copy.useInApp}
              <ArrowUpRightIcon size={12} weight="bold" />
            </a>
          </div>
        </div>
      )}

      {/* A4 视窗：容器宽度驱动整体缩放，窄屏不裁切 */}
      <div className="relative w-full max-w-[794px]">
        {/* 静态预览角标：可点击，重复强化「这里不能直接编辑」。骑在纸边上方，不遮正文 */}
        <button
          type="button"
          onClick={openHint}
          aria-expanded={hintOpen}
          aria-label={copy.badgeAria}
          className="absolute -top-3 right-3 z-20 inline-flex items-center gap-1 rounded-md border border-rule-strong bg-cream/95 px-2 py-1 font-mono text-[12px] font-bold text-ink-soft shadow-sm backdrop-blur transition hover:border-ink hover:text-ink"
        >
          <PencilSimpleIcon size={12} weight="bold" />
          {copy.badge}
        </button>

        {/* biome-ignore lint/a11y/noStaticElementInteractions: 点击预览是鼠标端的意图兜底反馈，键盘用户走角标按钮与页面 CTA */}
        {/* biome-ignore lint/a11y/useKeyWithClickEvents: 同上；Escape 已绑定 window keydown 关闭提示 */}
        <div
          ref={frameRef}
          onClick={handleFrameClick}
          className="relative w-full overflow-hidden rounded-xl border border-rule-strong bg-white shadow-xl"
        >
          <div className="w-[794px] origin-top-left" style={{ zoom: previewZoom }}>
            <TemplateComponent resume={resume} lang={lang} accent={accent} nameHeading="p" />
          </div>
        </div>

        {/* 点击反馈：视口底部 toast。固定定位保证点在纸面任何位置都立刻看到；8 秒自动消失 */}
        {hintOpen && (
          <div
            role="dialog"
            aria-label={copy.hintTitle}
            className="fixed bottom-4 left-1/2 z-50 w-[min(480px,calc(100vw-2rem))] -translate-x-1/2 rounded-xl border-2 border-ink bg-cream/95 p-4 shadow-[0_8px_24px_rgba(26,26,26,0.18)] backdrop-blur"
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-yellow/40 text-ink">
                <PencilSimpleIcon size={16} weight="bold" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-extrabold text-ink">{copy.hintTitle}</p>
                <p className="mt-1 text-[12px] leading-[1.6] text-ink-soft">{copy.hintBody}</p>
                <a
                  href={downloadHref}
                  className="press mt-3 inline-flex items-center gap-1.5 rounded-lg bg-yellow px-3 py-1.5 text-[12px] font-bold text-ink"
                >
                  {copy.hintCta}
                  <ArrowUpRightIcon size={12} weight="bold" />
                </a>
              </div>
              <button
                type="button"
                onClick={() => setHintOpen(false)}
                aria-label={copy.hintClose}
                className="-mr-1 -mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-mute hover:bg-fluff hover:text-ink"
              >
                <XIcon size={14} weight="bold" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 预览下方的转化点：长预览滚动到底后仍能看到 CTA */}
      {showControls && (
        <div className="mt-6 flex w-full max-w-[794px] flex-col gap-3 rounded-xl border-2 border-ink bg-yellow/20 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] leading-[1.6] text-ink sm:text-[14px]">{copy.ctaTitle}</p>
          <a
            href={downloadHref}
            className="press inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-yellow px-4 py-2 text-[12px] font-bold text-ink"
          >
            {copy.ctaButton}
            <ArrowUpRightIcon size={12} weight="bold" />
          </a>
        </div>
      )}
    </div>
  );
}
