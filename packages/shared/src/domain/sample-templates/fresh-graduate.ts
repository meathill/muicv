import type { SampleResumeTemplate } from './types.ts';

const template: SampleResumeTemplate = {
  slug: 'fresh-graduate',
  category: 'entry',
  templateId: 't7-corporate',
  accent: '#0891b2',
  name: { zh: '应届生简历模板（计算机 / Java 后端校招）', en: 'New Graduate Resume Template (CS / Java Backend)' },
  role: { zh: '计算机专业应届生 · Java 后端方向', en: 'New Graduate · Java Backend' },
  summary: {
    zh: '面向 2026 届计算机/软件工程校招。以教育背景、两段后端实习与校园项目为主线，突出 Java/Spring Boot 基础、接口开发与压测结果，适合零全职经验的应届生。',
    en: 'For 2026 computer science and software engineering graduates. Leads with education, two backend internships, and campus projects, highlighting Java/Spring Boot fundamentals, API work, and load-test results.',
  },
  highlights: {
    zh: [
      '应届友好：教育前置 + 实习/项目并重，没有全职经历也能撑起一页简历',
      '结果可量化：接口响应从 180ms 降到 65ms、活动 QPS 从 800 提升到 3,200',
      '关键词覆盖：Java、Spring Boot、MySQL、Redis、数据结构、算法、单元测试与 Linux',
    ],
    en: [
      'New-grad friendly: education-first with internships and projects that fill a one-page resume',
      'Quantified outcomes: API latency from 180ms to 65ms and campaign QPS from 800 to 3,200',
      'ATS coverage: Java, Spring Boot, MySQL, Redis, data structures, algorithms, testing, and Linux',
    ],
  },
  atsKeywords: [
    'Java',
    'Spring Boot',
    'MySQL',
    'Redis',
    'MyBatis',
    '数据结构',
    '算法',
    '操作系统',
    '计算机网络',
    '单元测试',
    'Git',
    'Linux',
  ],
  seoTitle: {
    zh: '应届生简历模板与范文（计算机/Java 后端校招）- MuiCV',
    en: 'New Graduate Resume Template & Example (CS / Java Backend) - MuiCV',
  },
  seoDescription: {
    zh: '免费使用应届生简历模板。包含计算机专业教育背景、两段后端实习、校园项目与量化成果，中英双语预览、一键导出 A4 PDF。',
    en: 'Free new graduate resume template with CS education, two backend internships, campus projects, and quantified outcomes. Bilingual preview and A4 PDF export.',
  },
  data: {
    schemaVersion: 1,
    name: { zh: '宋屿', en: 'Yu Song' },
    title: { zh: '计算机专业应届生 · Java 后端方向', en: 'New Graduate · Java Backend' },
    tagline: {
      zh: '2026 届计算机本科，两段后端实习，专注高并发与工程效率',
      en: 'CS graduate (2026) with two backend internships, focused on concurrency and developer productivity',
    },
    contact: {
      location: { zh: '武汉 · 洪山区', en: 'Wuhan, China' },
      email: 'yu.song@example.com',
      phone: '+86 138-0000-4412',
      github: 'github.com/yu-song-dev',
      links: [{ label: '校园博客', url: 'https://blog.yusong.example.com' }],
    },
    summary: {
      zh: '计算机科学与技术本科在读，2026 年 6 月毕业。两段后端实习分别负责订单服务与营销活动系统，熟悉 Java/Spring Boot/MySQL/Redis，能独立完成接口设计、压测与线上问题排查。获校级一等奖学金与 ACM 校赛银奖。',
      en: 'Final-year CS undergraduate graduating in June 2026. Two backend internships covering order services and campaign systems. Proficient in Java, Spring Boot, MySQL, and Redis; comfortable owning API design, load testing, and production troubleshooting.',
    },
    experience: [
      {
        org: { zh: '武汉某电商科技', en: 'E-commerce Tech (Wuhan)' },
        role: { zh: '后端开发实习生', en: 'Backend Engineering Intern' },
        period: '2025.03 – 2025.08',
        location: { zh: '武汉', en: 'Wuhan' },
        bullets: {
          zh: [
            '参与订单履约服务开发，用 Spring Boot 重构 3 个旧接口，平均响应时间从 180ms 降到 65ms。',
            '为营销活动编写 Redis 缓存与限流方案，压测 QPS 从 800 提升到 3,200，活动期间零故障。',
            '补充 40+ 个单元测试，订单模块行覆盖率从 52% 提升到 81%。',
          ],
          en: [
            'Rebuilt three legacy order-fulfillment APIs with Spring Boot, cutting average latency from 180ms to 65ms.',
            'Designed Redis caching and rate limiting for campaign traffic, raising load-test QPS from 800 to 3,200 with zero incidents.',
            'Added 40+ unit tests, lifting order-module line coverage from 52% to 81%.',
          ],
        },
      },
      {
        org: { zh: '光谷某 SaaS 创业公司', en: 'Optics Valley SaaS Startup' },
        role: { zh: 'Java 开发实习生', en: 'Java Development Intern' },
        period: '2024.06 – 2024.09',
        location: { zh: '武汉', en: 'Wuhan' },
        bullets: {
          zh: [
            '负责多租户报表导出模块，用 EasyExcel 替换 POI，导出 10 万行耗时从 90s 降到 12s。',
            '接入统一日志与告警，定位并修复 5 个线上慢查询，数据库 CPU 峰值下降 18%。',
          ],
          en: [
            'Owned multi-tenant report export; replaced POI with EasyExcel and cut 100k-row export time from 90s to 12s.',
            'Instrumented logging and alerts, diagnosed five slow queries, and reduced peak database CPU by 18%.',
          ],
        },
      },
    ],
    education: [
      {
        school: { zh: '华中科技大学', en: 'Huazhong University of Science and Technology' },
        degree: { zh: '计算机科学与技术 本科', en: 'B.Eng. in Computer Science' },
        period: '2021.09 – 2026.06',
        detail: {
          zh: 'GPA 3.7/4.0（专业前 12%）；核心课程：数据结构、操作系统、数据库系统、计算机网络。',
          en: 'GPA 3.7/4.0 (top 12%); coursework: Data Structures, Operating Systems, Databases, Computer Networks.',
        },
      },
    ],
    projects: [
      {
        name: { zh: '校园二手交易平台', en: 'Campus Marketplace' },
        stack: 'Spring Boot · MySQL · Redis · Vue',
        period: '2024.10 – 2025.01',
        desc: {
          zh: '主导后端设计，实现商品、订单、聊天三个模块；引入 Redis 缓存与会话，支撑 2,000+ 注册用户与日均 300 单。',
          en: 'Led backend design for listings, orders, and chat; added Redis caching and sessions, supporting 2,000+ users and 300 daily orders.',
        },
      },
      {
        name: { zh: '简易 RPC 框架', en: 'Mini RPC Framework' },
        stack: 'Java · Netty · ZooKeeper',
        period: '2024.03 – 2024.05',
        desc: {
          zh: '课程设计实现基于 Netty 的 RPC 框架，支持服务注册发现、负载均衡与超时重试；压测单机吞吐 1.2 万 QPS。',
          en: 'Built a Netty-based RPC framework with service discovery, load balancing, and retries; benchmarked 12k QPS on a single node.',
        },
      },
    ],
    skills: {
      groups: [
        { label: { zh: '语言', en: 'Languages' }, items: ['Java', 'SQL', 'Python'] },
        { label: { zh: '框架与中间件', en: 'Frameworks' }, items: ['Spring Boot', 'MyBatis', 'Redis', 'MySQL'] },
        { label: { zh: '工具', en: 'Tooling' }, items: ['Git', 'Maven', 'JUnit', 'JMeter', 'Linux'] },
      ],
    },
    languages: [
      {
        name: { zh: '英语', en: 'English' },
        level: { zh: 'CET-6 · 可读写技术文档', en: 'CET-6 · technical reading/writing' },
      },
    ],
    awards: [
      { year: '2024', title: { zh: 'ACM-ICPC 校赛银奖', en: 'ACM-ICPC Campus Contest, Silver' } },
      { year: '2023', title: { zh: '校级一等奖学金', en: 'First-class University Scholarship' } },
    ],
    interests: {
      zh: ['开源社区', '篮球', '技术写作'],
      en: ['Open source', 'Basketball', 'Technical writing'],
    },
  },
};

export default template;
