import assert from 'node:assert/strict';
import test from 'node:test';

import {
  assertTemplateResumeData,
  type Bilingual,
  getSampleTemplateBySlug,
  getSampleTemplates,
  getSkillGroups,
  isJsonTemplateId,
  normalizeTemplateCategory,
  pickLang,
  SAMPLE_RESUME_TEMPLATES,
  TEMPLATE_CATEGORIES,
} from '../src/index.ts';

function sides(node: Bilingual<string> | undefined): { zh: string; en: string } {
  return {
    zh: String(pickLang(node, 'zh') ?? '').trim(),
    en: String(pickLang(node, 'en') ?? '').trim(),
  };
}

test('所有样例数据均严格满足 TemplateResumeData', () => {
  for (const template of SAMPLE_RESUME_TEMPLATES) {
    assert.doesNotThrow(() => assertTemplateResumeData(template.data), `模板 [${template.slug}] 数据校验未通过`);
  }
});

test('slug / 人设 / 角色唯一，slug 为 kebab-case，templateId 合法', () => {
  const slugs = new Set<string>();
  const names = new Set<string>();
  const roles = new Set<string>();
  for (const template of SAMPLE_RESUME_TEMPLATES) {
    assert.match(template.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(!slugs.has(template.slug), `slug 重复：${template.slug}`);
    slugs.add(template.slug);

    const name = template.data.name;
    const nameKey = `${sides(name).zh}|${sides(name).en}`;
    assert.ok(!names.has(nameKey), `人设姓名重复：${nameKey}`);
    names.add(nameKey);

    const roleKey = sides(template.role).zh;
    assert.ok(!roles.has(roleKey), `岗位角色重复：${roleKey}`);
    roles.add(roleKey);

    assert.ok(isJsonTemplateId(template.templateId), `templateId 非法：${template.templateId}`);
    assert.match(template.accent, /^#[0-9a-f]{6}$/i);
  }
});

test('每个方向至少 1 款；category 合法，分类标签中英完整', () => {
  const validKeys = new Set(TEMPLATE_CATEGORIES.map((item) => item.key));
  for (const template of SAMPLE_RESUME_TEMPLATES) {
    assert.ok(validKeys.has(template.category), `category 未注册：${template.category}`);
  }
  for (const category of TEMPLATE_CATEGORIES) {
    assert.ok(category.label.zh.trim().length > 0 && category.label.en.trim().length > 0);
    if (category.key === 'all') continue;
    const count = SAMPLE_RESUME_TEMPLATES.filter((item) => item.category === category.key).length;
    assert.ok(count >= 1, `方向 ${category.key} 没有任何样例`);
  }
});

test('文案质量：双语 SEO / 亮点 / ATS 关键词 / 量化经历', () => {
  for (const template of SAMPLE_RESUME_TEMPLATES) {
    const tag = `[${template.slug}]`;
    const title = sides(template.seoTitle);
    assert.ok(title.zh.includes('简历模板'), `${tag} 中文 seoTitle 缺「简历模板」`);
    assert.match(title.en, /resume template/i, `${tag} 英文 seoTitle 缺 Resume Template`);

    const desc = sides(template.seoDescription);
    assert.ok(desc.zh.length >= 50, `${tag} 中文 seoDescription 过短`);
    assert.ok(desc.en.length >= 80, `${tag} 英文 seoDescription 过短`);

    assert.equal(template.highlights.zh.length, template.highlights.en.length, `${tag} 亮点中英数量不一致`);
    assert.ok(template.highlights.zh.length >= 3, `${tag} 亮点少于 3 条`);

    assert.ok(template.atsKeywords.length >= 10, `${tag} ATS 关键词少于 10 个`);
    assert.equal(new Set(template.atsKeywords).size, template.atsKeywords.length, `${tag} ATS 关键词重复`);

    const data = template.data;
    for (const [label, node] of [
      ['name', data.name],
      ['title', data.title],
      ['summary', data.summary],
    ] as const) {
      const value = sides(node as Bilingual<string>);
      assert.ok(value.zh.length > 0 && value.en.length > 0, `${tag} ${label} 缺一边语言`);
    }
    assert.ok(sides(data.summary).zh.length >= 40, `${tag} 中文 summary 过短`);

    assert.ok(data.experience.length >= 2, `${tag} 经历少于 2 段`);
    for (const [index, item] of data.experience.entries()) {
      const zhBullets = (pickLang<string[]>(item.bullets, 'zh') as string[]) ?? [];
      const enBullets = (pickLang<string[]>(item.bullets, 'en') as string[]) ?? [];
      assert.ok(zhBullets.length >= 2 && enBullets.length >= 2, `${tag} 第 ${index + 1} 段经历双语 bullet 少于 2 条`);
      assert.ok(
        zhBullets.some((bullet) => /\d/.test(bullet)),
        `${tag} 第 ${index + 1} 段经历缺量化结果（zh）`,
      );
      assert.ok(
        enBullets.some((bullet) => /\d/.test(bullet)),
        `${tag} 第 ${index + 1} 段经历缺量化结果（en）`,
      );
    }

    assert.ok(data.projects.length >= 1, `${tag} 缺项目经历`);
    assert.ok(data.education.length >= 1, `${tag} 缺教育背景`);
    assert.ok(getSkillGroups(data, 'zh').length >= 1, `${tag} 缺技能分组（zh）`);
    assert.ok(getSkillGroups(data, 'en').length >= 1, `${tag} 缺技能分组（en）`);
  }
});

test('seoTitle 不自带品牌后缀，英文长度给 layout 后缀留足空间', () => {
  // 品牌由各 layout 的 title template 统一追加（英文 ' · MuiCV' 共 8 字符），
  // seoTitle 里再写死品牌会出现 '… - MuiCV · MuiCV' 这类重复后缀。
  const EN_TITLE_MAX = 51;
  for (const template of SAMPLE_RESUME_TEMPLATES) {
    const tag = `[${template.slug}]`;
    const title = sides(template.seoTitle);
    assert.ok(!title.zh.includes('MuiCV') && !title.zh.includes('Mui简历'), `${tag} 中文 seoTitle 不应自带品牌后缀`);
    assert.ok(!title.en.includes('MuiCV'), `${tag} 英文 seoTitle 不应自带品牌后缀`);
    assert.ok(
      title.en.length <= EN_TITLE_MAX,
      `${tag} 英文 seoTitle 过长（${title.en.length}），加 ' · MuiCV' 后应 ≤60`,
    );
  }
});

test('getSampleTemplates 按方向筛选，未知/旧分类回退 all', () => {
  assert.equal(getSampleTemplates('all').length, SAMPLE_RESUME_TEMPLATES.length);
  assert.equal(getSampleTemplates('frontend').length, SAMPLE_RESUME_TEMPLATES.length);
  assert.equal(normalizeTemplateCategory('frontend'), 'all');
  assert.equal(normalizeTemplateCategory('qa'), 'qa');

  const qa = getSampleTemplates('qa');
  assert.equal(qa.length, 1);
  assert.equal(qa[0]?.slug, 'qa-engineer');

  const mobile = getSampleTemplates('mobile');
  assert.ok(mobile.length >= 2);
  assert.ok(mobile.every((item) => item.category === 'mobile'));
});

test('getSampleTemplateBySlug 可以按 slug 查找', () => {
  const found = getSampleTemplateBySlug('ai-engineer');
  assert.ok(found);
  assert.equal(found.templateId, 't4-tech');
  assert.equal(getSampleTemplateBySlug('non-existent'), null);
});
