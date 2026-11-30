import type { SampleResumeTemplate } from './types.ts';

const template: SampleResumeTemplate = {
  slug: 'fullstack-developer',
  category: 'dev',
  templateId: 't3-sidebar',
  accent: '#4f46e5',
  name: { zh: '全栈开发工程师简历模板', en: 'Full-Stack Engineer Resume Template' },
  role: { zh: '全栈开发工程师', en: 'Full-Stack Software Engineer' },
  summary: {
    zh: '面向能独立交付从前端界面、后端 API、数据库到云端部署的端到端产品工程师。强调一人闭环与业务快速交付能力。',
    en: 'Tailored for end-to-end Product Engineers handling UI, backend services, relational databases, and serverless/cloud deployments.',
  },
  highlights: {
    zh: [
      '端到端闭环能力：覆盖 React/Next.js 前端、Node.js/Python 后端、PostgreSQL 数据库建模与 AWS/Cloudflare 边缘部署',
      '业务交付效率：主导从 0 到 1 打造多款百万级营收 SaaS 产品，兼顾用户体验与后端稳定性',
      '高密度关键词：全面覆盖 TypeScript、FastAPI、PostgreSQL、Docker、Tailwind、REST/GraphQL',
    ],
    en: [
      'End-to-end full lifecycle ownership: React/Next.js, Node.js/Python, PostgreSQL, and Cloudflare Workers/AWS',
      'Rapid product delivery: Built multiple 0-to-1 SaaS products generating $1M+ ARR with high customer satisfaction',
      'High keyword density: Covers TypeScript, FastAPI, PostgreSQL, Docker, Tailwind CSS, and REST/GraphQL',
    ],
  },
  atsKeywords: [
    'Full Stack',
    'TypeScript',
    'Node.js / Express / NestJS',
    'Python / FastAPI',
    'PostgreSQL / Prisma',
    'React & Next.js',
    'Tailwind CSS',
    'Docker & Containerization',
    'Cloudflare Workers / Edge',
    'Stripe Payment 支付集成',
    'RESTful API & GraphQL',
    'Git / GitHub Actions',
  ],
  seoTitle: {
    zh: '全栈开发工程师简历模板与范文（双语可导出PDF）- MuiCV',
    en: 'Full-Stack Software Engineer Resume Template & Example - MuiCV',
  },
  seoDescription: {
    zh: '免费全栈工程师简历模板，展示 Next.js、Node.js、PostgreSQL、云原生等端到端实战项目与量化成果。支持在线预览中英文并导出 A4 PDF。',
    en: 'Free Full-Stack Engineer resume template showcasing Next.js, Node.js, PostgreSQL, and cloud deployments. Bilingual preview and A4 PDF export.',
  },
  data: {
    schemaVersion: 1,
    name: { zh: '陈一鸣', en: 'Yiming Chen' },
    title: { zh: '全栈开发工程师', en: 'Full-Stack Software Engineer' },
    tagline: {
      zh: '兼具产品思维的端到端交付专家，精通 TypeScript、Next.js、FastAPI 与云原生架构',
      en: 'Product-minded full-stack engineer proficient in TypeScript, Next.js, FastAPI & modern cloud',
    },
    contact: {
      location: { zh: '深圳 · 南山区', en: 'Shenzhen, China' },
      email: 'yiming.chen.dev@example.com',
      phone: '+86 137-2233-4455',
      web: 'https://yiming.codes',
      github: 'github.com/yiming-fullstack',
    },
    summary: {
      zh: '5 年全栈软件开发经验，专注于从 0 到 1 构建高可用商业 SaaS 与现代 Web 应用。技术栈横跨 TypeScript、React/Next.js 前端体系、Node.js/Python 后端服务、PostgreSQL/Redis 数据库以及 Docker 与 CI/CD 自动化流水线。具备极强的独立攻坚与产品化交付能力。',
      en: 'Full-Stack Software Engineer with 5+ years of experience delivering 0-to-1 SaaS products and scalable web apps. Versatile across TypeScript, React/Next.js, Node.js, Python, PostgreSQL, and cloud deployments. Strong product instinct and agile execution.',
    },
    experience: [
      {
        org: { zh: '光年跃动创新实验室', en: 'Lightyear Motion SaaS' },
        role: { zh: '全栈技术负责人', en: 'Lead Full-Stack Engineer' },
        period: '2022.08 - 至今',
        location: { zh: '深圳', en: 'Shenzhen' },
        bullets: {
          zh: [
            '独立负责跨境电商营销工具 SaaS 产品的全栈架构与研发，上线 10 个月内获取 40,000+ 付费企业用户，实现 ARR 超 120 万美元',
            '采用 Next.js 14 + Tailwind CSS + FastAPI 构建前后端分离架构，配合 Cloudflare Pages & Workers 实现全球边缘节点平均响应延迟 < 80ms',
            '设计基于 PostgreSQL (Drizzle ORM) 的多租户数据隔离方案与 Stripe 订阅付费系统，实现 Webhook 零丢失与多币种自动结算',
            '搭建 Docker + GitHub Actions 自动化持续交付流水线，支持代码合并后 4 分钟内自动部署至 Staging 与 Production',
          ],
          en: [
            'Led full-stack engineering of an international B2B SaaS, acquiring 40k+ paying users and generating $1.2M+ ARR within 10 months',
            'Built responsive web interface (Next.js 14, Tailwind) and robust API (FastAPI), achieving sub-80ms global latency via Cloudflare edge',
            'Designed multi-tenant PostgreSQL schema (Drizzle ORM) and Stripe billing integration with fault-tolerant webhook handling',
            'Created automated CI/CD with Docker & GitHub Actions, enabling zero-downtime releases in under 4 minutes',
          ],
        },
      },
      {
        org: { zh: '智联先锋软件科技', en: 'Pioneer Software Lab' },
        role: { zh: '全栈软件工程师', en: 'Full-Stack Developer' },
        period: '2020.07 - 2022.07',
        location: { zh: '广州', en: 'Guangzhou' },
        bullets: {
          zh: [
            '负责企业协同看板的研发，使用 React + Node.js (NestJS) + Socket.io 实现实时任务拖拽协同与状态推送，支撑单房间 200+ 成员并发交互',
            '重构历史慢 SQL 与索引结构，将报表聚合查询响应时间从 4.8s 降低至 230ms，数据库 CPU 占用率下降 55%',
          ],
          en: [
            'Developed collaborative Kanban tool with React, NestJS, and WebSockets, supporting 200+ concurrent interactive users per workspace',
            'Optimized complex SQL queries and PostgreSQL indexes, slashing report analytics runtime from 4.8s to 230ms',
          ],
        },
      },
    ],
    education: [
      {
        school: { zh: '华南理工大学', en: 'South China University of Technology' },
        degree: { zh: '软件工程 · 学士', en: 'B.S. in Software Engineering' },
        period: '2016.09 - 2020.06',
      },
    ],
    projects: [
      {
        name: { zh: 'DevPulse · 开发者指标全景监控看板', en: 'DevPulse · Developer Productivity Analytics' },
        stack: 'Next.js, TypeScript, PostgreSQL, Tailwind CSS, Docker',
        period: '2023.06 - 2024.02',
        desc: {
          zh: '聚合 GitHub PR、Jira 任务与 Sentry 报错数据的研发效能分析系统。通过图表直观洞察团队交付瓶颈，服务于 30+ 技术团队。',
          en: 'Engineering productivity intelligence dashboard aggregating GitHub PRs, Jira issues, and Sentry telemetry across 30+ teams.',
        },
      },
    ],
    skills: {
      code: ['TypeScript', 'JavaScript', 'Python', 'Node.js', 'SQL', 'HTML/CSS'],
      design: ['Next.js', 'React', 'FastAPI', 'NestJS', 'PostgreSQL', 'Tailwind CSS'],
      research: {
        zh: ['全栈敏捷开发', '多租户系统设计', 'Stripe 支付流', 'Docker 容器化', 'Cloudflare Workers 边缘计算'],
        en: [
          'Full-Stack Agility',
          'Multi-tenant Design',
          'Stripe Payments',
          'Docker Containerization',
          'Cloudflare Workers & Edge',
        ],
      },
    },
  },
};

export default template;
