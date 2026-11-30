/**
 * 简历排版计划：把简历数据 + 样式 id 映射成「渲染什么、按什么顺序、用什么密度/变体」。
 *
 * 纯函数，不依赖 React/CSS，方便单测与 SSR/PDF 复用（puppeteer 渲染同一份结果）。
 * 设计原则：
 *   - 只渲染非空 section，绝不丢内容；
 *   - 应届/教育最新时教育前置；
 *   - 内容多时切 compact 密度/变体，FitToPage 仍是最后兜底；
 *   - 自由技能分组优先，旧 design/code/research 自动回退（见 shared getSkillGroups）。
 */
import {
  getSkillGroups,
  type JsonTemplateId,
  pickLang,
  type TemplateLang,
  type TemplateResumeData,
} from '@muicv/shared';

export type SectionKind =
  | 'summary'
  | 'experience'
  | 'projects'
  | 'education'
  | 'skills'
  | 'publications'
  | 'languages'
  | 'awards'
  | 'interests';

export type Density = 'cozy' | 'normal' | 'compact';

export type HeaderVariant =
  | 'centered'
  | 'rail'
  | 'sidebar'
  | 'tech'
  | 'split'
  | 'serif'
  | 'band'
  | 'tinted'
  | 'plain'
  | 'editorial'
  | 'executive'
  | 'infographic';

export type HeadingVariant = 'rule' | 'underline' | 'eyebrow' | 'boxed' | 'numbered' | 'serif' | 'color-block';

export type ExperienceVariant = 'rows' | 'stacked' | 'timeline' | 'cards' | 'compact';
export type ProjectVariant = 'rows' | 'cards' | 'compact';
export type EducationVariant = 'rows' | 'inline' | 'stacked';
export type SkillVariant = 'chips' | 'inline' | 'grouped' | 'dot-matrix';
export type ExtrasVariant = 'inline' | 'stacked';

export type ResumePlan = {
  density: Density;
  educationFirst: boolean;
  /** 主栏 section 顺序（已按样式 recipe 与教育前置调整）。 */
  order: SectionKind[];
  /** 侧栏 section（侧栏样式才有）。 */
  aside: SectionKind[];
  header: {
    variant: HeaderVariant;
    showPhoto: boolean;
    monogram: boolean;
  };
  variants: {
    heading: HeadingVariant;
    experience: ExperienceVariant;
    projects: ProjectVariant;
    education: EducationVariant;
    skills: SkillVariant;
    extras: ExtrasVariant;
  };
};

type StyleSpec = {
  header: HeaderVariant;
  heading: HeadingVariant;
  /** 样式的基准 section 顺序；实际顺序还会按内容/教育前置调整。 */
  order: SectionKind[];
  aside: SectionKind[];
  supportsPhoto: boolean;
  /** 无照片时是否用姓名首字占位（中文简历风）。 */
  monogram: boolean;
  experience: ExperienceVariant;
  projects: ProjectVariant;
  education: EducationVariant;
  skills: SkillVariant;
  extras: ExtrasVariant;
};

