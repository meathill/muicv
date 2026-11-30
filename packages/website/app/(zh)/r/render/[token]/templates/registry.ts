import { isTemplateId, type TemplateId, type TemplateLang, type TemplateResumeData } from '@muicv/shared';
import type { ComponentType, ReactNode } from 'react';

import type { ParsedResume } from '@/lib/render/parse-resume';
import DefaultTemplate from './default';
import T1Classic from './t1-classic';
import T2Minimal from './t2-minimal';
import T3Sidebar from './t3-sidebar';
import T4Tech from './t4-tech';
import T5Timeline from './t5-timeline';
import T6Academic from './t6-academic';
import T7Corporate from './t7-corporate';
import T8Ats from './t8-ats';
import T9Editorial from './t9-editorial';
import T10Infographic from './t10-infographic';
import T11Modern from './t11-modern';
import T12Executive from './t12-executive';
import type { NameHeading } from './template-helpers';

/** 老路径：markdown 字符串 → marked → HTML 注入。 */
export type MarkdownTemplateProps = { resume: ParsedResume };

/**
 * 可注入到模板里的交互槽位，puppeteer 渲染 PDF 时**不**传，模板内部就走原本的
 * "无内容 = 不渲染" 行为。仅网页预览 + owner 视角才传 photo slot 让用户能就地换头像。
 */
export type TemplateSlots = { photo?: ReactNode };

/** 新路径：结构化双语 JSON → 6 套设计模板任意挑。 */
export type JsonTemplateProps = {
  resume: TemplateResumeData;
  lang: TemplateLang;
  accent?: string | undefined;
  slots?: TemplateSlots | undefined;
  /** 姓名标题标签，默认 h1；营销页内嵌预览传 'p' 保证页面只有一个 H1。 */
  nameHeading?: NameHeading | undefined;
};

export type TemplateName = TemplateId;
export { isTemplateId as isTemplateName };

export const markdownTemplates: Record<'default', ComponentType<MarkdownTemplateProps>> = {
  default: DefaultTemplate,
};

export const jsonTemplates: Record<Exclude<TemplateId, 'default'>, ComponentType<JsonTemplateProps>> = {
  't1-classic': T1Classic,
  't2-minimal': T2Minimal,
  't3-sidebar': T3Sidebar,
  't4-tech': T4Tech,
  't5-timeline': T5Timeline,
  't6-academic': T6Academic,
  't7-corporate': T7Corporate,
  't8-ats': T8Ats,
  't9-editorial': T9Editorial,
  't10-infographic': T10Infographic,
  't11-modern': T11Modern,
  't12-executive': T12Executive,
};
