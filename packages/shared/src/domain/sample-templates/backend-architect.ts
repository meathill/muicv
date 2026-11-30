import type { SampleResumeTemplate } from './types.ts';

const template: SampleResumeTemplate = {
  slug: 'backend-architect',
  category: 'dev',
  templateId: 't1-classic',
  accent: '#0f766e',
  name: { zh: 'Go/Java 后端架构师简历模板', en: 'Backend Architect / Senior Go Engineer Resume Template' },
  role: { zh: '后端架构师 / 资深 Go 工程师', en: 'Backend Architect / Senior Go Engineer' },
  summary: {
    zh: '适用于分布式高并发后端、云原生微服务架构师。突出百万级 QPS 吞吐调优、海量数据分库分表与 99.999% 高可用架构设计。',
    en: 'Engineered for Distributed Systems Engineers and Cloud-Native Backend Architects. Focuses on million-QPS tuning, database sharding, and 99.999% SLA availability.',
  },
  highlights: {
    zh: [
      '高并发量化实操：承载 120,000+ QPS 峰值流量，核心接口 P99 延迟稳定在 15ms 内',
      '架构深度覆盖：涵盖 gRPC 微服务治理、Kafka 消息削峰、Redis 集群多级缓存与分布式事务',
      'ATS 关键词优化：深度契合 Go、Kubernetes、MySQL 分库分表、Docker、Prometheus 招聘规则',
    ],
    en: [
      'High-concurrency metric: Scaled core gateway to 120k+ peak QPS with sub-15ms P99 latency',
      'Architecture coverage: gRPC, Kafka event streaming, multi-tier Redis caching, and Saga transactions',
      'ATS match: Fully aligned with Go, Kubernetes, MySQL Sharding, Docker, and Prometheus criteria',
    ],
  },
  atsKeywords: [
    'Go / Golang',
    'Java / Spring Cloud',
    'Kubernetes (K8s)',
    'gRPC / Protobuf',
    'Kafka / RabbitMQ',
    'Redis 哨兵与集群',
    'MySQL 分库分表',
    '分布式事务 (Saga / Seata)',
    '高并发架构',
    'Prometheus & Grafana',
    'Docker',
    '微服务治理',
  ],
  seoTitle: {
    zh: '后端架构师/Go语言工程师简历模板与范文（双语/PDF导出）- MuiCV',
    en: 'Backend Architect / Senior Go Engineer Resume Template & Example - MuiCV',
  },
  seoDescription: {
    zh: '免费使用后端架构师与资深 Go 语言工程师简历模板。展示高并发、分布式系统、微服务与数据库调优真实项目经验，支持在线编辑与 A4 PDF 导出。',
    en: 'Free Backend Architect and Senior Go Engineer resume template. Highlights high-throughput distributed systems, microservices, and database tuning. Export A4 PDF.',
  },
  data: {
    schemaVersion: 1,
    name: { zh: '张博文', en: 'Bowen Zhang' },
    title: { zh: '后端架构师 / 资深 Go 工程师', en: 'Backend Architect / Senior Go Engineer' },
    tagline: {
      zh: '高并发分布式系统、云原生微服务治理与海量数据架构专家',
      en: 'Expert in high-throughput distributed systems, cloud-native microservices & database architecture',
    },
    contact: {
      location: { zh: '北京 · 海淀区', en: 'Beijing, China' },
      email: 'bowen.zhang.arch@example.com',
      phone: '+86 139-1122-3344',
      github: 'github.com/bowenzhang-backend',
    },
    summary: {
      zh: '8 年后端分布式系统设计与研发经验，长期深耕高并发交易系统、海量数据存储与微服务治理。精通 Go 与 Java 语言底层机理，深刻理解 Linux 内核网络 I/O、内存调度与分布式共识算法（Raft）。主导过多次核心系统架构演进，支撑千万级 DAU 峰值流量稳定平稳运行。',
      en: 'Backend Architect with 8+ years designing robust distributed systems and high-throughput transactional backends. Expert in Go, Java, Linux I/O internals, and distributed consensus (Raft). Successfully led cloud-native migrations supporting 10M+ DAU.',
    },
    experience: [
      {
        org: { zh: '万维流转金融科技集团', en: 'FinStream Global Tech' },
        role: { zh: '核心交易系统首席后端架构师', en: 'Principal Backend Architect' },
        period: '2022.01 - 至今',
        location: { zh: '北京', en: 'Beijing' },
        bullets: {
          zh: [
            '主导新一代实时结算中台架构设计，采用 Go + gRPC + Kafka，支撑核心交易 QPS 峰值 120,000+，P99 延迟由 85ms 降至 14ms',
            '针对海量账户流水设计 MySQL 分库分表（32 库 1024 表）与 ElasticSearch 异构索引同步方案，查询吞吐量提升 400%',
            '构建基于 Redis Cluster + 本地内存（BigCache）的多级防击穿缓存体系，缓存命中率达 99.4%，后端数据库负载降低 70%',
            '制定分布式事务 Saga 编排规范并落地自动化对账补偿引擎，日均处理 8000 万笔交易，实现资金零差错与 99.999% 系统可用性',
          ],
          en: [
            'Architected next-gen real-time settlement gateway with Go, gRPC, and Kafka, scaling peak throughput to 120k+ QPS with 14ms P99 latency',
            'Designed database sharding (32 DBs, 1024 tables) and ES near-real-time index pipeline for financial ledgers, boosting query throughput by 4x',
            'Implemented multi-tier caching with Redis Cluster & in-memory BigCache, reaching 99.4% cache hit rate and reducing DB load by 70%',
            'Devised Saga distributed transaction orchestrator with automated reconciliation, processing 80M daily transactions at 99.999% SLA',
          ],
        },
      },
      {
        org: { zh: '极客云帆网络科技有限公司', en: 'GeekSails Cloud' },
        role: { zh: '高级后端开发工程师', en: 'Senior Backend Engineer' },
        period: '2018.06 - 2021.12',
        location: { zh: '北京', en: 'Beijing' },
        bullets: {
          zh: [
            '主导微服务化改造（拆分单体应用为 18 个独立 Go 微服务），引入 Kubernetes 编排与 Istio 服务网格，部署频率从每周 1 次提升至每日 15+ 次',
            '设计基于 Raft 协议的分布式配置管理与动态限流熔断中心，成功抵御历年双十一大促 5 倍瞬时流量洪峰',
            '主导内存泄漏与 GC 停顿调优，通过 pprof 分析定位底层切片复用缺陷，Go 进程内存占用直降 38%',
          ],
          en: [
            'Migrated legacy monolithic service into 18 Go microservices on Kubernetes & Istio, increasing deployment velocity from 1/week to 15+/day',
            'Developed Raft-based distributed configuration & rate-limiting hub, flawlessly withstanding 5x holiday traffic spikes',
            'Conducted deep pprof memory & GC profiling to eliminate allocation bottlenecks, slashing process memory footprint by 38%',
          ],
        },
      },
    ],
    education: [
      {
        school: { zh: '北京邮电大学', en: 'Beijing University of Posts and Telecommunications' },
        degree: { zh: '软件工程 · 工学硕士', en: 'M.S. in Software Engineering' },
        period: '2016.09 - 2018.06',
      },
      {
        school: { zh: '西安电子科技大学', en: 'Xidian University' },
        degree: { zh: '网络工程 · 工学学士', en: 'B.S. in Network Engineering' },
        period: '2012.09 - 2016.06',
      },
    ],
    projects: [
      {
        name: { zh: 'G-Mesh · 轻量级高性能 RPC 通信框架', en: 'G-Mesh · Ultra-low Latency RPC Framework' },
        stack: 'Go, Epoll / Netpoll, Protobuf, Zero-Copy',
        period: '2023.03 - 2023.12',
        desc: {
          zh: '自主实现的基于 Linux Epoll 与零拷贝（Zero-Copy）技术的 Go 网络库。单机支持 100 万并发长连接，吞吐量比标准 net/http 提升 2.8 倍。',
          en: 'High-performance Go networking framework powered by Linux Epoll & Zero-Copy. Handles 1M concurrent connections per node, 2.8x faster than net/http.',
        },
      },
    ],
    skills: {
      code: ['Go (Golang)', 'Java', 'SQL', 'C / C++', 'Shell / Bash', 'Python'],
      design: ['System Architecture', 'Database Sharding', 'Domain-Driven Design (DDD)', 'Microservices'],
      research: {
        zh: ['分布式系统设计', 'Kubernetes / 云原生', 'Kafka / 消息流处理', 'Redis / 高可用缓存', 'MySQL 性能调优'],
        en: [
          'Distributed Systems',
          'Kubernetes / Cloud Native',
          'Kafka Stream Processing',
          'Redis High Availability',
          'MySQL Optimization',
        ],
      },
    },
    awards: [{ year: '2023', title: { zh: '集团年度最佳技术架构领航奖', en: 'Annual Technology Excellence Award' } }],
  },
};

export default template;
