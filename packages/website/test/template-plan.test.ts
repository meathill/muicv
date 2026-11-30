import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import { assertTemplateResumeData, getSkillGroups, type TemplateResumeData } from '@muicv/shared';

import {
  estimateContentWeight,
  getSectionPresence,
  planResumeLayout,
  resolveDensity,
  shouldEducationFirst,
} from '../app/(zh)/r/render/[token]/templates/kit/plan.ts';

async function loadFixture(name: string): Promise<TemplateResumeData> {
  const raw = await readFile(new URL(`./fixtures/resumes/${name}.json`, import.meta.url), 'utf8');
  const parsed: unknown = JSON.parse(raw);
  assertTemplateResumeData(parsed);
  return parsed;
}

const STYLE_IDS = ['t1-classic', 't2-minimal', 't3-sidebar', 't4-tech', 't5-timeline', 't6-academic'] as const;

test('fixture 均满足 TemplateResumeData', async () => {
  for (const name of ['entry-level', 'senior-heavy', 'non-tech-groups', 'academic', 'minimal', 'english']) {
    const data = await loadFixture(name);
    assert.doesNotThrow(() => assertTemplateResumeData(data), `fixture ${name} 校验失败`);
  }
});

test('应届 fixture：教育前置，教育排到经历前', async () => {
  const data = await loadFixture('entry-level');
  const presence = getSectionPresence(data, 'zh');
  assert.equal(shouldEducationFirst(data, presence), true);

  const plan = planResumeLayout(data, 't1-classic', 'zh');
  assert.equal(plan.educationFirst, true);
  assert.ok(plan.order.includes('education'));
  assert.ok(plan.order.includes('experience'));
  assert.ok(plan.order.indexOf('education') < plan.order.indexOf('experience'));
});

test('资深 fixture：不前置教育，密度切 compact，经历/项目走 compact 变体', async () => {
  const data = await loadFixture('senior-heavy');
  const plan = planResumeLayout(data, 't1-classic', 'zh');
  assert.equal(plan.educationFirst, false);
  assert.equal(plan.density, 'compact');
  assert.equal(plan.variants.experience, 'compact');
  assert.equal(plan.variants.projects, 'compact');
  assert.ok(plan.order.indexOf('experience') < plan.order.indexOf('education'));
});

test('非技术技能分组：优先 groups，标签按语言解析；links 参与校验', async () => {
  const data = await loadFixture('non-tech-groups');
  const zh = getSkillGroups(data, 'zh');
  const en = getSkillGroups(data, 'en');
  assert.deepEqual(
    zh.map((group) => group.label),
    ['增长', '运营', '数据与工具'],
  );
  assert.deepEqual(
    en.map((group) => group.label),
    ['Growth', 'Operations', 'Data & Tools'],
  );
  assert.ok(zh.every((group) => group.items.length > 0));

  const plan = planResumeLayout(data, 't2-minimal', 'zh');
  assert.ok(plan.order.includes('skills'));
});

test('学术 fixture：t6 顺序包含 publications，且排在 projects 前', async () => {
  const data = await loadFixture('academic');
  const plan = planResumeLayout(data, 't6-academic', 'zh');
  assert.ok(plan.order.includes('publications'));
  assert.ok(plan.order.indexOf('publications') < plan.order.indexOf('projects'));
});

test('极简 fixture：空 section 全部剔除，不产生空标题', async () => {
  const data = await loadFixture('minimal');
  const presence = getSectionPresence(data, 'zh');
  assert.equal(presence.summary, true);
  assert.equal(presence.education, true);
  assert.equal(presence.experience, false);
  assert.equal(presence.projects, false);
  assert.equal(presence.skills, false);
  assert.equal(presence.publications, false);
  assert.equal(presence.interests, false);

  const plan = planResumeLayout(data, 't1-classic', 'zh');
  assert.deepEqual(plan.order, ['summary', 'education']);
  assert.deepEqual(plan.aside, []);
});

test('纯英文 fixture：单语字段也能正确判存在性/密度/技能分组', async () => {
  const data = await loadFixture('english');
  const presence = getSectionPresence(data, 'en');
  assert.equal(presence.summary, true);
  assert.equal(presence.experience, true);
  assert.equal(presence.skills, true);
  const plan = planResumeLayout(data, 't2-minimal', 'en');
  assert.equal(plan.educationFirst, false);
  assert.ok(plan.order.includes('experience'));
  assert.ok(plan.order.includes('skills'));
  assert.ok(estimateContentWeight(data, 'en') > 0);
});

test('所有样式：order/aside 只含非空 section，侧栏样式把技能/语言/荣誉放 aside', async () => {
  const data = await loadFixture('senior-heavy');
  const presence = getSectionPresence(data, 'zh');
  for (const styleId of STYLE_IDS) {
    const plan = planResumeLayout(data, styleId, 'zh');
    for (const kind of [...plan.order, ...plan.aside]) {
      assert.equal(presence[kind], true, `${styleId} 渲染了空 section ${kind}`);
    }
    assert.equal(
      plan.order.some((kind) => plan.aside.includes(kind)),
      false,
      `${styleId} 同一 section 同时进了主栏和侧栏`,
    );
  }
  const sidebar = planResumeLayout(data, 't3-sidebar', 'zh');
  assert.ok(sidebar.aside.includes('skills'));
  assert.ok(sidebar.aside.includes('languages'));
});

test('resolveDensity 边界', () => {
  assert.equal(resolveDensity(0), 'cozy');
  assert.equal(resolveDensity(900), 'cozy');
  assert.equal(resolveDensity(901), 'normal');
  assert.equal(resolveDensity(1900), 'compact');
  assert.equal(resolveDensity(5000), 'compact');
});
