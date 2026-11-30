import type { SampleResumeTemplate } from './types.ts';

const template: SampleResumeTemplate = {
  slug: 'ios-developer',
  category: 'mobile',
  templateId: 't7-corporate',
  accent: '#0071e3',
  name: { zh: 'iOS 开发工程师简历模板', en: 'iOS Developer Resume Template' },
  role: { zh: 'iOS 高级开发工程师', en: 'Senior iOS Developer' },
  summary: {
    zh: '面向 iOS 高级开发与移动端岗位。以 Swift/SwiftUI、稳定性治理、App Store 发布与组件化为核心，示例含启动、内存与审核通过率等量化结果。',
    en: 'For senior iOS roles. Centers on Swift/SwiftUI, stability engineering, App Store releases, and modularization, with quantified startup, memory, and review outcomes.',
  },
  highlights: {
    zh: [
      '稳定性成果：崩溃率从 0.31% 降到 0.06%，启动时间缩短 45%，内存峰值下降 28%',
      '工程化能力：SwiftUI 渐进迁移、模块化与 CI 自动化，App Store 审核一次通过率 95%',
      '关键词覆盖：Swift、SwiftUI、Combine、Concurrency、Instruments、组件化与单元测试',
    ],
    en: [
      'Stability results: crash rate from 0.31% to 0.06%, 45% faster launch, and 28% lower peak memory',
      'Engineering depth: incremental SwiftUI migration, modularization, and CI automation with a 95% first-pass App Store review rate',
      'ATS coverage: Swift, SwiftUI, Combine, Concurrency, Instruments, modularization, and unit testing',
    ],
  },
  atsKeywords: [
    'Swift',
    'SwiftUI',
    'UIKit',
    'Combine',
    'Swift Concurrency',
    'MVVM',
    'Instruments',
    'App Store',
    '组件化',
    '启动优化',
    '内存泄漏',
    '单元测试',
  ],
  seoTitle: {
    zh: 'iOS 开发工程师简历模板与范文（Swift/SwiftUI）- MuiCV',
    en: 'iOS Developer Resume Template & Example (Swift/SwiftUI) - MuiCV',
  },
  seoDescription: {
    zh: '免费使用 iOS 开发工程师简历模板。包含 Swift/SwiftUI、启动优化、稳定性与 App Store 发布量化案例，中英双语预览、一键导出 A4 PDF。',
    en: 'Free iOS developer resume template with Swift, SwiftUI, launch, stability, and App Store release metrics. Bilingual preview and A4 PDF export.',
  },
  data: {
    schemaVersion: 1,
    name: { zh: '唐可', en: 'Ke Tang' },
    title: { zh: 'iOS 高级开发工程师', en: 'Senior iOS Developer' },
    tagline: {
      zh: '崩溃率 0.06%，App Store 审核一次通过率 95%',
      en: '0.06% crash rate, 95% first-pass App Store approval',
    },
    contact: {
      location: { zh: '上海 · 徐汇区', en: 'Shanghai, China' },
      email: 'ke.tang@example.com',
      phone: '+86 137-0000-8807',
      github: 'github.com/ke-tang-ios',
      links: [{ label: '技术博客', url: 'https://ios.ketang.example.com' }],
    },
    summary: {
      zh: '5 年 iOS 开发经验，负责过社交与本地生活两款千万级用户 App。主导 SwiftUI 渐进迁移、启动与内存治理、模块化拆分，崩溃率从 0.31% 降到 0.06%，启动时间缩短 45%，App Store 审核一次通过率 95%。',
      en: 'Five years of iOS development across social and local-services apps with millions of users. Led incremental SwiftUI migration, launch and memory optimization, and modularization, reducing crash rate from 0.31% to 0.06% and launch time by 45%.',
    },
    experience: [
      {
        org: { zh: '某本地生活 App', en: 'Local Services App' },
        role: { zh: 'iOS 高级开发工程师', en: 'Senior iOS Developer' },
        period: '2022.03 – 至今',
        location: { zh: '上海', en: 'Shanghai' },
        bullets: {
          zh: [
            '主导首页与订单模块 SwiftUI 渐进迁移，覆盖 28 个页面，UI 迭代周期从 4 天缩短到 1.5 天。',
            '治理启动链路与首屏渲染，启动时间从 1.8s 降到 1.0s（-45%），首屏卡顿率从 6.7% 降到 1.9%。',
            '建立崩溃与内存监控，定位 12 个高频内存泄漏，崩溃率从 0.31% 降到 0.06%，内存峰值下降 28%。',
            '维护 App Store 发布流程与审核预案，审核一次通过率从 78% 提升到 95%。',
          ],
          en: [
            'Led incremental SwiftUI migration for home and order modules across 28 screens, shortening UI iteration from four days to 1.5.',
            'Optimized launch and first render, cutting launch time from 1.8s to 1.0s (-45%) and first-screen jank from 6.7% to 1.9%.',
            'Built crash and memory monitoring, fixing 12 frequent leaks and reducing crash rate from 0.31% to 0.06% with 28% lower peak memory.',
            'Owned App Store release process and review playbooks, raising first-pass approval from 78% to 95%.',
          ],
        },
      },
      {
        org: { zh: '某社交 App', en: 'Social App' },
        role: { zh: 'iOS 开发工程师', en: 'iOS Developer' },
        period: '2019.07 – 2022.02',
        location: { zh: '杭州', en: 'Hangzhou' },
        bullets: {
          zh: [
            '负责 IM 与会话模块，消息到达率从 97.2% 提升到 99.6%，弱网重连成功率提升 22%。',
            '引入组件化与二进制缓存，全量构建时间从 18 分钟降到 7 分钟。',
            '补齐 260+ 单元测试，消息模块回归时间从 2 天缩短到 5 小时。',
          ],
          en: [
            'Owned IM and conversation modules, raising message delivery from 97.2% to 99.6% and weak-network reconnect success by 22%.',
            'Introduced modularization and binary caching, cutting full build time from 18 to 7 minutes.',
            'Added 260+ unit tests, shortening message-module regression from two days to five hours.',
          ],
        },
      },
    ],
    education: [
      {
        school: { zh: '同济大学', en: 'Tongji University' },
        degree: { zh: '软件工程 本科', en: 'B.Eng. in Software Engineering' },
        period: '2015.09 – 2019.06',
        detail: {
          zh: 'GPA 3.6/4.0；iOS 课程设计获校级优秀。',
          en: 'GPA 3.6/4.0; iOS coursework received university honors.',
        },
      },
    ],
    projects: [
      {
        name: { zh: 'SwiftUI 组件库', en: 'SwiftUI Component Library' },
        stack: 'Swift · SwiftUI · Combine · SPM',
        period: '2023 – 2024',
        desc: {
          zh: '沉淀 45+ SwiftUI 组件与设计 token，覆盖 5 条业务线，重复 UI 开发减少 30%。',
          en: 'Built 45+ SwiftUI components and design tokens across five product lines, reducing duplicate UI work by 30%.',
        },
      },
      {
        name: { zh: '启动性能基线', en: 'Launch Performance Baseline' },
        stack: 'XCTest · Instruments · Fastlane',
        period: '2022',
        desc: {
          zh: '把冷启动纳入 CI 基线，版本回归自动拦截，连续 5 个版本启动耗时零回退。',
          en: 'Added cold-start baselines to CI with automatic blocking; launch time stayed flat across five releases.',
        },
      },
    ],
    skills: {
      groups: [
        { label: { zh: '语言与框架', en: 'Languages & Frameworks' }, items: ['Swift', 'SwiftUI', 'UIKit', 'Combine'] },
        { label: { zh: '架构与工程化', en: 'Architecture' }, items: ['MVVM', '组件化', 'SPM', 'Fastlane'] },
        {
          label: { zh: '质量与发布', en: 'Quality & Release' },
          items: ['启动优化', '内存优化', '单元测试', 'App Store'],
        },
      ],
    },
    languages: [
      {
        name: { zh: '英语', en: 'English' },
        level: { zh: 'CET-6 · 可参加英文评审', en: 'CET-6 · joins English reviews' },
      },
    ],
    awards: [{ year: '2023', title: { zh: '公司质量改进奖', en: 'Quality Improvement Award' } }],
  },
};

export default template;
