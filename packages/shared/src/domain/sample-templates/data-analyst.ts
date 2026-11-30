import type { SampleResumeTemplate } from './types.ts';

const template: SampleResumeTemplate = {
  slug: 'data-analyst',
  category: 'data',
  templateId: 't9-editorial',
  accent: '#c2410c',
  name: { zh: '数据分析师简历模板（业务分析方向）', en: 'Data Analyst Resume Template' },
  role: { zh: '数据分析师', en: 'Data Analyst' },
  summary: {
    zh: '面向业务数据分析、增长分析与 BI 岗位。以指标体系、A/B 实验、漏斗与留存分析为主线，突出分析结论对收入、转化与效率的实际影响。',
    en: 'For business analytics, growth analytics, and BI roles. Centers on metric systems, A/B testing, funnel and retention analysis, with business outcomes in revenue, conversion, and efficiency.',
  },
  highlights: {
    zh: [
      '业务结果明确：通过漏斗与分层分析把注册转化率从 4.1% 提升到 6.3%，年化增收 1,200 万元',
      '方法完整：指标体系建设、A/B 实验设计、统计显著性判断与复盘模板一应俱全',
      '关键词覆盖：SQL、Python、Tableau、Power BI、指标口径、留存/漏斗/用户画像',
    ],
    en: [
      'Business impact: funnel and cohort analysis lifted signup conversion from 4.1% to 6.3%, adding RMB 12M annualized revenue',
      'Method depth: metric systems, experiment design, significance testing, and review templates',
      'ATS coverage: SQL, Python, Tableau, Power BI, metric definitions, retention, funnels, and segmentation',
    ],
  },
  atsKeywords: [
    'SQL',
    'Python',
    'Pandas',
    'Tableau',
    'Power BI',
    'A/B 测试',
    '指标体系',
    '漏斗分析',
    '留存分析',
    '用户画像',
    'Hive',
    '数据可视化',
  ],
  seoTitle: {
    zh: '数据分析师简历模板与范文（业务分析/BI）- MuiCV',
    en: 'Data Analyst Resume Template & Example (Business Analytics) - MuiCV',
  },
  seoDescription: {
    zh: '免费使用数据分析师简历模板。包含 SQL/Python/Tableau、A/B 测试、指标体系与漏斗分析量化案例，中英双语预览、一键导出 A4 PDF。',
    en: 'Free data analyst resume template with SQL, Python, Tableau, A/B testing, metrics, and funnel analysis. Bilingual preview and A4 PDF export.',
  },
  data: {
    schemaVersion: 1,
    name: { zh: '苏晚晴', en: 'Wanqing Su' },
    title: { zh: '数据分析师', en: 'Data Analyst' },
    tagline: {
      zh: '用漏斗与分层分析把注册转化率从 4.1% 提到 6.3%',
      en: 'Lifted signup conversion from 4.1% to 6.3% with funnel and cohort analysis',
    },
    contact: {
      location: { zh: '上海 · 静安区', en: 'Shanghai, China' },
      email: 'wanqing.su@example.com',
      phone: '+86 136-0000-2210',
      links: [{ label: '分析作品集', url: 'https://analytics.wanqing.example.com' }],
    },
    summary: {
      zh: '4 年业务数据分析经验，服务过在线教育与消费两条业务线。擅长指标体系搭建、A/B 实验设计、漏斗与留存分析，主导的注册转化优化项目把转化率从 4.1% 提升到 6.3%，年化增收 1,200 万元。熟练使用 SQL、Python、Tableau 与 Power BI。',
      en: 'Four years in business analytics across online education and consumer businesses. Skilled in metric systems, A/B testing, funnel and retention analysis. Led a signup optimization that raised conversion from 4.1% to 6.3%, adding RMB 12M annualized revenue. Proficient in SQL, Python, Tableau, and Power BI.',
    },
    experience: [
      {
        org: { zh: '某在线教育平台', en: 'Online Education Platform' },
        role: { zh: '数据分析师', en: 'Data Analyst' },
        period: '2022.04 – 至今',
        location: { zh: '上海', en: 'Shanghai' },
        bullets: {
          zh: [
            '搭建注册-试听-付费三级漏斗与指标体系，定位 2 个关键流失环节，注册转化率从 4.1% 提升到 6.3%，年化增收 1,200 万元。',
            '设计并分析 24 个 A/B 实验，建立显著性判断与复盘模板，实验结论落地率从 35% 提升到 68%。',
            '构建用户分层与流失预警模型，把高价值用户月流失率从 7.8% 降到 4.2%。',
          ],
          en: [
            'Built a signup-trial-payment funnel and metric system, finding two key drop-off points and lifting signup conversion from 4.1% to 6.3% for RMB 12M annualized revenue.',
            'Designed and analyzed 24 A/B tests with significance and review templates, raising experiment adoption from 35% to 68%.',
            'Built segmentation and churn-risk models, reducing monthly churn of high-value users from 7.8% to 4.2%.',
          ],
        },
      },
      {
        org: { zh: '某消费品牌', en: 'Consumer Brand' },
        role: { zh: '数据分析师（BI）', en: 'Data Analyst (BI)' },
        period: '2020.07 – 2022.03',
        location: { zh: '杭州', en: 'Hangzhou' },
        bullets: {
          zh: [
            '负责电商经营看板与日报体系，覆盖 GMV、客单、复购等 40+ 指标，日报产出时间从 3 小时降到 20 分钟。',
            '用同期群分析定位复购下滑原因，推动会员权益调整，3 个月复购率提升 6.4 个百分点。',
            '统一 12 个部门的口径定义，减少跨部门对数争议，月度经营会准备时间缩短 50%。',
          ],
          en: [
            'Owned e-commerce dashboards and daily reporting for 40+ metrics, cutting report production from three hours to 20 minutes.',
            'Used cohort analysis to diagnose a repeat-purchase decline, informing membership changes that lifted repeat rate by 6.4 points in three months.',
            'Unified metric definitions across 12 teams, reducing cross-team reconciliation disputes and cutting monthly review prep by 50%.',
          ],
        },
      },
    ],
    education: [
      {
        school: { zh: '上海财经大学', en: 'Shanghai University of Finance and Economics' },
        degree: { zh: '统计学 本科', en: 'B.Sc. in Statistics' },
        period: '2016.09 – 2020.06',
        detail: {
          zh: 'GPA 3.7/4.0；全国大学生统计建模大赛省一等奖。',
          en: 'GPA 3.7/4.0; provincial first prize in the national statistical modeling contest.',
        },
      },
    ],
    projects: [
      {
        name: { zh: '增长指标体系与看板', en: 'Growth Metric System & Dashboard' },
        stack: 'SQL · Python · Tableau',
        period: '2023 – 2024',
        desc: {
          zh: '定义 40+ 指标口径与分层维度，搭建增长看板，周会数据准备时间从 4 小时降到 30 分钟。',
          en: 'Defined 40+ metrics and segmentation dimensions, building a growth dashboard that cut weekly data prep from four hours to 30 minutes.',
        },
      },
      {
        name: { zh: 'A/B 实验复盘模板', en: 'A/B Experiment Review Playbook' },
        stack: 'Python · Statsmodels · SQL',
        period: '2022',
        desc: {
          zh: '沉淀实验设计、样本量计算与显著性判定模板，季度实验数量从 5 个提升到 18 个。',
          en: 'Standardized design, sample-size calculation, and significance checks, increasing quarterly experiments from five to 18.',
        },
      },
    ],
    skills: {
      groups: [
        { label: { zh: '分析工具', en: 'Analytics' }, items: ['SQL', 'Python', 'Pandas', 'Hive'] },
        { label: { zh: '可视化与 BI', en: 'BI & Visualization' }, items: ['Tableau', 'Power BI', 'Excel'] },
        {
          label: { zh: '业务方法', en: 'Methods' },
          items: ['A/B 测试', '指标体系', '漏斗分析', '留存分析', '用户画像'],
        },
      ],
    },
    languages: [
      {
        name: { zh: '英语', en: 'English' },
        level: { zh: 'CET-6 · 可读英文报告', en: 'CET-6 · reads English reports' },
      },
    ],
    awards: [{ year: '2023', title: { zh: '公司增长项目一等奖', en: 'Growth Project First Prize' } }],
  },
};

export default template;
