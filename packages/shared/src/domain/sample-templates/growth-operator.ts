import type { SampleResumeTemplate } from './types.ts';

const template: SampleResumeTemplate = {
  slug: 'growth-operator',
  category: 'ops',
  templateId: 't10-infographic',
  accent: '#ea580c',
  name: { zh: '用户增长运营简历模板', en: 'Growth Operations Resume Template' },
  role: { zh: '用户增长运营', en: 'Growth Operations Manager' },
  summary: {
    zh: '面向用户增长、活动运营与私域运营岗位。用 AARRR、增长实验与渠道 ROI 组织经历，突出新增、留存、转化与 GMV 等可量化结果。',
    en: 'For user growth, campaign, and private-domain operations roles. Structures experience around AARRR, growth experiments, and channel ROI, with quantified acquisition, retention, conversion, and GMV outcomes.',
  },
  highlights: {
    zh: [
      '增长结果明确：3 个月带来 8.7 万新增注册，裂变系数从 0.3 提升到 0.9',
      '运营体系化：私域 600+ 社群、30+ 场增长实验与活动复盘模板，获客成本下降 28%',
      '关键词覆盖：用户增长、AARRR、私域运营、活动运营、渠道投放、ROI、留存与转化',
    ],
    en: [
      'Growth outcomes: 87k new signups in three months and virality from 0.3 to 0.9',
      'Systematic operations: 600+ private-domain groups, 30+ experiments, and campaign reviews, cutting CAC by 28%',
      'ATS coverage: user growth, AARRR, private-domain operations, campaigns, channel ROI, retention, and conversion',
    ],
  },
  atsKeywords: [
    '用户增长',
    'AARRR',
    '增长实验',
    '私域运营',
    '活动运营',
    '内容运营',
    '渠道投放',
    'ROI',
    '留存率',
    '转化率',
    '裂变增长',
    'SQL',
  ],
  seoTitle: {
    zh: '用户增长运营简历模板与范文（增长/私域方向）- MuiCV',
    en: 'Growth Operations Resume Template & Example - MuiCV',
  },
  seoDescription: {
    zh: '免费使用用户增长运营简历模板。包含 AARRR、增长实验、私域/活动运营、渠道 ROI 与留存转化量化案例，中英双语预览、一键导出 A4 PDF。',
    en: 'Free growth operations resume template with AARRR, experiments, private-domain campaigns, channel ROI, retention, and conversion metrics. Bilingual preview and PDF export.',
  },
  data: {
    schemaVersion: 1,
    name: { zh: '江见月', en: 'Jianyue Jiang' },
    title: { zh: '用户增长运营', en: 'Growth Operations Manager' },
    tagline: {
      zh: '3 个月 8.7 万新增，裂变系数 0.3 → 0.9',
      en: '87k signups in three months, virality 0.3 → 0.9',
    },
    contact: {
      location: { zh: '上海 · 浦东新区', en: 'Shanghai, China' },
      email: 'jianyue.jiang@example.com',
      phone: '+86 137-0000-3311',
      links: [
        { label: '作品集', url: 'https://growth.jianyue.example.com' },
        { label: '公众号', url: 'https://wechat.example.com/growth-notes' },
      ],
    },
    summary: {
      zh: '5 年互联网用户增长与运营经验，负责过教育、消费两条业务线。擅长私域体系、活动运营与增长实验，主导过 3 个从 0 到 1 的项目，累计带来 80 万新增用户与 2,200 万元 GMV；3 个月裂变项目带来 8.7 万新增注册，裂变系数从 0.3 提升到 0.9。',
      en: 'Five years in user growth and operations across education and consumer businesses. Specialized in private-domain programs, campaigns, and growth experiments. Led three zero-to-one initiatives driving 800k new users and RMB 22M GMV; a three-month referral program added 87k signups and raised virality from 0.3 to 0.9.',
    },
    experience: [
      {
        org: { zh: '某在线教育平台', en: 'Online Education Platform' },
        role: { zh: '用户增长运营（高级）', en: 'Senior Growth Operations' },
        period: '2022.05 – 至今',
        location: { zh: '上海', en: 'Shanghai' },
        bullets: {
          zh: [
            '搭建私域运营体系，覆盖 600+ 社群与 60 万家长用户，社群月活从 18% 提升到 42%，续费率提升 11 个百分点。',
            '设计并执行 30+ 场增长实验，注册转化率从 3.1% 提升到 5.6%，单客获客成本下降 28%。',
            '主导转介绍裂变项目，3 个月带来 8.7 万新增注册，裂变系数从 0.3 提升到 0.9。',
          ],
          en: [
            'Built a private-domain system across 600+ groups and 600k parents, raising monthly community activity from 18% to 42% and renewal rate by 11 points.',
            'Ran 30+ growth experiments, lifting signup conversion from 3.1% to 5.6% and cutting CAC by 28%.',
            'Led a referral program that added 87k signups in three months, raising virality from 0.3 to 0.9.',
          ],
        },
      },
      {
        org: { zh: '某新消费品牌', en: 'New Consumer Brand' },
        role: { zh: '活动运营', en: 'Campaign Operations' },
        period: '2019.07 – 2022.04',
        location: { zh: '杭州', en: 'Hangzhou' },
        bullets: {
          zh: [
            '负责电商大促活动策划与执行，双十一 GMV 从 1,200 万增长到 4,300 万元，ROI 稳定在 4.2 以上。',
            '搭建活动复盘模板与指标体系，复盘周期从 5 天缩短到 1 天，活动复用率提升 45%。',
            '管理 6 个渠道投放预算，按月优化投放组合，获客成本下降 19%。',
          ],
          en: [
            'Owned e-commerce campaign planning; grew Double 11 GMV from RMB 12M to 43M while keeping ROI above 4.2.',
            'Created campaign review templates and metrics, shortening reviews from five days to one and raising reuse by 45%.',
            'Managed six channel budgets, optimizing the mix monthly and reducing CAC by 19%.',
          ],
        },
      },
    ],
    education: [
      {
        school: { zh: '上海大学', en: 'Shanghai University' },
        degree: { zh: '市场营销 本科', en: 'B.A. in Marketing' },
        period: '2015.09 – 2019.06',
      },
    ],
    projects: [
      {
        name: { zh: '家长社群增长体系', en: 'Parent Community Growth System' },
        period: '2023 – 2024',
        desc: {
          zh: '设计分层社群、内容日历与积分体系，覆盖 600+ 社群；通过标签与自动化 SOP 把运营人效提升 2.3 倍。',
          en: 'Designed tiered communities, content calendars, and a points system across 600+ groups; tagging and automation improved ops efficiency 2.3x.',
        },
      },
      {
        name: { zh: '转介绍裂变项目', en: 'Referral Growth Program' },
        period: '2022',
        desc: {
          zh: '重设邀请奖励与分享路径，3 个月新增 8.7 万注册，裂变系数从 0.3 提升到 0.9。',
          en: 'Redesigned invite rewards and sharing paths, adding 87k signups in three months and raising virality from 0.3 to 0.9.',
        },
      },
    ],
    skills: {
      groups: [
        { label: { zh: '增长', en: 'Growth' }, items: ['AARRR', '增长实验', '裂变增长', '渠道投放'] },
        { label: { zh: '运营', en: 'Operations' }, items: ['私域运营', '活动运营', '内容运营', '社群运营'] },
        { label: { zh: '数据与工具', en: 'Data & Tools' }, items: ['SQL', '漏斗分析', '留存分析', 'GA4', '神策'] },
      ],
    },
    languages: [
      { name: { zh: '英语', en: 'English' }, level: { zh: 'CET-6 · 可日常沟通', en: 'CET-6 · working proficiency' } },
    ],
    awards: [{ year: '2024', title: { zh: '年度增长项目一等奖', en: 'Growth Project of the Year, First Prize' } }],
    interests: {
      zh: ['内容创作', '马拉松', '播客'],
      en: ['Content creation', 'Marathon', 'Podcasts'],
    },
  },
};

export default template;
