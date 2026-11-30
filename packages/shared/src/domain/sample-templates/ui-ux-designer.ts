import type { SampleResumeTemplate } from './types.ts';

const template: SampleResumeTemplate = {
  slug: 'ui-ux-designer',
  category: 'design',
  templateId: 't3-sidebar',
  accent: '#db2777',
  name: { zh: 'UI/UX 体验设计师简历模板', en: 'Senior UI/UX Designer Resume Template' },
  role: { zh: '资深 UI/UX 体验设计师', en: 'Senior UI/UX & Product Designer' },
  summary: {
    zh: '适合 UI/UX 设计师、体验架构师与产品设计师。突出 Design System 搭建规范、用户体验旅程调研与高保真交互原型设计。',
    en: 'Tailored for Product Designers and UI/UX Architects. Highlights Design Systems, Design Tokens, UX research, and high-conversion prototyping.',
  },
  highlights: {
    zh: [
      '设计体系与提效量化：从零构建覆盖 80+ 组件的 Figma Design System，设计交付效率提升 50%',
      '体验改善可衡量：主导核心结算流体验重构，用户任务完成度提升 38%，报错率降低 42%',
      'ATS 关键词优化：涵盖 UI/UX Design、Figma、Design Tokens、Wireframing、WCAG 2.1 无障碍',
    ],
    en: [
      'Design System scalability: Built enterprise design system with 80+ components, speeding up delivery by 50%',
      'Measurable UX gains: Overhauled checkout interaction flow, raising task completion by 38% and cutting errors by 42%',
      'ATS match: Figma, Design Tokens, User Journey Mapping, Wireframing, WCAG 2.1 A11y',
    ],
  },
  atsKeywords: [
    'UI/UX Design',
    'Figma & FigJam',
    'Design System 设计规范',
    'Design Tokens',
    '用户调研与可用性测试 (Usability Testing)',
    '交互原型制作 (Prototyping)',
    '无障碍设计 (A11y / WCAG 2.1)',
    '移动端与响应式设计 (Responsive Design)',
    '设计交付与走查',
    '用户流程与信息架构 (IA)',
    'A/B 测试与数据驱动设计',
  ],
  seoTitle: {
    zh: 'UI/UX体验设计师简历模板与范文（双语可导出PDF）- MuiCV',
    en: 'Senior UI/UX Designer Resume Template & Example - MuiCV',
  },
  seoDescription: {
    zh: '免费 UI/UX 与产品设计师简历模板，展示 Design System、用户体验调研、高保真原型与转化提升实战案例。支持在线预览与 A4 PDF 导出。',
    en: 'Free Senior UI/UX & Product Designer resume template. Showcases Design Systems, UX research, prototyping, and accessibility. Export A4 PDF.',
  },
  data: {
    schemaVersion: 1,
    name: { zh: '赵思琪', en: 'Stella Zhao' },
    title: { zh: '资深 UI/UX 体验设计师', en: 'Senior UI/UX & Product Designer' },
    tagline: {
      zh: '构建规范化企业级设计系统，打造兼具美感与高转化率的数字化产品体验',
      en: 'Crafting scalable design systems and high-conversion digital experiences',
    },
    contact: {
      location: { zh: '上海 · 静安区', en: 'Shanghai, China' },
      email: 'stella.zhao.design@example.com',
      phone: '+86 138-1199-2233',
      web: 'https://stellazhao.design',
    },
    summary: {
      zh: '6 年数字化产品体验与 UI/UX 设计经验。主导过多个百万级用户量 Web SaaS 及移动端 App 的设计系统搭建与体验升级。精通 Figma、Design Tokens 规范、可用性测试与无障碍（WCAG 2.1）标准。擅长将复杂的业务逻辑转化为优雅、简洁且高效的用户界面。',
      en: 'Senior UI/UX Designer with 6+ years designing intuitive SaaS and mobile products. Expert in Figma, Design Tokens, usability testing, and accessibility (WCAG 2.1). Proven ability to translate complex business workflows into seamless, elegant user experiences.',
    },
    experience: [
      {
        org: { zh: '灵动极光交互体验工作室', en: 'Aurora UX Studio' },
        role: { zh: '首席产品设计师 / 设计规范负责人', en: 'Lead Product Designer' },
        period: '2022.03 - 至今',
        location: { zh: '上海', en: 'Shanghai' },
        bullets: {
          zh: [
            '主导企业级 Design System 2.0 体系搭建，梳理并封装 90+ 基础与业务组件变体，统一 5 条产品线视觉风格，研发还原度由 70% 提升至 95%',
            '主导电商结账结算流程全面体验重塑，通过眼动仪与可用性走查优化关键交互步骤，结账转化率提升 18.5%，用户误点击率下降 40%',
            '推动全站 WCAG 2.1 AA 级无障碍适配，重构色彩对比度与键盘焦点态规范，获得海外客户高度评价',
            '定期组织 Design Sprint 与用户访谈，输出高质量交互原型与动画演示，缩短产品概念验证周期 40%',
          ],
          en: [
            'Architected enterprise Design System 2.0 with 90+ flexible components, aligning 5 product lines and improving design implementation fidelity from 70% to 95%',
            'Redesigned checkout funnel via eye-tracking and usability testing, increasing conversion rate by 18.5% and reducing user error clicks by 40%',
            'Led WCAG 2.1 AA accessibility overhaul across all web properties, establishing high-contrast color palettes and focus states',
            'Facilitated weekly Design Sprints and user interviews, accelerating prototype validation timelines by 40%',
          ],
        },
      },
      {
        org: { zh: '光合交互科技', en: 'Photosynthesis Interactive' },
        role: { zh: 'UI/UX 设计师', en: 'UI/UX Designer' },
        period: '2019.07 - 2022.02',
        location: { zh: '上海', en: 'Shanghai' },
        bullets: {
          zh: [
            '负责移动端金融理财 App（iOS & Android）的核心界面设计，主导重构资产总览与图表可视化看板，用户满意度（CSAT）从 74 分提升至 91 分',
            '与前端工程师紧密协作，建立基于 JSON 的 Design Token 自动同步机制，实现设计修改一键同步至代码库',
          ],
          en: [
            'Designed mobile banking app UI/UX for iOS & Android, improving user CSAT score from 74 to 91',
            'Collaborated with frontend engineers to establish JSON-based Design Token automated pipelines for seamless theme updates',
          ],
        },
      },
    ],
    education: [
      {
        school: { zh: '江南大学', en: 'Jiangnan University' },
        degree: { zh: '工业设计 / 视觉传达 · 学士', en: 'B.A. in Industrial & Interaction Design' },
        period: '2015.09 - 2019.06',
      },
    ],
    projects: [
      {
        name: { zh: 'Aurora UI · 开源现代暗黑设计规范', en: 'Aurora UI · Modern Dark-Mode Design System' },
        stack: 'Figma, Design Tokens, Auto-Layout, A11y',
        period: '2023.04 - 2023.11',
        desc: {
          zh: '专注于暗黑模式与暖色系微质感的开源 Figma 设计组件库。Figma 社区获得 12,000+ Duplicates 与五星好评。',
          en: 'Open-source dark-mode design system on Figma Community with over 12k duplicates and 5-star ratings.',
        },
      },
    ],
    skills: {
      code: ['HTML5 / CSS3', 'Figma Plugin API', 'SVG / Canvas (Basic)'],
      design: ['Figma', 'Protopie', 'Illustrator', 'Design Systems', 'Design Tokens'],
      research: {
        zh: ['可用性测试 (Usability Testing)', '用户旅程分析', '无障碍设计 (WCAG 2.1)', '信息架构', '微交互动效'],
        en: [
          'Usability Testing',
          'User Journey Mapping',
          'A11y (WCAG 2.1)',
          'Information Architecture',
          'Micro-interactions',
        ],
      },
    },
  },
};

export default template;
