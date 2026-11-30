import type { TemplateResumeData } from '@muicv/shared';

const resume = {
  schemaVersion: 1,
  name: {
    zh: '沈砚舟',
    en: 'Yanzhou Shen',
  },
  title: {
    zh: '资深平台架构师 / 工程经理',
    en: 'Senior Platform Architect / Engineering Manager',
  },
  contact: {
    location: {
      zh: '北京',
      en: 'Beijing, China',
    },
    email: 'yanzhou.shen@example.com',
    phone: '+86 139-0000-3302',
    web: 'https://yanzhou.example.com',
    github: 'github.com/yanzhou-shen',
  },
  summary: {
    zh: '十年后端与平台工程经验，先后负责支付、交易、基础架构三条线。主导过从单体到微服务、从自建机房到多云容灾的两次大型演进，管理过 12 人工程团队。擅长把稳定性目标拆成可执行的 SLO、容量模型和故障演练机制。',
    en: 'Ten years in backend and platform engineering across payments, trading, and infrastructure. Led two major migrations—monolith to microservices and self-hosted data centers to multi-cloud—and managed a 12-person team. Strong at turning reliability goals into SLOs, capacity models, and failure drills.',
  },
  experience: [
    {
      org: {
        zh: '某头部支付平台',
        en: 'Leading Payments Platform',
      },
      role: {
        zh: '工程经理 · 交易基础架构',
        en: 'Engineering Manager, Trading Infrastructure',
      },
      period: '2022.04 – 至今',
      location: {
        zh: '北京',
        en: 'Beijing',
      },
      bullets: {
        zh: [
          '管理 12 人团队负责交易核心链路，年度可用性从 99.95% 提升到 99.995%，全年重大故障从 4 次降到 0 次。',
          '推动单元化改造，按用户分片把故障爆炸半径限制在 1/16；完成 3 轮真实切流演练，RTO 从 45 分钟降到 8 分钟。',
          '建立容量模型与压测基线，大促峰值 12 万 TPS 下资源成本反而下降 22%，数据库扩容次数减少 70%。',
          '搭建研发效能看板，需求交付周期从 18 天缩短到 9 天，线上回滚率下降 35%。',
        ],
        en: [
          'Led 12 engineers on the trading core; raised annual availability from 99.95% to 99.995% and reduced major incidents from four to zero.',
          'Drove cell-based isolation, limiting blast radius to 1/16 of users; ran three live traffic-shift drills and cut RTO from 45 to 8 minutes.',
          'Built capacity models and load-test baselines, cutting resource cost 22% at 120k TPS peak while reducing database scale-outs by 70%.',
          'Launched a delivery dashboard that shortened lead time from 18 to 9 days and cut rollback rate by 35%.',
        ],
      },
    },
    {
      org: {
        zh: '某跨境电商集团',
        en: 'Cross-border E-commerce Group',
      },
      role: {
        zh: '高级后端工程师 · 交易平台',
        en: 'Senior Backend Engineer, Trading Platform',
      },
      period: '2019.08 – 2022.03',
      location: {
        zh: '杭州',
        en: 'Hangzhou',
      },
      bullets: {
        zh: [
          '负责订单与库存服务微服务化，拆分 7 个领域服务，发布频率从每周 1 次提升到每日 6 次。',
          '设计最终一致性库存扣减方案，超卖率从 0.3% 降到 0.01% 以下，补偿任务成功率 99.99%。',
          '主导 MySQL 分库分表迁移，平滑迁走 40 亿行历史订单，迁移期间业务零中断。',
        ],
        en: [
          'Led microservice split of order and inventory domains into seven services, increasing release frequency from weekly to six times daily.',
          'Designed eventually-consistent inventory deduction, reducing oversell from 0.3% to below 0.01% with 99.99% compensation success.',
          'Owned MySQL sharding migration for 4 billion historical orders with zero business downtime.',
        ],
      },
    },
    {
      org: {
        zh: '某在线教育公司',
        en: 'Online Education Company',
      },
      role: {
        zh: '后端工程师',
        en: 'Backend Engineer',
      },
      period: '2017.07 – 2019.07',
      location: {
        zh: '北京',
        en: 'Beijing',
      },
      bullets: {
        zh: [
          '负责直播课报名与排课系统，支撑双十一式报名峰值 3 万 QPS，接口 P99 稳定在 120ms 以内。',
          '引入消息队列削峰与异步补偿，报名失败率从 1.2% 降到 0.05%。',
        ],
        en: [
          'Owned enrollment and scheduling for live classes, sustaining 30k QPS peaks with P99 under 120ms.',
          'Introduced queue-based peak shaving and async compensation, cutting enrollment failures from 1.2% to 0.05%.',
        ],
      },
    },
    {
      org: {
        zh: '某社交创业公司',
        en: 'Social Startup',
      },
      role: {
        zh: '后端工程师（全栈）',
        en: 'Backend Engineer (Full Stack)',
      },
      period: '2016.03 – 2017.06',
      location: {
        zh: '深圳',
        en: 'Shenzhen',
      },
      bullets: {
        zh: [
          '从 0 到 1 搭建用户与内容服务，3 个月上线首个版本，支撑 50 万注册用户。',
          '用 Redis + 定时任务实现 feed 流，信息流加载耗时从 800ms 降到 180ms。',
        ],
        en: [
          'Built user and content services from scratch, shipping v1 in three months and supporting 500k registered users.',
          'Implemented feed generation with Redis and scheduled jobs, cutting feed load time from 800ms to 180ms.',
        ],
      },
    },
    {
      org: {
        zh: '某外包服务商',
        en: 'Outsourcing Vendor',
      },
      role: {
        zh: 'Java 开发工程师',
        en: 'Java Developer',
      },
      period: '2015.07 – 2016.02',
      location: {
        zh: '南京',
        en: 'Nanjing',
      },
      bullets: {
        zh: ['交付 4 个企业门户项目，负责权限、报表与工作流模块，客户验收一次通过率 100%。'],
        en: [
          'Delivered four enterprise portal projects covering permissions, reporting, and workflow with 100% first-pass acceptance.',
        ],
      },
    },
    {
      org: {
        zh: '某软件公司',
        en: 'Software Company',
      },
      role: {
        zh: '初级开发工程师',
        en: 'Junior Developer',
      },
      period: '2014.07 – 2015.06',
      location: {
        zh: '苏州',
        en: 'Suzhou',
      },
      bullets: {
        zh: ['参与 ERP 模块开发与维护，独立完成 30+ 个需求，线上缺陷密度低于团队均值 40%。'],
        en: [
          'Contributed to ERP modules, independently delivering 30+ features with defect density 40% below team average.',
        ],
      },
    },
  ],
  education: [
    {
      school: {
        zh: '东南大学',
        en: 'Southeast University',
      },
      degree: {
        zh: '软件工程 本科',
        en: 'B.Eng. in Software Engineering',
      },
      period: '2010.09 – 2014.06',
      detail: {
        zh: 'GPA 3.5/4.0；校 ACM 队成员。',
        en: 'GPA 3.5/4.0; member of the ACM team.',
      },
    },
  ],
  projects: [
    {
      name: {
        zh: '交易单元化与容灾演练平台',
        en: 'Cell Isolation & Disaster Drill Platform',
      },
      stack: 'Kubernetes · Envoy · Prometheus · Go',
      period: '2023 – 2024',
      desc: {
        zh: '设计按用户分片的单元化架构与流量调度平台，支持一键切流与回切；累计完成 12 次演练，故障恢复时间从小时级降到分钟级。',
        en: 'Designed user-sharded cell architecture and traffic orchestration with one-click failover; ran 12 drills and cut recovery from hours to minutes.',
      },
    },
    {
      name: {
        zh: '统一容量与成本看板',
        en: 'Unified Capacity & Cost Dashboard',
      },
      stack: 'Prometheus · ClickHouse · Grafana',
      period: '2023',
      desc: {
        zh: '把 QPS、延迟、资源水位与成本打通到一张看板，支撑大促容量决策，年度云成本节省 18%。',
        en: 'Unified QPS, latency, utilization, and cost into one dashboard for peak planning, saving 18% annual cloud spend.',
      },
    },
    {
      name: {
        zh: '微服务发布流水线',
        en: 'Microservice Release Pipeline',
      },
      stack: 'Argo CD · GitHub Actions · Helm',
      period: '2021',
      desc: {
        zh: '把 40+ 服务的发布收敛到 GitOps 流水线，支持灰度、回滚与自动卡点，发布事故率下降 60%。',
        en: 'Consolidated releases for 40+ services into a GitOps pipeline with canary, rollback, and gates, reducing release incidents by 60%.',
      },
    },
    {
      name: {
        zh: '订单分库分表迁移工具',
        en: 'Order Sharding Migration Toolkit',
      },
      stack: 'Java · MySQL · Canal',
      period: '2020',
      desc: {
        zh: '实现双写、校验、断点续传与秒级回滚，完成 40 亿行订单平滑迁移。',
        en: 'Built dual-write, verification, resumable sync, and fast rollback for a zero-downtime migration of 4 billion orders.',
      },
    },
    {
      name: {
        zh: '研发效能数据平台',
        en: 'Engineering Productivity Analytics',
      },
      stack: 'Python · ClickHouse · Superset',
      period: '2019',
      desc: {
        zh: '采集需求、提交、构建与发布数据，定位交付瓶颈，需求周期缩短 30%。',
        en: 'Collected requirement, commit, build, and release data to expose bottlenecks, shortening lead time by 30%.',
      },
    },
  ],
  skills: {
    groups: [
      {
        label: {
          zh: '架构',
          en: 'Architecture',
        },
        items: ['微服务', '单元化', '高可用', '容量规划', 'SLO'],
      },
      {
        label: {
          zh: '语言与框架',
          en: 'Languages & Frameworks',
        },
        items: ['Java', 'Go', 'Spring Cloud', 'gRPC'],
      },
      {
        label: {
          zh: '数据与基础设施',
          en: 'Data & Infra',
        },
        items: ['MySQL', 'Redis', 'Kafka', 'Kubernetes', 'Terraform'],
      },
      {
        label: {
          zh: '管理与协作',
          en: 'Leadership',
        },
        items: ['团队管理', '技术规划', '跨团队协作', '故障复盘'],
      },
    ],
  },
  languages: [
    {
      name: {
        zh: '英语',
        en: 'English',
      },
      level: {
        zh: '流利 · 可主持英文会议',
        en: 'Fluent · leads English meetings',
      },
    },
  ],
  awards: [
    {
      year: '2023',
      title: {
        zh: '公司年度技术领军人物',
        en: 'Annual Technical Leader Award',
      },
    },
    {
      year: '2021',
      title: {
        zh: '集团技术创新一等奖',
        en: 'Group Innovation Award, First Prize',
      },
    },
  ],
} satisfies TemplateResumeData;

export default resume;
