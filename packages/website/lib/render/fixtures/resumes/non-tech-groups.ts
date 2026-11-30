import type { TemplateResumeData } from '@muicv/shared';

const resume = {
  schemaVersion: 1,
  name: {
    zh: '许南乔',
    en: 'Nanqiao Xu',
  },
  title: {
    zh: '用户增长运营',
    en: 'Growth Operations Manager',
  },
  tagline: {
    zh: '从 0 到 1 搭建私域与增长实验体系，擅长用数据找增长杠杆',
    en: 'Built growth experimentation and private-domain programs from zero, data-driven leverage finder',
  },
  contact: {
    location: {
      zh: '上海',
      en: 'Shanghai, China',
    },
    email: 'nanqiao.xu@example.com',
    phone: '+86 137-0000-4403',
    links: [
      {
        label: '作品集',
        url: 'https://nanqiao.example.com',
      },
      {
        label: '公众号',
        url: 'https://wechat.example.com/growth-notes',
      },
    ],
  },
  summary: {
    zh: '5 年互联网用户增长与运营经验，负责过教育、消费两条业务线。擅长私域体系、活动运营与增长实验，主导过 3 个从 0 到 1 的项目，累计带来 80 万新增用户与 2200 万 GMV。',
    en: 'Five years in user growth and operations across education and consumer businesses. Specialized in private-domain programs, campaigns, and growth experiments; led three zero-to-one initiatives driving 800k new users and RMB 22M GMV.',
  },
  experience: [
    {
      org: {
        zh: '某在线教育平台',
        en: 'Online Education Platform',
      },
      role: {
        zh: '用户增长运营（高级）',
        en: 'Senior Growth Operations',
      },
      period: '2022.05 – 至今',
      location: {
        zh: '上海',
        en: 'Shanghai',
      },
      bullets: {
        zh: [
          '搭建私域运营体系，覆盖 60 万家长用户，社群月活从 18% 提升到 42%，续费率提升 11 个百分点。',
          '设计并执行 30+ 场增长实验，把注册转化率从 3.1% 提升到 5.6%，单客获客成本下降 28%。',
          '主导转介绍裂变项目，3 个月带来 8.7 万新增注册，裂变系数从 0.3 提升到 0.9。',
        ],
        en: [
          'Built a private-domain system for 600k parent users; raised monthly community activity from 18% to 42% and renewal rate by 11 points.',
          'Ran 30+ growth experiments, lifting sign-up conversion from 3.1% to 5.6% and cutting CAC by 28%.',
          'Led referral program that added 87k registrations in three months, raising virality coefficient from 0.3 to 0.9.',
        ],
      },
    },
    {
      org: {
        zh: '某新消费品牌',
        en: 'New Consumer Brand',
      },
      role: {
        zh: '活动运营',
        en: 'Campaign Operations',
      },
      period: '2019.07 – 2022.04',
      location: {
        zh: '杭州',
        en: 'Hangzhou',
      },
      bullets: {
        zh: [
          '负责电商大促活动策划与执行，双十一 GMV 从 1200 万增长到 4300 万，ROI 稳定在 4.2 以上。',
          '搭建活动复盘模板与指标体系，把复盘周期从 5 天缩短到 1 天。',
        ],
        en: [
          'Owned e-commerce campaign planning; grew Double 11 GMV from RMB 12M to 43M while keeping ROI above 4.2.',
          'Created campaign review templates and metrics, shortening review cycles from five days to one.',
        ],
      },
    },
  ],
  education: [
    {
      school: {
        zh: '上海大学',
        en: 'Shanghai University',
      },
      degree: {
        zh: '市场营销 本科',
        en: 'B.A. in Marketing',
      },
      period: '2015.09 – 2019.06',
    },
  ],
  projects: [
    {
      name: {
        zh: '家长社群增长体系',
        en: 'Parent Community Growth System',
      },
      period: '2023 – 2024',
      desc: {
        zh: '设计分层社群、内容日历与积分体系，覆盖 600+ 社群；通过标签与自动化 SOP 把运营人效提升 2.3 倍。',
        en: 'Designed tiered communities, content calendars, and a points system across 600+ groups; automation and tagging improved ops efficiency 2.3x.',
      },
    },
    {
      name: {
        zh: '增长实验平台落地',
        en: 'Growth Experiment Playbook',
      },
      period: '2022',
      desc: {
        zh: '沉淀实验设计、分流、统计显著性判定与复盘模板，季度实验数量从 4 个提升到 18 个。',
        en: 'Standardized experiment design, assignment, significance checks, and reviews, increasing quarterly experiments from 4 to 18.',
      },
    },
  ],
  skills: {
    groups: [
      {
        label: {
          zh: '增长',
          en: 'Growth',
        },
        items: ['AARRR', '增长实验', '裂变', '渠道投放'],
      },
      {
        label: {
          zh: '运营',
          en: 'Operations',
        },
        items: ['私域运营', '活动运营', '内容运营', '社群运营'],
      },
      {
        label: {
          zh: '数据与工具',
          en: 'Data & Tools',
        },
        items: ['SQL', '漏斗分析', '留存分析', 'GA4', '神策'],
      },
    ],
  },
  languages: [
    {
      name: {
        zh: '英语',
        en: 'English',
      },
      level: {
        zh: 'CET-6 · 可日常沟通',
        en: 'CET-6 · working proficiency',
      },
    },
  ],
  awards: [
    {
      year: '2024',
      title: {
        zh: '年度增长项目一等奖',
        en: 'Growth Project of the Year, First Prize',
      },
    },
  ],
  interests: {
    zh: ['内容创作', '马拉松', '播客'],
    en: ['Content creation', 'Marathon', 'Podcasts'],
  },
} satisfies TemplateResumeData;

export default resume;
