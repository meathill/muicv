import type { TemplateLang } from '@muicv/shared';

import type { SectionKind } from './plan';

const LABELS: Record<SectionKind, { zh: string; en: string }> = {
  summary: { zh: '个人简介', en: 'Profile' },
  experience: { zh: '工作经历', en: 'Experience' },
  projects: { zh: '项目经历', en: 'Projects' },
  education: { zh: '教育背景', en: 'Education' },
  skills: { zh: '专业技能', en: 'Skills' },
  publications: { zh: '发表论文', en: 'Publications' },
  languages: { zh: '语言能力', en: 'Languages' },
  awards: { zh: '荣誉证书', en: 'Honors & Certificates' },
  interests: { zh: '兴趣爱好', en: 'Interests' },
};

export function sectionLabel(kind: SectionKind, lang: TemplateLang): string {
  return LABELS[kind][lang];
}