const STYLE_SPECS: Record<JsonTemplateId, StyleSpec> = {
  't1-classic': {
    header: 'centered',
    heading: 'rule',
    order: ['summary', 'experience', 'education', 'projects', 'skills', 'languages', 'awards', 'interests'],
    aside: [],
    supportsPhoto: true,
    monogram: false,
    experience: 'rows',
    projects: 'rows',
    education: 'rows',
    skills: 'chips',
    extras: 'inline',
  },
  't2-minimal': {
    header: 'rail',
    heading: 'underline',
    order: ['summary', 'experience', 'education', 'projects', 'skills', 'languages', 'awards', 'interests'],
    aside: [],
    supportsPhoto: true,
    monogram: false,
    experience: 'stacked',
    projects: 'rows',
    education: 'rows',
    skills: 'inline',
    extras: 'inline',
  },
  't3-sidebar': {
    header: 'sidebar',
    heading: 'rule',
    order: ['summary', 'experience', 'education', 'projects'],
    aside: ['skills', 'languages', 'awards', 'interests'],
    supportsPhoto: true,
    monogram: false,
    experience: 'stacked',
    projects: 'rows',
    education: 'rows',
    skills: 'grouped',
    extras: 'stacked',
  },
  't4-tech': {
    header: 'tech',
    heading: 'eyebrow',
    order: ['summary', 'skills', 'experience', 'projects', 'education', 'languages', 'awards', 'interests'],
    aside: [],
    supportsPhoto: true,
    monogram: false,
    experience: 'cards',
    projects: 'cards',
    education: 'rows',
    skills: 'chips',
    extras: 'stacked',
  },
  't5-timeline': {
    header: 'split',
    heading: 'underline',
    order: ['summary', 'experience', 'education', 'projects', 'skills', 'languages', 'awards', 'interests'],
    aside: [],
    supportsPhoto: true,
    monogram: false,
    experience: 'timeline',
    projects: 'rows',
    education: 'inline',
    skills: 'inline',
    extras: 'stacked',
  },
  't6-academic': {
    header: 'serif',
    heading: 'serif',
    order: [
      'summary',
      'education',
      'experience',
      'publications',
      'projects',
      'awards',
      'skills',
      'languages',
      'interests',
    ],
    aside: [],
    supportsPhoto: true,
    monogram: false,
    experience: 'rows',
    projects: 'rows',
    education: 'rows',
    skills: 'inline',
    extras: 'stacked',
  },
  't7-corporate': {
    header: 'band',
    heading: 'boxed',
    order: ['summary', 'experience', 'projects', 'education', 'skills', 'awards', 'languages', 'interests'],
    aside: [],
    supportsPhoto: true,
    monogram: true,
    experience: 'rows',
    projects: 'rows',
    education: 'rows',
    skills: 'chips',
    extras: 'inline',
  },
  't8-ats': {
    header: 'plain',
    heading: 'underline',
    // 中文简历惯例：教育前置。plan 的 educationFirst 在这里不会再移动位置。
    order: ['summary', 'education', 'experience', 'projects', 'skills', 'awards', 'languages', 'interests'],
    aside: [],
    supportsPhoto: false,
    monogram: false,
    experience: 'rows',
    projects: 'rows',
    education: 'rows',
    skills: 'inline',
    extras: 'inline',
  },
  't9-editorial': {
    header: 'editorial',
    heading: 'numbered',
    order: ['summary', 'experience', 'projects', 'education', 'skills', 'languages', 'awards', 'interests'],
    aside: ['skills', 'languages', 'awards', 'interests'],
    supportsPhoto: true,
    monogram: false,
    experience: 'rows',
    projects: 'rows',
    education: 'rows',
    skills: 'inline',
    extras: 'stacked',
  },
  't10-infographic': {
    header: 'infographic',
    heading: 'color-block',
    order: ['summary', 'experience', 'projects', 'education', 'skills', 'languages', 'awards', 'interests'],
    aside: ['skills', 'languages', 'awards', 'interests'],
    supportsPhoto: true,
    monogram: true,
    experience: 'cards',
    projects: 'cards',
    education: 'rows',
    skills: 'dot-matrix',
    extras: 'stacked',
  },
  't11-modern': {
    header: 'tinted',
    heading: 'rule',
    order: ['summary', 'experience', 'projects', 'education', 'skills', 'languages', 'awards', 'interests'],
    aside: ['skills', 'languages', 'awards', 'interests'],
    supportsPhoto: true,
    monogram: false,
    experience: 'rows',
    projects: 'rows',
    education: 'rows',
    skills: 'chips',
    extras: 'stacked',
  },
  't12-executive': {
    header: 'executive',
    heading: 'rule',
    // 资历概述前置；教育在中后段，符合资深/管理简历的阅读顺序。
    order: ['summary', 'experience', 'projects', 'education', 'skills', 'awards', 'languages', 'interests'],
    aside: [],
    supportsPhoto: false,
    monogram: false,
    experience: 'rows',
    projects: 'rows',
    education: 'rows',
    skills: 'inline',
    extras: 'stacked',
  },
};

/** 内容体量阈值：仅用于选密度，不用于裁剪内容；真实溢出仍由 FitToPage 兜底。
 *  按现有 8 套样例校准：936-1434 → normal；6 段经历 + 5 个项目的 fixture ≈2019 → compact。 */
const COZY_MAX_WEIGHT = 900;
const COMPACT_MIN_WEIGHT = 1900;

function asText(node: Parameters<typeof pickLang<string>>[0], lang: TemplateLang): string {
  const value = pickLang(node, lang);
  return typeof value === 'string' ? value.trim() : '';
}

function asList(node: Parameters<typeof pickLang<string[]>>[0], lang: TemplateLang): string[] {
  const value = pickLang<string[]>(node, lang);
  return Array.isArray(value) ? value.filter((item) => typeof item === 'string' && item.trim().length > 0) : [];
}

export type SectionPresence = Record<SectionKind, boolean>;

