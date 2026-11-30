import academic from './resumes/academic.ts';
import english from './resumes/english.ts';
import entryLevel from './resumes/entry-level.ts';
import minimal from './resumes/minimal.ts';
import nonTechGroups from './resumes/non-tech-groups.ts';
import seniorHeavy from './resumes/senior-heavy.ts';

/**
 * 模板排版验收用的固定简历形状。
 * 与单测共用：plan 的边界断言和 /dev/template-lab 的目检都读这里，避免两份漂移。
 */
export const LAYOUT_FIXTURES = {
  'entry-level': entryLevel,
  'senior-heavy': seniorHeavy,
  'non-tech-groups': nonTechGroups,
  academic,
  minimal,
  english,
} as const;

export type LayoutFixtureName = keyof typeof LAYOUT_FIXTURES;

export const LAYOUT_FIXTURE_NAMES = Object.keys(LAYOUT_FIXTURES) as LayoutFixtureName[];
