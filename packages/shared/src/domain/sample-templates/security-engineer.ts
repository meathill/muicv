import type { SampleResumeTemplate } from './types.ts';

const template: SampleResumeTemplate = {
  slug: 'security-engineer',
  category: 'security',
  templateId: 't12-executive',
  accent: '#b91c1c',
  name: {
    zh: '网络安全工程师简历模板（渗透 / 合规方向）',
    en: 'Cybersecurity Engineer Resume Template (Offensive / Compliance)',
  },
  role: { zh: '资深安全工程师', en: 'Senior Security Engineer' },
  summary: {
    zh: '面向渗透测试、安全运营与合规岗位。以漏洞治理、等保 2.0、应急响应与安全基线为核心，示例含漏洞闭环率、应急响应时长与合规通过结果。',
    en: 'For penetration testing, security operations, and compliance roles. Centers on vulnerability management, China MLPS 2.0, incident response, and hardening, with quantified closure and response outcomes.',
  },
  highlights: {
    zh: [
      '结果可验证：高危漏洞平均修复周期从 21 天降到 6 天，年度等保测评一次通过',
      '攻防结合：覆盖渗透测试、代码审计、SIEM 告警运营与应急响应全链路',
      '关键词完整：OWASP Top 10、等保 2.0、CISP、CISSP、Burp Suite、SIEM 与安全基线',
    ],
    en: [
      'Verifiable outcomes: average critical-vulnerability fix time from 21 to 6 days, with first-pass MLPS assessment',
      'Full spectrum: penetration testing, code audit, SIEM operations, and incident response',
      'ATS coverage: OWASP Top 10, MLPS 2.0, CISP, CISSP, Burp Suite, SIEM, and hardening baselines',
    ],
  },
  atsKeywords: [
    '渗透测试',
    '漏洞挖掘',
    'OWASP Top 10',
    '等保 2.0',
    'SIEM',
    '应急响应',
    '代码审计',
    'CISP',
    'CISSP',
    'Burp Suite',
    '安全基线',
    '风险评估',
  ],
  seoTitle: {
    zh: '网络安全工程师简历模板与范文（渗透/合规方向）- MuiCV',
    en: 'Cybersecurity Engineer Resume Template & Example - MuiCV',
  },
  seoDescription: {
    zh: '免费使用网络安全工程师简历模板。包含渗透测试、等保 2.0、SIEM、应急响应与漏洞治理量化案例，中英双语预览、一键导出 A4 PDF。',
    en: 'Free cybersecurity engineer resume template with penetration testing, MLPS, SIEM, incident response, and vulnerability metrics. Bilingual preview and PDF export.',
  },
  data: {
    schemaVersion: 1,
    name: { zh: '魏峥', en: 'Zheng Wei' },
    title: { zh: '资深安全工程师 · 渗透与安全合规', en: 'Senior Security Engineer · Offensive & Compliance' },
    contact: {
      location: { zh: '北京 · 海淀区', en: 'Beijing, China' },
      email: 'zheng.wei@example.com',
      phone: '+86 139-0000-9908',
      github: 'github.com/zheng-sec',
      links: [{ label: '安全博客', url: 'https://sec.zheng.example.com' }],
    },
    summary: {
      zh: '7 年网络安全经验，覆盖渗透测试、安全运营与合规建设。主导过两家互联网公司的漏洞治理与等保 2.0 落地，高危漏洞平均修复周期从 21 天降到 6 天，年度等保测评一次通过。持有 CISP 与 CISSP 证书，擅长把攻防发现转化为可执行的工程基线。',
      en: 'Seven years in cybersecurity across penetration testing, security operations, and compliance. Led vulnerability management and MLPS 2.0 programs at two internet companies, cutting average critical-fix time from 21 to 6 days with first-pass annual assessments. CISP and CISSP certified; strong at turning offensive findings into engineering baselines.',
    },
    experience: [
      {
        org: { zh: '某金融科技公司', en: 'Fintech Company' },
        role: { zh: '资深安全工程师', en: 'Senior Security Engineer' },
        period: '2021.06 – 至今',
        location: { zh: '北京', en: 'Beijing' },
        bullets: {
          zh: [
            '负责核心交易系统的渗透测试与代码审计，年度发现并闭环 180+ 个漏洞，高危漏洞平均修复周期从 21 天降到 6 天。',
            '主导等保 2.0 三级建设与测评，补齐 42 项安全基线，年度测评一次通过，0 项高危遗留。',
            '建设 SIEM 告警规则与应急响应流程，P1 安全事件平均响应时间从 45 分钟降到 12 分钟。',
            '制定研发安全规范与培训，覆盖 300+ 研发人员，重复漏洞占比下降 38%。',
          ],
          en: [
            'Owned penetration testing and code audit for core trading systems, finding and closing 180+ vulnerabilities per year and cutting critical-fix time from 21 to 6 days.',
            'Led MLPS 2.0 Level-3 implementation and assessment, closing 42 baseline gaps and passing the annual review first time with zero critical findings.',
            'Built SIEM detection rules and incident response playbooks, reducing average P1 response from 45 to 12 minutes.',
            'Authored secure-development standards and training for 300+ engineers, reducing duplicate vulnerabilities by 38%.',
          ],
        },
      },
      {
        org: { zh: '某互联网平台', en: 'Internet Platform' },
        role: { zh: '安全工程师', en: 'Security Engineer' },
        period: '2017.07 – 2021.05',
        location: { zh: '杭州', en: 'Hangzhou' },
        bullets: {
          zh: [
            '负责 Web/API 渗透测试与漏洞复测，累计提交 400+ 份测试报告，漏洞复现率保持 100%。',
            '搭建漏洞管理平台，打通扫描、工单与复测流程，漏洞平均闭环时间从 30 天缩短到 11 天。',
            '参与红蓝对抗演练，负责蓝队告警运营，演练中检出率提升 35%。',
          ],
          en: [
            'Delivered web/API penetration tests and retests, producing 400+ reports with 100% reproducibility.',
            'Built a vulnerability management platform connecting scanning, ticketing, and retesting, cutting average closure from 30 to 11 days.',
            'Participated in red/blue exercises, owning blue-team alert operations and improving detection rate by 35%.',
          ],
        },
      },
    ],
    education: [
      {
        school: { zh: '北京邮电大学', en: 'Beijing University of Posts and Telecommunications' },
        degree: { zh: '信息安全 本科', en: 'B.Eng. in Information Security' },
        period: '2013.09 – 2017.06',
        detail: { zh: 'GPA 3.5/4.0；校 CTF 战队成员。', en: 'GPA 3.5/4.0; member of the university CTF team.' },
      },
    ],
    projects: [
      {
        name: { zh: '漏洞治理与安全基线平台', en: 'Vulnerability & Hardening Platform' },
        stack: 'Python · Semgrep · DefectDojo · Grafana',
        period: '2022 – 2024',
        desc: {
          zh: '统一 SAST/DAST/人工测试结果，自动生成修复工单与 SLA 看板，高危漏洞超期率从 24% 降到 3%。',
          en: 'Unified SAST, DAST, and manual findings with automated tickets and SLA dashboards, reducing overdue critical issues from 24% to 3%.',
        },
      },
      {
        name: { zh: '等保 2.0 落地项目', en: 'MLPS 2.0 Compliance Program' },
        stack: '风险评估 · 安全基线 · SIEM',
        period: '2021 – 2022',
        desc: {
          zh: '完成 3 个核心系统的定级、整改与测评，补齐 42 项控制项，测评一次通过。',
          en: 'Completed classification, remediation, and assessment for three core systems, closing 42 controls and passing first time.',
        },
      },
    ],
    skills: {
      groups: [
        { label: { zh: '安全技术', en: 'Security' }, items: ['渗透测试', '代码审计', '漏洞挖掘', 'OWASP Top 10'] },
        { label: { zh: '合规与运营', en: 'Compliance & Ops' }, items: ['等保 2.0', '风险评估', 'SIEM', '应急响应'] },
        { label: { zh: '工具与认证', en: 'Tools & Certs' }, items: ['Burp Suite', 'Nmap', 'Semgrep', 'CISP / CISSP'] },
      ],
    },
    languages: [
      {
        name: { zh: '英语', en: 'English' },
        level: { zh: 'CET-6 · 可读安全公告', en: 'CET-6 · reads security advisories' },
      },
    ],
    awards: [
      { year: '2023', title: { zh: 'CISSP 认证', en: 'CISSP Certification' } },
      { year: '2021', title: { zh: 'CISP 认证', en: 'CISP Certification' } },
      { year: '2022', title: { zh: '公司年度安全贡献奖', en: 'Annual Security Contribution Award' } },
    ],
  },
};

export default template;
