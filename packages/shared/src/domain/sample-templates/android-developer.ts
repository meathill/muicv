import type { SampleResumeTemplate } from './types.ts';

const template: SampleResumeTemplate = {
  slug: 'android-developer',
  category: 'mobile',
  templateId: 't11-modern',
  accent: '#34a853',
  name: { zh: 'Android 开发工程师简历模板', en: 'Android Developer Resume Template' },
  role: { zh: 'Android 高级开发工程师', en: 'Senior Android Developer' },
  summary: {
    zh: '面向 Android 高级开发与移动端架构岗位。突出 Kotlin/Compose 技术栈、启动与包体积优化、组件化与稳定性治理，含可复用的量化指标。',
    en: 'For senior Android and mobile architecture roles. Highlights Kotlin/Compose, startup and APK size optimization, modularization, and stability work with quantified outcomes.',
  },
  highlights: {
    zh: [
      '性能指标明确：冷启动从 2.1s 降到 0.9s，APK 体积减少 38%，崩溃率从 0.42% 降到 0.08%',
      '架构演进清晰：Jetpack Compose 迁移、模块化拆分与统一图片/网络层，支撑 8 个业务团队并行开发',
      '关键词覆盖：Kotlin、Compose、MVVM、Hilt、Retrofit、ANR、内存优化与 Google Play 发布',
    ],
    en: [
      'Clear performance wins: cold start from 2.1s to 0.9s, APK size down 38%, crash rate from 0.42% to 0.08%',
      'Architecture depth: Compose migration, modularization, and shared image/network layers for eight product teams',
      'ATS coverage: Kotlin, Compose, MVVM, Hilt, Retrofit, ANR, memory optimization, and Google Play releases',
    ],
  },
  atsKeywords: [
    'Kotlin',
    'Jetpack Compose',
    'Android Jetpack',
    'MVVM',
    'Hilt',
    'Retrofit',
    '协程 (Coroutines)',
    '启动优化',
    '包体积优化',
    '组件化',
    'ANR / 内存优化',
    'Google Play',
  ],
  seoTitle: {
    zh: 'Android 开发工程师简历模板与范文（Kotlin/Compose）- MuiCV',
    en: 'Android Developer Resume Template & Example (Kotlin/Compose) - MuiCV',
  },
  seoDescription: {
    zh: '免费使用 Android 开发工程师简历模板。包含 Kotlin/Jetpack Compose、启动优化、包体积与稳定性量化案例，中英双语预览、一键导出 A4 PDF。',
    en: 'Free Android developer resume template with Kotlin, Jetpack Compose, startup, APK size, and stability metrics. Bilingual preview and A4 PDF export.',
  },
  data: {
    schemaVersion: 1,
    name: { zh: '罗嘉树', en: 'Jiashu Luo' },
    title: { zh: 'Android 高级开发工程师', en: 'Senior Android Developer' },
    tagline: {
      zh: '把冷启动从 2.1s 降到 0.9s，崩溃率压到 0.08%',
      en: 'Cold start 2.1s → 0.9s, crash rate down to 0.08%',
    },
    contact: {
      location: { zh: '杭州 · 余杭区', en: 'Hangzhou, China' },
      email: 'jiashu.luo@example.com',
      phone: '+86 135-0000-7706',
      github: 'github.com/jiashu-android',
    },
    summary: {
      zh: '6 年 Android 开发经验，负责过千万级 DAU 内容社区与电商 App。主导 Jetpack Compose 迁移、模块化拆分和性能治理，冷启动从 2.1s 降到 0.9s，APK 体积减少 38%，崩溃率从 0.42% 降到 0.08%。熟悉 Kotlin 协程、Hilt、Retrofit 与 Google Play 发布流程。',
      en: 'Six years in Android development across a 10M+ DAU content community and an e-commerce app. Led Compose migration, modularization, and performance work that cut cold start from 2.1s to 0.9s and APK size by 38%, while reducing crash rate from 0.42% to 0.08%.',
    },
    experience: [
      {
        org: { zh: '某内容社区 App', en: 'Content Community App' },
        role: { zh: 'Android 高级开发工程师', en: 'Senior Android Developer' },
        period: '2021.08 – 至今',
        location: { zh: '杭州', en: 'Hangzhou' },
        bullets: {
          zh: [
            '主导 Feed 模块 Jetpack Compose 迁移，重写 40+ 页面，UI 代码量减少 32%，新页面交付周期从 5 天缩短到 2 天。',
            '做启动链路治理：延迟初始化、基线配置与首帧优化，冷启动从 2.1s 降到 0.9s，首屏渲染时间减少 57%。',
            '推动模块化拆分与依赖收敛，APK 体积从 78MB 降到 48MB（-38%），构建时间减少 41%。',
            '建立崩溃与 ANR 看板，按版本归因 Top 问题，崩溃率从 0.42% 降到 0.08%。',
          ],
          en: [
            'Led the Feed module Compose migration, rewriting 40+ screens and cutting UI code by 32% while shortening new-screen delivery from five days to two.',
            'Optimized startup with lazy initialization, baseline profiles, and first-frame work, reducing cold start from 2.1s to 0.9s and first render by 57%.',
            'Drove modularization and dependency cleanup, reducing APK size from 78MB to 48MB (-38%) and build time by 41%.',
            'Built crash and ANR dashboards with version-level attribution, lowering crash rate from 0.42% to 0.08%.',
          ],
        },
      },
      {
        org: { zh: '某电商 App', en: 'E-commerce App' },
        role: { zh: 'Android 开发工程师', en: 'Android Developer' },
        period: '2018.07 – 2021.07',
        location: { zh: '上海', en: 'Shanghai' },
        bullets: {
          zh: [
            '负责商品详情与购物车模块，支撑大促峰值 12 万 QPS，页面卡顿率从 8.3% 降到 2.1%。',
            '统一图片加载与网络层，接入 WebP 与分片下载，图片流量下降 26%。',
            '补齐 300+ 单元测试与 UI 测试，支付模块回归时间从 3 天缩短到 6 小时。',
          ],
          en: [
            'Owned product detail and cart modules, supporting 120k QPS peaks and reducing jank rate from 8.3% to 2.1%.',
            'Unified image loading and networking with WebP and ranged downloads, reducing image traffic by 26%.',
            'Added 300+ unit and UI tests, shortening payment regression from three days to six hours.',
          ],
        },
      },
    ],
    education: [
      {
        school: { zh: '浙江工业大学', en: 'Zhejiang University of Technology' },
        degree: { zh: '计算机科学与技术 本科', en: 'B.Eng. in Computer Science' },
        period: '2014.09 – 2018.06',
        detail: {
          zh: 'GPA 3.4/4.0；Android 课程项目获院级优秀。',
          en: 'GPA 3.4/4.0; Android course project received departmental honors.',
        },
      },
    ],
    projects: [
      {
        name: { zh: 'Compose 设计系统组件库', en: 'Compose Design System Library' },
        stack: 'Kotlin · Compose · Hilt · Figma Tokens',
        period: '2023 – 2024',
        desc: {
          zh: '沉淀 60+ Compose 组件与主题 token，覆盖 8 个业务团队，重复 UI 开发减少 35%。',
          en: 'Built 60+ Compose components and theme tokens across eight product teams, cutting duplicate UI work by 35%.',
        },
      },
      {
        name: { zh: '启动性能基线平台', en: 'Startup Performance Baseline' },
        stack: 'Macrobenchmark · Gradle · Firebase',
        period: '2022',
        desc: {
          zh: '把冷启动/热启动纳入 CI 基线，版本回归自动报警，连续 6 个版本启动耗时零回退。',
          en: 'Added cold/warm startup baselines to CI with automatic regressions; kept startup time flat across six releases.',
        },
      },
    ],
    skills: {
      groups: [
        {
          label: { zh: '语言与框架', en: 'Languages & Frameworks' },
          items: ['Kotlin', 'Jetpack Compose', 'Coroutines', 'Hilt'],
        },
        { label: { zh: '架构与工程化', en: 'Architecture' }, items: ['MVVM', '模块化', '组件化', 'Gradle'] },
        {
          label: { zh: '性能与发布', en: 'Performance & Release' },
          items: ['启动优化', '包体积优化', 'ANR', 'Google Play'],
        },
      ],
    },
    languages: [
      {
        name: { zh: '英语', en: 'English' },
        level: { zh: 'CET-6 · 可阅读官方文档', en: 'CET-6 · reads official docs' },
      },
    ],
    awards: [{ year: '2023', title: { zh: '公司技术创新奖', en: 'Company Innovation Award' } }],
  },
};

export default template;