/** 当前语言下每个 section 是否有可渲染内容（决定是否输出标题）。 */
export function getSectionPresence(data: TemplateResumeData, lang: TemplateLang): SectionPresence {
  return {
    summary: asText(data.summary, lang).length > 0,
    experience: data.experience.length > 0,
    projects: data.projects.length > 0,
    education: data.education.length > 0,
    skills: getSkillGroups(data, lang).length > 0,
    publications: (data.publications?.length ?? 0) > 0,
    languages: (data.languages?.length ?? 0) > 0,
    awards: (data.awards?.length ?? 0) > 0,
    interests: asList(data.interests, lang).length > 0,
  };
}

function periodYears(period: string): number[] {
  return Array.from(period.matchAll(/(?:19|20)\d{2}/g), (match) => Number(match[0]));
}

function maxYear(periods: string[]): number | null {
  const years = periods.flatMap(periodYears);
  return years.length > 0 ? Math.max(...years) : null;
}

/**
 * 应届/教育最新判定：经历 ≤2 段，且（没有经历年份或教育最年份晚于经历最年份）。
 * 加 ≤2 的限制，避免「工作多年后又读了个 MBA」被误判成应届。
 */
export function shouldEducationFirst(data: TemplateResumeData, presence: SectionPresence): boolean {
  if (!presence.education) return false;
  if (!presence.experience) return true;
  if (data.experience.length > 2) return false;
  const eduMax = maxYear(data.education.map((item) => item.period));
  const expMax = maxYear(data.experience.map((item) => item.period));
  if (expMax === null) return true;
  return eduMax !== null && eduMax > expMax;
}

/** 粗略内容体量：字数 + 条目数加权，用于 cozy/normal/compact 三档。 */
export function estimateContentWeight(data: TemplateResumeData, lang: TemplateLang): number {
  let weight = asText(data.summary, lang).length;
  for (const item of data.experience) {
    weight += 80 + asList(item.bullets, lang).reduce((sum, bullet) => sum + bullet.length, 0);
  }
  for (const item of data.projects) {
    weight += 60 + asText(item.name, lang).length * 0.5 + asText(item.desc, lang).length * 0.8;
  }
  for (const item of data.education) {
    weight +=
      50 + asText(item.school, lang).length + asText(item.degree, lang).length + asText(item.detail, lang).length * 0.6;
  }
  for (const group of getSkillGroups(data, lang)) {
    weight += group.items.length * 8 + group.label.length * 2;
  }
  weight += (data.languages?.length ?? 0) * 20;
  weight += (data.awards?.length ?? 0) * 20;
  weight += (data.publications?.length ?? 0) * 40;
  weight += asList(data.interests, lang).length * 8;
  return weight;
}

export function resolveDensity(weight: number): Density {
  if (weight <= COZY_MAX_WEIGHT) return 'cozy';
  if (weight >= COMPACT_MIN_WEIGHT) return 'compact';
  return 'normal';
}

/**
 * 生成某个样式的排版计划。
 * 注意：order/aside 只包含非空 section；样式 shell 必须按这份计划渲染，不能自己再写死。
 */
export function planResumeLayout(data: TemplateResumeData, styleId: JsonTemplateId, lang: TemplateLang): ResumePlan {
  const spec = STYLE_SPECS[styleId];
  const presence = getSectionPresence(data, lang);
  const educationFirst = shouldEducationFirst(data, presence);
  const density = resolveDensity(estimateContentWeight(data, lang));

  let order = spec.order.filter((kind) => presence[kind] && !spec.aside.includes(kind));
  if (educationFirst) {
    order = order.filter((kind) => kind !== 'education');
    const summaryIndex = order.indexOf('summary');
    order.splice(summaryIndex >= 0 ? summaryIndex + 1 : 0, 0, 'education');
  }

  const skillItems = getSkillGroups(data, lang).reduce((sum, group) => sum + group.items.length, 0);
  const extrasCount =
    (data.languages?.length ?? 0) +
    (data.awards?.length ?? 0) +
    (data.publications?.length ?? 0) +
    asList(data.interests, lang).length;

  const variants: ResumePlan['variants'] = {
    heading: spec.heading,
    experience: density === 'compact' && spec.experience !== 'timeline' ? 'compact' : spec.experience,
    projects: data.projects.length >= 5 ? 'compact' : spec.projects,
    education: spec.education,
    skills: skillItems > 0 && skillItems <= 8 && spec.skills !== 'dot-matrix' ? 'inline' : spec.skills,
    extras: extrasCount > 0 && extrasCount <= 4 ? 'inline' : spec.extras,
  };
  if (data.experience.length >= 5 && spec.experience !== 'timeline') {
    variants.experience = 'compact';
  }

  return {
    density,
    educationFirst,
    order,
    aside: spec.aside.filter((kind) => presence[kind]),
    header: {
      variant: spec.header,
      showPhoto: spec.supportsPhoto,
      monogram: spec.monogram,
    },
    variants,
  };
}
