import type { CSSProperties, ReactNode } from 'react';

import FitToPage from './fit-to-page';
import type { Density } from './kit/plan';
import baseStyles from './template-base.module.css';
import TemplateFonts from './template-fonts';

export type TemplatePageProps = {
  /** 模板根 className（来自 templates.module.css 的 styles.tN）。
   *  noUncheckedIndexedAccess 让 styles 读出来是 `string | undefined`，所以这里也允许 undefined。 */
  className: string | undefined;
  /** 可选的强制主色，覆盖 CSS module 默认的 --accent。注意 exactOptionalPropertyTypes：
   *  这里写成 `string | undefined` 而不是 `accent?`，让调用方能直接 `accent={maybeUndefined}`。 */
  accent: string | undefined;
  /** 排版密度；默认 normal，与原视觉一致。compact 由 style CSS 的 [data-density] 规则消费。 */
  density?: Density | undefined;
  children: ReactNode;
};

/**
 * 模板外层壳：注入 A4 尺寸 + 字体 + 自动排版。
 *
 * 跟 default 模板的 layout.tsx 平级使用——layout.module.css 把背景刷成纯白；
 * 这里 .page 再叠 794×1123 真实 A4 尺寸 + reset 元素样式。
 * data-fit-root 是 FitToPage 的测量挂载点（default 模板不挂，不做自动排版）。
 */
export function TemplatePage({ className, accent, density = 'normal', children }: TemplatePageProps) {
  const style: CSSProperties | undefined = accent ? ({ ['--accent' as string]: accent } as CSSProperties) : undefined;
  return (
    <>
      <TemplateFonts />
      <article className={`${baseStyles.page} ${className}`} style={style} data-fit-root data-density={density}>
        {children}
      </article>
      <FitToPage />
    </>
  );
}

/** 简历姓名的语义标签：默认 h1（渲染页 / 公开预览页）；营销页内嵌预览传 'p'，避免详情页出现第二个 H1。 */
export type NameHeading = 'h1' | 'p';

export type ResumeNameProps = {
  as?: NameHeading | undefined;
  className: string | undefined;
  children: ReactNode;
};

export function ResumeName({ as: Tag = 'h1', className, children }: ResumeNameProps) {
  return <Tag className={className}>{children}</Tag>;
}
