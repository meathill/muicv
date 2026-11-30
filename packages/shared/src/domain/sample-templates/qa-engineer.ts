import type { SampleResumeTemplate } from './types.ts';

const template: SampleResumeTemplate = {
  slug: 'qa-engineer',
  category: 'qa',
  templateId: 't8-ats',
  accent: '#b45309',
  name: { zh: '测试工程师简历模板（自动化 / 测试开发方向）', en: 'QA Engineer Resume Template (Automation / SDET)' },
  role: { zh: '测试开发工程师 / QA Engineer', en: 'QA Engineer / SDET' },
  summary: {
    zh: '面向自动化测试、测试开发与质量保障岗位。以接口/UI 自动化、性能测试与质量度量为骨架，突出覆盖率提升、发布周期缩短与线上缺陷率下降等可验证成果。',
    en: 'Built for automation, SDET, and quality engineering roles. Focuses on API/UI automation, performance testing, and quality metrics, with verifiable outcomes in coverage, release cadence, and production defect rate.',
  },
  highlights: {
    zh: [
      '质量结果量化：接口自动化覆盖率从 62% 提升到 91%，线上 P1/P2 缺陷率下降 47%',
      '工程化落地：Playwright + Pytest 分层测试与 CI 门禁，回归时间从 6 小时压缩到 35 分钟',
      '关键词精准：覆盖自动化测试、接口测试、性能测试、质量保障与 CI/CD 等招聘高频词',
    ],
    en: [
      'Quantified quality: raised API automation coverage from 62% to 91% and cut P1/P2 production defects by 47%',
      'Engineering depth: layered Playwright + Pytest suites with CI gates, reducing regression from 6 hours to 35 minutes',
      'ATS aligned: covers automation, API testing, performance testing, quality assurance, and CI/CD keywords',
    ],
  },
  atsKeywords: [
    '自动化测试',
    '测试开发 (SDET)',
    'Playwright',
    'Pytest',
    'Selenium',
    '接口测试',
    '性能测试',
    'JMeter',
    'CI/CD',
    '质量保障',
    '缺陷管理',
    '敏捷测试',
  ],
  seoTitle: {
    zh: '测试工程师简历模板与范文（自动化/测试开发方向）- MuiCV',
    en: 'QA Engineer Resume Template & Example (Automation / SDET) - MuiCV',
  },
  seoDescription: {
    zh: '免费使用测试工程师简历模板与优秀范文。包含 Playwright/Pytest/接口/性能测试与质量度量量化案例，中英双语可预览、一键导出 A4 PDF。',
    en: 'Free QA Engineer resume template and example with Playwright, Pytest, API, and performance testing metrics. Bilingual preview and clean A4 PDF export.',
  },
  data: {
    schemaVersion: 1,
    name: { zh: '周予安', en: "Yu'an Zhou" },
    title: { zh: '测试开发工程师', en: 'QA Engineer / SDET' },
    tagline: {
      zh: '用自动化和质量度量把回归从 6 小时压到 35 分钟',
      en: 'Cutting regression from 6 hours to 35 minutes with automation and quality metrics',
    },
    contact: {
      location: { zh: '深圳 · 南山区', en: 'Shenzhen, China' },
      email: 'yuan.zhou.qa@example.com',
      phone: '+86 136-0000-6605',
      github: 'github.com/yuan-qa',
      links: [{ label: '测试博客', url: 'https://qa.yuan.example.com' }],
    },
    summary: {
      zh: '5 年测试开发经验，负责过电商交易与 SaaS 两条业务线的质量保障。擅长接口/UI 自动化分层、性能压测、CI 质量门禁与缺陷分析，主导过测试平台从 0 到 1 的建设，接口自动化覆盖率从 62% 提升到 91%，线上 P1/P2 缺陷率下降 47%。',
      en: 'Five years in test development across e-commerce and SaaS. Specialized in layered API/UI automation, performance testing, CI quality gates, and defect analysis. Led a test platform from scratch, raising API automation coverage from 62% to 91% and cutting P1/P2 production defects by 47%.',
    },
    experience: [
      {
        org: { zh: '某电商平台', en: 'E-commerce Platform' },
        role: { zh: '测试开发工程师', en: 'QA Engineer / SDET' },
        period: '2022.04 – 至今',
        location: { zh: '深圳', en: 'Shenzhen' },
        bullets: {
          zh: [
            '搭建 Playwright + Pytest 分层测试体系，覆盖 380 个核心接口与 26 条关键链路，接口自动化覆盖率从 62% 提升到 91%。',
            '把自动化回归接入 CI 门禁，合并前必跑 1,200 条用例，回归时间从 6 小时压缩到 35 分钟，发布频率从每周 2 次提升到每日 3 次。',
            '建立线上质量看板与缺陷归因机制，P1/P2 缺陷率下降 47%，重复缺陷占比从 18% 降到 6%。',
          ],
          en: [
            'Built a layered Playwright + Pytest suite covering 380 core APIs and 26 critical journeys, raising API automation coverage from 62% to 91%.',
            'Integrated 1,200 automated cases into CI gates, cutting regression from 6 hours to 35 minutes and increasing releases from twice weekly to three per day.',
            'Created production quality dashboards and defect root-cause reviews, reducing P1/P2 defects by 47% and duplicate defects from 18% to 6%.',
          ],
        },
      },
      {
        org: { zh: '某 SaaS 创业公司', en: 'SaaS Startup' },
        role: { zh: '测试工程师', en: 'QA Engineer' },
        period: '2019.07 – 2022.03',
        location: { zh: '广州', en: 'Guangzhou' },
        bullets: {
          zh: [
            '负责多租户 CRM 的功能与接口测试，设计 600+ 条用例，版本漏测率从 9% 降到 2%。',
            '用 JMeter 对核心查询做性能压测，定位 3 个慢查询与 2 处缓存击穿，P95 延迟从 1.8s 降到 320ms。',
            '编写测试规范与新人手册，团队 4 人按统一模板产出用例，评审返工减少 40%。',
          ],
          en: [
            'Owned functional and API testing for a multi-tenant CRM, designing 600+ cases and reducing escaped defects from 9% to 2%.',
            'Used JMeter to load-test core queries, finding three slow queries and two cache stampedes, cutting P95 latency from 1.8s to 320ms.',
            'Authored testing standards and onboarding guides; four engineers adopted one case template, reducing review rework by 40%.',
          ],
        },
      },
    ],
    education: [
      {
        school: { zh: '华南理工大学', en: 'South China University of Technology' },
        degree: { zh: '软件工程 本科', en: 'B.Eng. in Software Engineering' },
        period: '2015.09 – 2019.06',
        detail: {
          zh: 'GPA 3.5/4.0；软件测试课程设计优秀。',
          en: 'GPA 3.5/4.0; outstanding software testing coursework.',
        },
      },
    ],
    projects: [
      {
        name: { zh: '分层自动化测试平台', en: 'Layered Test Automation Platform' },
        stack: 'Playwright · Pytest · Docker · Jenkins',
        period: '2023 – 2024',
        desc: {
          zh: '统一管理 1,200+ 条用例与环境配置，支持并行执行、失败重试和 Allure 报告；把 flaky 用例占比从 12% 压到 3%。',
          en: 'Centralized 1,200+ cases and environments with parallel execution, retries, and Allure reports; reduced flaky cases from 12% to 3%.',
        },
      },
      {
        name: { zh: '交易链路性能基线', en: 'Trading Performance Baseline' },
        stack: 'JMeter · Grafana · Prometheus',
        period: '2022',
        desc: {
          zh: '建立下单/支付链路压测基线，覆盖 8 个场景与 3 档流量，提前发现 2 处连接池瓶颈。',
          en: 'Built load-test baselines for order and payment flows across eight scenarios and three traffic tiers, exposing two connection-pool bottlenecks.',
        },
      },
    ],
    skills: {
      groups: [
        { label: { zh: '自动化', en: 'Automation' }, items: ['Playwright', 'Pytest', 'Selenium', '接口测试'] },
        { label: { zh: '性能与工具', en: 'Performance & Tools' }, items: ['JMeter', 'Grafana', 'Docker', 'Jenkins'] },
        { label: { zh: '质量体系', en: 'Quality' }, items: ['测试策略', '缺陷管理', '质量度量', '敏捷测试'] },
      ],
    },
    languages: [
      {
        name: { zh: '英语', en: 'English' },
        level: { zh: 'CET-6 · 可读写技术文档', en: 'CET-6 · technical reading/writing' },
      },
    ],
    awards: [{ year: '2024', title: { zh: '公司年度质量之星', en: 'Annual Quality Champion' } }],
  },
};

export default template;
