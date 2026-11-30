import aiEngineer from './ai-engineer.ts';
import androidDeveloper from './android-developer.ts';
import backendArchitect from './backend-architect.ts';
import { normalizeTemplateCategory } from './categories.ts';
import dataAnalyst from './data-analyst.ts';
import dataScientist from './data-scientist.ts';
import devopsSre from './devops-sre.ts';
import embeddedEngineer from './embedded-engineer.ts';
import freshGraduate from './fresh-graduate.ts';
import frontendDeveloper from './frontend-developer.ts';
import fullstackDeveloper from './fullstack-developer.ts';
import growthOperator from './growth-operator.ts';
import iosDeveloper from './ios-developer.ts';
import productManager from './product-manager.ts';
import qaEngineer from './qa-engineer.ts';
import securityEngineer from './security-engineer.ts';
import type { SampleResumeTemplate } from './types.ts';
import uiUxDesigner from './ui-ux-designer.ts';

export * from './categories.ts';
export * from './types.ts';

/** 展示顺序 = 方向顺序；每个方向内按资历/细分排列。 */
export const SAMPLE_RESUME_TEMPLATES: SampleResumeTemplate[] = [
  frontendDeveloper,
  backendArchitect,
  fullstackDeveloper,
  androidDeveloper,
  iosDeveloper,
  qaEngineer,
  securityEngineer,
  embeddedEngineer,
  aiEngineer,
  dataScientist,
  dataAnalyst,
  productManager,
  uiUxDesigner,
  devopsSre,
  growthOperator,
  freshGraduate,
];

/** 按方向筛选；未知/过期 category 回退 all，避免空列表。 */
export function getSampleTemplates(category?: string): SampleResumeTemplate[] {
  const normalized = normalizeTemplateCategory(category);
  if (normalized === 'all') return SAMPLE_RESUME_TEMPLATES;
  return SAMPLE_RESUME_TEMPLATES.filter((item) => item.category === normalized);
}

export function getSampleTemplateBySlug(slug: string): SampleResumeTemplate | null {
  return SAMPLE_RESUME_TEMPLATES.find((item) => item.slug === slug) ?? null;
}
