import type { SampleResumeTemplate } from './types.ts';

const template: SampleResumeTemplate = {
  slug: 'product-manager',
  category: 'product',
  templateId: 't2-minimal',
  accent: '#d97706',
  name: { zh: '资深技术产品经理简历模板', en: 'Senior Product Manager Resume Template' },
  role: { zh: '资深技术产品经理', en: 'Senior Technical Product Manager' },
  summary: {
    zh: '适合 B 端 SaaS、AI 产品化、平台型与用户增长产品经理。突出从需求洞察、PRD 撰写、敏捷迭代到商业化增长的数据指标。',
    en: 'Ideal for B2B SaaS, AI-native Products, and Growth PMs. Highlights PRD specs, agile delivery, user research, and revenue metrics.',
  },
  highlights: {
    zh: [
      '商业与增长指标量化：主导产品从 0 到 1 迭代，实现 ARR 增长 210%，客户流失率降低 40%',
      '需求与技术平衡：深度掌握技术架构原理，能高效与技术/设计团队无缝沟通并制定清晰的敏捷 Roadmap',
      '高分 ATS 词汇：涵盖 Product Roadmap、PRD、A/B Testing、User Journey、B2B SaaS、SQL 数据分析',
    ],
    en: [
      'Measurable business growth: Scaled SaaS product to 210% ARR growth and reduced churn by 40%',
      'Technical & product balance: Bridges customer pain points and engineering tradeoffs with clear roadmap execution',
      'Top ATS keywords: Product Roadmap, PRD, A/B Testing, User Journey, B2B SaaS, SQL Analytics',
    ],
  },
  atsKeywords: [
    'Product Management (PM)',
    'PRD 需求文档撰写',
    'Product Roadmap 产品路线图',
    '数据分析 (SQL / Mixpanel / GA4)',
    '用户增长与漏斗分析 (Funnel Analysis)',
    'A/B Testing 实验设计',
    'B2B SaaS 商业化',
    '敏捷开发 (Agile / Scrum)',
    '用户调研与旅程图 (User Journey)',
    'GTM 市场进入策略',
  ],
  seoTitle: {
    zh: '资深产品经理简历模板与范文（双语/ATS优化）- MuiCV',
    en: 'Senior Technical Product Manager Resume Template & Example - MuiCV',
  },
  seoDescription: {
    zh: '免费资深技术产品经理简历模板与优秀范文。展示 B端 SaaS、AI 产品落地、需求拆解与增长量化案例，支持在线预览与 A4 PDF 导出。',
    en: 'Free Senior Technical Product Manager resume template. Features B2B SaaS, AI product management, PRDs, and growth metrics. Export A4 PDF.',
  },
  data: {
    schemaVersion: 1,
    name: { zh: '王若曦', en: 'Rosie Wang' },
    title: { zh: '资深技术产品经理', en: 'Senior Technical Product Manager' },
    tagline: {
      zh: '深耕 B 端 SaaS 与 AI 工具产品化，以数据洞察驱动核心业务持续增长',
      en: 'Specializing in B2B SaaS & AI product management with data-driven growth',
    },
    contact: {
      location: { zh: '杭州 · 滨江区', en: 'Hangzhou, China' },
      email: 'rosie.wang.pm@example.com',
      phone: '+86 135-6677-8899',
      web: 'https://rosiewang.pm',
    },
    summary: {
      zh: '6 年互联网产品规划与商业化落地经验。主导过企业级协同协作与 AI 提效工具的 0-1 产品定义及后续高速增长。精通用户痛点调研、复杂业务场景抽象、PRD 规范撰写与 A/B 测试数据分析。擅长跨部门协同推进敏捷迭代，以卓越的产品体验驱动商业转化。',
      en: 'Product Manager with 6+ years of experience leading 0-to-1 product strategies and scaling B2B SaaS products. Skilled in customer discovery, PRD drafting, roadmap prioritization, and data-driven A/B experimentation. Strong track record aligning engineering, UX, and go-to-market teams.',
    },
    experience: [
      {
        org: { zh: '云瀚智能协作科技', en: 'Yunhan Smart Collaboration' },
        role: { zh: '高级产品经理 / 核心产品线负责人', en: 'Senior Product Manager · Core Product Line' },
        period: '2022.05 - 至今',
        location: { zh: '杭州', en: 'Hangzhou' },
        bullets: {
          zh: [
            '负责 AI 智能文档与工作流中台的产品规划与落地，上线 1 年内吸引 1,200+ 家企业客户签约，带动年度经常性收入（ARR）增长 210%',
            '深度优化新用户 Onboarding 旅程与自助试用漏斗，将注册至首次核心功能激活率（Activation Rate）从 24% 提升至 58%',
            '设计全生命周期的客户留存与升级策略，结合用户行为埋点（Mixpanel），将付费客户季度流失率由 6.8% 降至 2.9%',
            '主导跨部门敏捷研发节奏，制定季度 OKR 与产品 Release Roadmap，需求按期交付率保持在 92% 以上',
          ],
          en: [
            'Spearheaded AI Smart Document workspace product from 0 to 1, securing 1,200+ enterprise accounts and driving 210% ARR growth within 12 months',
            'Revamped self-serve onboarding funnel, boosting user activation rate from 24% to 58%',
            'Designed data-informed retention interventions using Mixpanel, cutting quarterly paid user churn from 6.8% to 2.9%',
            'Orchestrated cross-functional agile sprints and quarterly product roadmap with a 92%+ on-time feature release rate',
          ],
        },
      },
      {
        org: { zh: '鼎创先锋数智科技', en: 'Dingchuang Enterprise Solutions' },
        role: { zh: '产品经理', en: 'Product Manager' },
        period: '2019.07 - 2022.04',
        location: { zh: '上海', en: 'Shanghai' },
        bullets: {
          zh: [
            '负责低代码表单与审批流引擎的产品设计，累计支撑 80,000+ 员工日常流程审批，审批流平均流转耗时缩短 45%',
            '主导 15 组核心页面 A/B 测试，优化 CTA 转化链路，试用申请提交率提升 33%',
          ],
          en: [
            'Designed low-code workflow engine for 80k+ enterprise users, reducing internal process approval turnaround by 45%',
            'Conducted 15+ A/B experiments across conversion landing pages, improving trial request conversions by 33%',
          ],
        },
      },
    ],
    education: [
      {
        school: { zh: '浙江大学', en: 'Zhejiang University' },
        degree: { zh: '信息管理与信息系统 · 学士', en: 'B.S. in Information Management & Systems' },
        period: '2015.09 - 2019.06',
      },
    ],
    projects: [
      {
        name: { zh: 'AI-Copilot 智能辅助决策工作流', en: 'AI-Copilot Decision Support Suite' },
        stack: 'LLM, Prompt Engineering, Mixpanel, Figma, PRD',
        period: '2023.08 - 2024.03',
        desc: {
          zh: '在现有 SaaS 中嵌入 AI 生成与摘要能力，月活跃使用率超过 68%，用户单周工时节省预估 4.2 小时。',
          en: 'Embedded generative AI assistant into existing SaaS platform, reaching 68% monthly feature adoption and saving 4.2 hours/user/week.',
        },
      },
    ],
    skills: {
      code: ['SQL', 'Python (Data Analysis)', 'HTML / CSS (Basic)'],
      design: ['PRD Writing', 'Figma Wireframing', 'User Journey Mapping', 'Information Architecture'],
      research: {
        zh: ['用户调研与访谈', 'A/B 测试实验', '增长漏斗分析', '敏捷 Scrum 管理', 'B2B 商业化策略'],
        en: [
          'User Research & Interviews',
          'A/B Testing',
          'Growth Funnel Analytics',
          'Scrum & Agile Management',
          'B2B GTM Strategy',
        ],
      },
    },
  },
};

export default template;
