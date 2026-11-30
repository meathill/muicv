/**
 * JSON 模板（t1~t6）的展示元数据 —— 唯一定义源。
 *
 * 桌面端模板选择器与网站预览页工具栏共用此表，改名只改这里；
 * 营销页 /templates 的 styleLabel 是本地化营销文案，不在此列。
 */
import type { TemplateId } from './template-resume.ts';

export type JsonTemplateId = Exclude<TemplateId, 'default'>;

export type TemplateMeta = {
  /** 模板短名，如 "t1 经典"。 */
  label: string;
  /** 一句话适用场景，如 "深海军蓝 · 大公司 / 传统行业"。 */
  tagline: string;
};

export const TEMPLATE_META: Record<JsonTemplateId, TemplateMeta> = {
  't1-classic': { label: 't1 经典', tagline: '深海军蓝 · 大公司 / 传统行业' },
  't2-minimal': { label: 't2 极简', tagline: '瑞士留白 · 设计 / 产品' },
  't3-sidebar': { label: 't3 双栏', tagline: '深绿侧栏 · 突出技能矩阵' },
  't4-tech': { label: 't4 技术', tagline: '雾青 · 工程 / 开发岗' },
  't5-timeline': { label: 't5 时间线', tagline: '靛蓝 · 经历较多' },
  't6-academic': { label: 't6 学术', tagline: '墨红 · 学术 / 研究' },
  't7-corporate': { label: 't7 商务', tagline: '深蓝页头 · 中文简历 / 校招' },
  't8-ats': { label: 't8 单栏', tagline: '纯文本 · 机筛友好' },
  't9-editorial': { label: 't9 编辑', tagline: '杂志排版 · 数据 / 运营' },
  't10-infographic': { label: 't10 信息图', tagline: '色块分区 · 运营 / 市场' },
  't11-modern': { label: 't11 现代', tagline: '浅色双栏 · 通用现代' },
  't12-executive': { label: 't12 高管', tagline: '衬线资历 · 资深 / 管理' },
};

/**
 * 营销页 / dashboard 使用的本地化样式标签。
 * 与 TEMPLATE_META 的短名分开：短名给选择器，这里给用户看的完整描述。
 */
export const TEMPLATE_STYLE_LABELS: Record<JsonTemplateId, { zh: string; en: string }> = {
  't1-classic': { zh: '经典优雅 (双栏/顶栏)', en: 'Classic Elegant (2-Column)' },
  't2-minimal': { zh: '极简现代 (清爽排版)', en: 'Minimal Modern (Clean Lines)' },
  't3-sidebar': { zh: '侧边信息栏 (突出技能)', en: 'Sidebar Layout (Skill Focus)' },
  't4-tech': { zh: '极客科技 (技术栈高亮)', en: 'Geek Tech (Stack Highlights)' },
  't5-timeline': { zh: '时间轴风格 (经历演进)', en: 'Timeline Style (Progression)' },
  't6-academic': { zh: '学术研究 (论文与著作)', en: 'Academic & Research' },
  't7-corporate': { zh: '商务蓝 (中文简历)', en: 'Corporate Blue (CN Resume)' },
  't8-ats': { zh: '极简单栏 (机筛友好)', en: 'ATS One-Column (Parser-Friendly)' },
  't9-editorial': { zh: '杂志编辑 (章节编号)', en: 'Editorial (Numbered Sections)' },
  't10-infographic': { zh: '信息图 (色块与点阵)', en: 'Infographic (Blocks & Dots)' },
  't11-modern': { zh: '现代双栏 (浅色右栏)', en: 'Modern Two-Column' },
  't12-executive': { zh: '高管衬线 (资历前置)', en: 'Executive Serif' },
};
