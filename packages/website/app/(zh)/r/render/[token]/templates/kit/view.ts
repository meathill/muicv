import {
  getSkillGroups,
  type JsonTemplateId,
  pickLang,
  type ResolvedSkillGroup,
  type TemplateLang,
  type TemplateResumeData,
} from '@muicv/shared';

import { planResumeLayout, type ResumePlan, type SectionKind } from './plan';

export type ResumeView = {
  d: TemplateResumeData;
  plan: ResumePlan;
  text: (node: Parameters<typeof pickLang<string>>[0]) => string;
  list: (node: Parameters<typeof pickLang<string[]>>[0]) => string[];
  skillGroups: ResolvedSkillGroup[];
  interests: string[];
  has: (kind: SectionKind) => boolean;
};

/**
 * 新样式共用的取数层：plan + 双语文本/数组 + 技能分组 + 兴趣，避免每套模板重复。
 * 纯函数，无 React 依赖。
 */
export function createResumeView(resume: TemplateResumeData, styleId: JsonTemplateId, lang: TemplateLang): ResumeView {
  const plan = planResumeLayout(resume, styleId, lang);
  const text = (node: Parameters<typeof pickLang<string>>[0]) => pickLang(node, lang) as string;
  const list = (node: Parameters<typeof pickLang<string[]>>[0]) => {
    const value = pickLang<string[]>(node, lang);
    return Array.isArray(value) ? value : [];
  };
  const interestsRaw = pickLang<string[]>(resume.interests, lang);
  return {
    d: resume,
    plan,
    text,
    list,
    skillGroups: getSkillGroups(resume, lang),
    interests: Array.isArray(interestsRaw) ? interestsRaw : [],
    has: (kind) => plan.order.includes(kind) || plan.aside.includes(kind),
  };
}
