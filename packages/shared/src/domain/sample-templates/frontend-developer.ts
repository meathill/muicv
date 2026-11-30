import type { SampleResumeTemplate } from './types.ts';

const template: SampleResumeTemplate = {
  slug: 'frontend-developer',
  category: 'dev',
  templateId: 't4-tech',
  accent: '#0284c7',
  name: { zh: '资深前端开发工程师简历模板', en: 'Senior Frontend Engineer Resume Template' },
  role: { zh: '资深前端开发工程师', en: 'Senior Frontend Engineer' },
  summary: {
    zh: '专为中高级前端开发、Web 性能专家打造。突出 React 19 / Next.js 实战架构、微前端演进、Core Web Vitals 优化指标与 Design System 建设成果。',
    en: 'Designed for Senior Frontend Developers and Web Performance Specialists. Highlights React 19/Next.js architectures, micro-frontends, Core Web Vitals optimizations, and Design Systems.',
  },
  highlights: {
    zh: [
      '量化指标突出：量化呈现首屏加载耗时从 3.2s 降至 0.8s、打包体积减少 45% 等硬核数据',
      '架构深度结合：覆盖微前端 Module Federation 拆分、Turbopack 迁移与跨端组件库工程化',
      '高频 ATS 匹配：原生适配 React、TypeScript、Next.js、Tailwind CSS、CI/CD 等招聘关键词',
    ],
    en: [
      'Metric-driven impact: Highlights 75% faster LCP, 45% bundle reduction, and 99.9% web uptime',
      'Deep architectural scope: Covers Micro-frontends, Module Federation, Turbopack, and Design Systems',
      'High ATS keyword density: Pre-tuned for React, TypeScript, Next.js, Tailwind CSS, and Web Vitals',
    ],
  },
  atsKeywords: [
    'React 19',
    'Next.js',
    'TypeScript',
    'Tailwind CSS',
    'Core Web Vitals',
    'LCP / INP 优化',
    '微前端 (Micro-frontends)',
    'Module Federation',
    'Design System',
    'CI/CD 自动化',
    'GraphQL',
    'Zustand / Redux Toolkit',
  ],
  seoTitle: {
    zh: '前端开发工程师简历模板与范文（双语/可导出A4 PDF）- MuiCV',
    en: 'Senior Frontend Engineer Resume Template & Example (Bilingual / PDF) - MuiCV',
  },
  seoDescription: {
    zh: '免费使用资深前端工程师简历模板与优秀范文。包含 React/TypeScript/Next.js/性能优化量化案例，中英双语可在线预览、一键导出 A4 PDF。',
    en: 'Free Senior Frontend Engineer resume template & example. Features quantified React, TypeScript, Next.js, and Web Vitals achievements. Bilingual preview & clean A4 PDF export.',
  },
  data: {
    schemaVersion: 1,
    name: { zh: '林子轩', en: 'Alex Lin' },
    title: { zh: '资深前端开发工程师', en: 'Senior Frontend Engineer' },
    tagline: {
      zh: '专注于 React 架构演进、Web 核心性能指标与前端工程化建设',
      en: 'Specializing in React architecture, Web Vitals performance, and modern frontend tooling',
    },
    contact: {
      location: { zh: '上海 · 浦东新区', en: 'Shanghai, China' },
      email: 'alex.lin.frontend@example.com',
      phone: '+86 138-0000-1122',
      web: 'https://alexlin.dev',
      github: 'github.com/alexlin-dev',
    },
    summary: {
      zh: '6 年前端研发经验，深度主导过千万级日活商业化 SaaS 与高并发 Web 应用的前端架构演进。精通 React/Next.js 生态与 TypeScript 类型系统，对前端工程化、微前端治理、Core Web Vitals（LCP/INP）性能优化与 Design System 组件库建设有丰富落地经验。多次带领团队攻克复杂技术重构，追求代码效率与用户体验的极致平衡。',
      en: 'Senior Frontend Engineer with 6+ years of experience architecting high-traffic SaaS and web applications. Deep expertise in React/Next.js ecosystems and TypeScript. Proven track record in micro-frontends, Core Web Vitals (LCP/INP) optimization, and enterprise Design System governance.',
    },
    experience: [
      {
        org: { zh: '星云智联网络科技有限公司', en: 'Nebula Cloud Tech' },
        role: { zh: '前端技术负责人 / 资深架构师', en: 'Lead Frontend Architect' },
        period: '2023.04 - 至今',
        location: { zh: '上海', en: 'Shanghai' },
        bullets: {
          zh: [
            '主导企业级低代码数据看板平台的前端架构重构，采用 Next.js App Router + Turbopack，首屏 LCP 耗时由 3.4s 降至 0.82s，提升 76%',
            '基于 Web Components 与 Tailwind CSS 搭建统一 Design System 组件库，覆盖 12 个业务线，减少重复代码超过 40%，研发交付周期缩短 30%',
            '设计并落地微前端方案（Module Federation），实现 6 个大型独立子应用无缝整合与按需加载，热更新耗时由 45s 降至 3s',
            '制定全链路前端监控体系与 Sentry 异常上报规范，配合 Sentry + Performance API 实现白屏率从 0.18% 降至 0.01%',
          ],
          en: [
            'Led frontend architecture overhaul for enterprise analytics platform using Next.js & Turbopack, slashing LCP from 3.4s to 0.82s (76% improvement)',
            'Built unified Design System with Tailwind CSS & Web Components across 12 product lines, cutting duplicated code by 40% and shortening delivery cycles by 30%',
            'Architected Micro-frontend migration via Module Federation, enabling independent deployments across 6 apps and cutting HMR reload from 45s to 3s',
            'Implemented end-to-end frontend monitoring & telemetry, lowering runtime error rate from 0.18% to 0.01%',
          ],
        },
      },
      {
        org: { zh: '云腾互动信息技术有限公司', en: 'Yunteng Interactive' },
        role: { zh: '高级前端工程师', en: 'Senior Frontend Developer' },
        period: '2020.07 - 2023.03',
        location: { zh: '杭州', en: 'Hangzhou' },
        bullets: {
          zh: [
            '负责核心电商交易链路（商品详情、购物车、订单确认）的性能攻坚，利用 Virtual List 与 Service Worker 离线缓存，交互卡顿率下降 65%',
            '搭建 CI/CD 自动化检测流水线（Biome + Playwright + Bundle Analyzer），将生产构建体积压缩 42%，拦截 90% 以上的基础语法与类型隐患',
            '推进 TypeScript 严格模式全量覆盖，梳理重构 80+ 核心业务 API 契约定义，线上类型错误归零',
          ],
          en: [
            'Spearheaded core e-commerce checkout flow optimization, reducing interaction jank by 65% with virtualized lists and Service Worker caching',
            'Designed CI/CD quality gate with Biome, Playwright, and bundle analysis, reducing bundle size by 42% and preventing regression bugs',
            'Enforced strict TypeScript coverage across 80+ critical endpoints, eliminating client-side undefined type errors',
          ],
        },
      },
    ],
    education: [
      {
        school: { zh: '同济大学', en: 'Tongji University' },
        degree: { zh: '计算机科学与技术 · 工学学士', en: 'B.S. in Computer Science' },
        period: '2016.09 - 2020.06',
        detail: {
          zh: '主修课程：数据结构、操作系统、计算机网络、编译原理。校级一等奖学金。',
          en: 'Focus on Data Structures, OS, Networking. University 1st Class Scholarship.',
        },
      },
    ],
    projects: [
      {
        name: { zh: 'NextFlow · 现代化富文本协同工作台', en: 'NextFlow · Collaborative Rich-Text Workbench' },
        stack: 'React 19, TypeScript, Tiptap, Yjs, WebSockets, Tailwind CSS',
        period: '2024.01 - 2024.08',
        desc: {
          zh: '基于 CRDT（Yjs）与 Tiptap 开发的多人实时协同编辑系统。实现毫秒级光标同步与冲突解决，单文档支持 50+ 人并发流畅编辑。开源获 2.8k GitHub Stars。',
          en: 'Real-time collaborative editing platform built on CRDT (Yjs) & Tiptap. Supports 50+ concurrent editors with sub-50ms latency. Over 2.8k GitHub stars.',
        },
      },
      {
        name: { zh: 'VitalsScan · Web 性能与无障碍诊断工具', en: 'VitalsScan · Web Vitals & A11y Diagnostics CLI' },
        stack: 'Node.js, Puppeteer, Lighthouse API, TypeScript',
        period: '2023.05 - 2023.11',
        desc: {
          zh: '自动化评测站点 LCP、INP、CLS 指标与 WCAG 2.1 无障碍规范的开源命令行工具，可嵌入 GitHub Actions 自动阻断性能劣化 PR。',
          en: 'Automated CLI for evaluating Core Web Vitals and WCAG 2.1 compliance. Integrates with CI/CD to prevent performance regression.',
        },
      },
    ],
    skills: {
      code: ['TypeScript', 'JavaScript (ESNext)', 'HTML5 / CSS3', 'Node.js', 'Rust (Basic)'],
      design: ['Figma', 'Design Tokens', 'Tailwind CSS', 'Responsive Layout', 'A11y (WCAG 2.1)'],
      research: {
        zh: ['React 19 / Next.js App Router', 'Turbopack / Vite', '微前端架构', 'Web Vitals 性能工程', 'CI/CD 流水线'],
        en: [
          'React 19 / Next.js',
          'Vite / Turbopack',
          'Micro-Frontends',
          'Core Web Vitals Engineering',
          'CI/CD Pipelines',
        ],
      },
    },
    languages: [
      { name: { zh: '中文', en: 'Chinese' }, level: { zh: '母语', en: 'Native' } },
      {
        name: { zh: '英语', en: 'English' },
        level: {
          zh: '熟练（CET-6 / 具备无障碍英文技术交流与文档编写能力）',
          en: 'Fluent (Professional Working Proficiency)',
        },
      },
    ],
  },
};

export default template;
