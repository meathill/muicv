import assert from 'node:assert/strict';
import test from 'node:test';

import {
  assertTemplateResumeData,
  getSkillGroups,
  hasBilingualSide,
  isJsonTemplateId,
  isTemplateId,
  isTemplateLang,
  pickLang,
  TEMPLATE_IDS,
  TEMPLATE_RESUME_SCHEMA_VERSION,
  type TemplateResumeData,
} from '../src/index.ts';

function sample(): TemplateResumeData {
  return {
    schemaVersion: 1,
    name: { zh: '李 凌', en: 'Ling Wei' },
    title: { zh: '产品设计师', en: 'Product Designer' },
    contact: { location: { zh: '上海', en: 'Shanghai' }, email: 'a@b.com' },
    summary: { zh: '一句话', en: 'One line.' },
    experience: [
      {
        org: { zh: '字节', en: 'ByteDance' },
        role: { zh: '实习生', en: 'Intern' },
        period: '2025',
        bullets: { zh: ['x', 'y'], en: ['x', 'y'] },
      },
    ],
    education: [{ school: { zh: '清华', en: 'Tsinghua' }, degree: { zh: '硕士', en: 'MS' }, period: '2023-2026' }],
    projects: [{ name: { zh: '项目', en: 'Project' }, desc: { zh: '描述', en: 'desc' } }],
    skills: { code: ['TS'] },
  };
}

test('pickLang 取双语', () => {
  assert.equal(pickLang({ zh: '中', en: 'CN' }, 'zh'), '中');
  assert.equal(pickLang({ zh: '中', en: 'CN' }, 'en'), 'CN');
});

test('pickLang 单语直通', () => {
  assert.equal(pickLang('单语', 'zh'), '单语');
  assert.equal(pickLang('单语', 'en'), '单语');
});

test('pickLang 缺一边自动 fallback', () => {
  assert.equal(pickLang({ zh: '只有中文' } as never, 'en'), '只有中文');
  assert.equal(pickLang({ en: 'only en' } as never, 'zh'), 'only en');
});

test('pickLang null / undefined → 空串', () => {
  assert.equal(pickLang(undefined, 'zh'), '');
});

test('pickLang 数组双语', () => {
  assert.deepEqual(pickLang({ zh: ['a'], en: ['b'] }, 'zh'), ['a']);
});

test('assertTemplateResumeData: 合法样本通过', () => {
  assert.doesNotThrow(() => assertTemplateResumeData(sample()));
});

test('assertTemplateResumeData: schemaVersion 错', () => {
  const bad = { ...sample(), schemaVersion: 2 };
  assert.throws(() => assertTemplateResumeData(bad), /schemaVersion/);
});

test('assertTemplateResumeData: experience.bullets 必须为 string[]', () => {
  const bad = sample();
  // @ts-expect-error 测试坏数据
  bad.experience[0].bullets = { zh: 'not-array', en: 'no' };
  assert.throws(() => assertTemplateResumeData(bad), /bullets/);
});

test('assertTemplateResumeData: 缺 name 报错', () => {
  const bad = { ...sample() } as Record<string, unknown>;
  delete bad.name;
  assert.throws(() => assertTemplateResumeData(bad));
});

test('TEMPLATE_IDS 包含 default + 12 个可视化模板', () => {
  assert.equal(TEMPLATE_IDS.length, 13);
  assert.ok(isTemplateId('default'));
  assert.ok(isTemplateId('t1-classic'));
  assert.ok(isTemplateId('t6-academic'));
  assert.ok(isTemplateId('t12-executive'));
  assert.equal(isTemplateId('t99-nope'), false);
});

test('isJsonTemplateId 排除 default', () => {
  assert.equal(isJsonTemplateId('default'), false);
  assert.ok(isJsonTemplateId('t3-sidebar'));
});

test('isTemplateLang', () => {
  assert.ok(isTemplateLang('zh'));
  assert.ok(isTemplateLang('en'));
  assert.equal(isTemplateLang('jp'), false);
});

test('assertTemplateResumeData: lang 合法值通过，非法值报错', () => {
  assert.doesNotThrow(() => assertTemplateResumeData({ ...sample(), lang: 'en' }));
  assert.doesNotThrow(() => assertTemplateResumeData(sample()));
  assert.throws(() => assertTemplateResumeData({ ...sample(), lang: 'jp' }), /\$\.lang/);
  assert.throws(() => assertTemplateResumeData({ ...sample(), lang: 1 }), /\$\.lang/);
});

test('assertTemplateResumeData: publication.year 必须为 string', () => {
  const good = sample();
  good.publications = [{ title: { zh: '论文' }, venue: 'CVPR', authors: 'A, B', year: '2024' }];
  assert.doesNotThrow(() => assertTemplateResumeData(good));
  const bad = sample();
  bad.publications = [{ title: { zh: '论文' }, venue: 'CVPR', authors: 'A, B', year: 2024 }];
  assert.throws(() => assertTemplateResumeData(bad), /year/);
});

test('hasBilingualSide: 双语对象带该语言边才为 true', () => {
  const bilingual = sample();
  assert.ok(hasBilingualSide(bilingual, 'zh'));
  assert.ok(hasBilingualSide(bilingual, 'en'));
});

