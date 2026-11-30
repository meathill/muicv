import type { TemplateId, TemplateResumeData } from '../template-resume.ts';

/** 模板库的岗位方向。一个方向下会有 1-3 款样例；category 只做筛选与内链，不参与渲染。 */
export type TemplateCategory =
  | 'dev'
  | 'mobile'
  | 'qa'
  | 'security'
  | 'embedded'
  | 'ai'
  | 'data'
  | 'product'
  | 'design'
  | 'devops'
  | 'ops'
  | 'entry';

export type SampleResumeTemplate = {
  slug: string;
  category: TemplateCategory;
  templateId: Exclude<TemplateId, 'default'>;
  accent: string;
  name: { zh: string; en: string };
  role: { zh: string; en: string };
  summary: { zh: string; en: string };
  highlights: { zh: string[]; en: string[] };
  atsKeywords: string[];
  seoTitle: { zh: string; en: string };
  seoDescription: { zh: string; en: string };
  data: TemplateResumeData;
};
