import type { TemplateCategory } from './types.ts';

export const TEMPLATE_CATEGORIES: Array<{
  key: 'all' | TemplateCategory;
  label: { zh: string; en: string };
}> = [
  { key: 'all', label: { zh: '全部岗位', en: 'All Roles' } },
  { key: 'dev', label: { zh: '开发', en: 'Engineering' } },
  { key: 'mobile', label: { zh: '移动端', en: 'Mobile' } },
  { key: 'qa', label: { zh: '测试', en: 'QA' } },
  { key: 'security', label: { zh: '安全', en: 'Security' } },
  { key: 'embedded', label: { zh: '嵌入式', en: 'Embedded' } },
  { key: 'ai', label: { zh: 'AI / 算法', en: 'AI & ML' } },
  { key: 'data', label: { zh: '数据', en: 'Data' } },
  { key: 'product', label: { zh: '产品', en: 'Product' } },
  { key: 'design', label: { zh: '设计', en: 'Design' } },
  { key: 'devops', label: { zh: '运维', en: 'DevOps' } },
  { key: 'ops', label: { zh: '运营', en: 'Operations' } },
  { key: 'entry', label: { zh: '应届生', en: 'Entry-Level' } },
];

const CATEGORY_KEYS = new Set<TemplateCategory>(
  TEMPLATE_CATEGORIES.filter(
    (item): item is { key: TemplateCategory; label: { zh: string; en: string } } => item.key !== 'all',
  ).map((item) => item.key),
);

export function isTemplateCategory(value: unknown): value is TemplateCategory {
  return typeof value === 'string' && CATEGORY_KEYS.has(value as TemplateCategory);
}

/** URL 里的 ?category= 可能过期或被篡改；未知值回退 all，避免空列表。 */
export function normalizeTemplateCategory(value: string | undefined): 'all' | TemplateCategory {
  return isTemplateCategory(value) ? value : 'all';
}