test('hasBilingualSide: 纯单语内容为 false（切换语言只改模板标题）', () => {
  const mono: TemplateResumeData = {
    schemaVersion: 1,
    name: 'Ling Wei',
    title: 'Product Designer',
    contact: { email: 'a@b.com' },
    summary: 'One line.',
    experience: [{ org: 'Acme', role: 'Designer', period: '2024', bullets: ['x'] }],
    education: [{ school: 'MIT', degree: 'BS', period: '2020-2024' }],
    projects: [{ name: 'Project', desc: 'desc' }],
    skills: { code: ['TS'] },
  };
  assert.equal(hasBilingualSide(mono, 'zh'), false);
  assert.equal(hasBilingualSide(mono, 'en'), false);
});

test('hasBilingualSide: 只有 en 边时 zh 为 false', () => {
  const mono: TemplateResumeData = {
    schemaVersion: 1,
    name: { en: 'Ling Wei' },
    title: 'Product Designer',
    contact: { email: 'a@b.com' },
    summary: 'One line.',
    experience: [{ org: 'Acme', role: 'Designer', period: '2024', bullets: ['x'] }],
    education: [{ school: 'MIT', degree: 'BS', period: '2020-2024' }],
    projects: [{ name: 'Project', desc: 'desc' }],
    skills: { code: ['TS'] },
  };
  assert.equal(hasBilingualSide(mono, 'zh'), false);
  assert.equal(hasBilingualSide(mono, 'en'), true);
});

test('schema version 常量与样本一致', () => {
  assert.equal(sample().schemaVersion, TEMPLATE_RESUME_SCHEMA_VERSION);
});

test('getSkillGroups: 优先 groups，并按当前语言取标签、剔除空项', () => {
  const data = sample();
  data.skills.groups = [
    { label: { zh: '测试工具', en: 'Testing' }, items: ['Playwright', ' ', 'Pytest'] },
    { label: { zh: '安全合规', en: 'Security' }, items: [] },
    { label: { zh: '', en: '' }, items: ['ignored'] },
  ];
  assert.deepEqual(getSkillGroups(data, 'zh'), [{ label: '测试工具', items: ['Playwright', 'Pytest'] }]);
  assert.deepEqual(getSkillGroups(data, 'en'), [{ label: 'Testing', items: ['Playwright', 'Pytest'] }]);
});

test('getSkillGroups: 无 groups 时回退旧三桶并给双语默认标签', () => {
  const data = sample();
  data.skills = { design: ['Figma'], code: ['TS'], research: { zh: ['用户研究'], en: ['UX Research'] } };
  assert.deepEqual(getSkillGroups(data, 'zh'), [
    { label: '设计', items: ['Figma'] },
    { label: '工程', items: ['TS'] },
    { label: '研究', items: ['用户研究'] },
  ]);
  assert.deepEqual(getSkillGroups(data, 'en'), [
    { label: 'Design', items: ['Figma'] },
    { label: 'Engineering', items: ['TS'] },
    { label: 'Research', items: ['UX Research'] },
  ]);
});

test('getSkillGroups: groups 全为空时仍回退旧三桶', () => {
  const data = sample();
  data.skills = { code: ['Go'], groups: [{ label: { zh: '空组', en: 'Empty' }, items: [] }] };
  assert.deepEqual(getSkillGroups(data, 'zh'), [{ label: '工程', items: ['Go'] }]);
});

test('assertTemplateResumeData: skills.groups 合法通过，坏数据报错', () => {
  const good = sample();
  good.skills.groups = [{ label: { zh: '运营数据', en: 'Ops & Data' }, items: ['SQL', 'A/B 测试'] }];
  assert.doesNotThrow(() => assertTemplateResumeData(good));

  const badItems = sample();
  badItems.skills.groups = [{ label: { zh: '组' }, items: 'not-array' } as never];
  assert.throws(() => assertTemplateResumeData(badItems), /skills\.groups\[0\]\.items/);

  const badLabel = sample();
  badLabel.skills.groups = [{ items: ['x'] } as never];
  assert.throws(() => assertTemplateResumeData(badLabel), /skills\.groups\[0\]\.label/);
});

test('assertTemplateResumeData: contact.links 合法通过，非 http(s) 报错', () => {
  const good = sample();
  good.contact.links = [
    { label: '作品集', url: 'https://portfolio.example.com' },
    { label: 'GitHub', url: 'http://github.com/example' },
  ];
  assert.doesNotThrow(() => assertTemplateResumeData(good));

  const badUrl = sample();
  badUrl.contact.links = [{ label: 'x', url: 'javascript:alert(1)' }];
  assert.throws(() => assertTemplateResumeData(badUrl), /contact\.links\[0\]\.url/);

  const badLabel = sample();
  badLabel.contact.links = [{ label: '  ', url: 'https://a.dev' }];
  assert.throws(() => assertTemplateResumeData(badLabel), /contact\.links\[0\]\.label/);
});

test('hasBilingualSide: skills.groups 的标签也算双语内容', () => {
  const enOnly: TemplateResumeData = {
    schemaVersion: 1,
    name: 'Ling Wei',
    title: 'Designer',
    contact: { location: 'Shanghai', email: 'a@b.com' },
    summary: 'One line.',
    experience: [{ org: 'Acme', role: 'Designer', period: '2024', bullets: ['x'] }],
    education: [{ school: 'MIT', degree: 'BS', period: '2020-2024' }],
    projects: [{ name: 'Project', desc: 'desc' }],
    skills: { groups: [{ label: { en: 'Tools' }, items: ['TS'] }] },
  };
  assert.equal(hasBilingualSide(enOnly, 'zh'), false);
  assert.equal(hasBilingualSide(enOnly, 'en'), true);
});
