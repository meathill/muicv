import type { SampleResumeTemplate } from './types.ts';

const template: SampleResumeTemplate = {
  slug: 'devops-sre',
  category: 'devops',
  templateId: 't6-academic',
  accent: '#059669',
  name: { zh: 'DevOps / SRE 运维工程师简历模板', en: 'DevOps & SRE Engineer Resume Template' },
  role: { zh: 'DevOps & SRE 云原生工程师', en: 'DevOps & Site Reliability Engineer' },
  summary: {
    zh: '适合云原生运维、SRE 稳定性专家与平台工程架构师。突出 Kubernetes 集群运维、Terraform 基础设施代码化、CI/CD 与 99.99% 可用性保障。',
    en: 'Engineered for SREs, Cloud-Native Architects, and DevOps Leads. Highlights Kubernetes, Terraform (IaC), GitOps, and 99.99% SLO governance.',
  },
  highlights: {
    zh: [
      '稳定性与可用性指标：主导混合云多活架构演进，系统年度可用性达到 99.995%，故障平均恢复时间（MTTR）降低 75%',
      '自动化与降本增效：通过 K8s HPA/KEDA 弹性扩缩容与 Spot 实例调度，云资源账单节省 34%',
      'ATS 关键词优化：深度适配 Kubernetes、Terraform、Docker、Prometheus、Grafana、GitOps、CI/CD',
    ],
    en: [
      'Reliability & SLA track record: Architected multi-region Kubernetes cluster reaching 99.995% uptime and cutting MTTR by 75%',
      'Cloud cost reduction: Implemented KEDA autoscaling and spot instances, lowering AWS cloud infrastructure costs by 34%',
      'ATS alignment: Kubernetes, Terraform, Docker, Prometheus, Grafana, GitOps, CI/CD pipelines',
    ],
  },
  atsKeywords: [
    'DevOps / SRE',
    'Kubernetes (K8s)',
    'Terraform / OpenTofu (IaC)',
    'Docker 容器化',
    'CI/CD (GitHub Actions / ArgoCD)',
    'Prometheus & Grafana 监控告警',
    'AWS / Cloudflare / GCP',
    'Linux 内核与网络调优',
    'SLO / SLA 稳定性保障',
    'Shell / Python / Go 自动化运维',
  ],
  seoTitle: {
    zh: 'DevOps与SRE运维工程师简历模板与范文（双语/PDF）- MuiCV',
    en: 'DevOps & SRE Engineer Resume Template & Example - MuiCV',
  },
  seoDescription: {
    zh: '免费 DevOps 与 SRE 工程师简历模板与范文。涵盖 Kubernetes、Terraform、自动化 CI/CD 与云成本优化项目实战，支持在线预览与 A4 PDF 导出。',
    en: 'Free DevOps and Site Reliability Engineer (SRE) resume template. Showcases Kubernetes, Terraform, CI/CD, and cost optimization achievements.',
  },
  data: {
    schemaVersion: 1,
    name: { zh: '陆天宇', en: 'Lucas Lu' },
    title: { zh: 'DevOps & SRE 云原生工程师', en: 'DevOps & Site Reliability Engineer' },
    tagline: {
      zh: '专注于基础设施即代码 (IaC)、Kubernetes 生产集群治理与 99.99% 系统高可用性',
      en: 'Specializing in Infrastructure as Code (IaC), Kubernetes operations, and 99.99% system reliability',
    },
    contact: {
      location: { zh: '北京 · 海淀区', en: 'Beijing, China' },
      email: 'lucas.lu.sre@example.com',
      phone: '+86 139-4455-6677',
      github: 'github.com/lucaslu-ops',
    },
    summary: {
      zh: '6 年云原生运维与站点可靠性工程（SRE）经验。深度主导过数百节点大规模 Kubernetes 集群的跨可用区建设与稳定性保障。精通 Terraform、Docker、ArgoCD、Prometheus/Grafana 监控体系及 Linux 网络性能调优。擅长通过自动化与平台工程消除运维琐事（Toil），提升交付效能。',
      en: 'DevOps & SRE Engineer with 6+ years managing multi-region Kubernetes clusters. Deep expertise in Terraform, GitOps (ArgoCD), Prometheus observability, and Linux kernel networking. Proven track record reducing operational toil and maintaining 99.99%+ SLA.',
    },
    experience: [
      {
        org: { zh: '极光云联基础设施科技', en: 'Aurora Cloud Infrastructure' },
        role: { zh: '资深 SRE 架构师 / 平台工程主管', en: 'Senior SRE Architect' },
        period: '2022.06 - 至今',
        location: { zh: '北京', en: 'Beijing' },
        bullets: {
          zh: [
            '主导跨地域多活 Kubernetes 集群（300+ 物理节点、2,000+ Pods）架构演进，全站可用性提升至 99.995%，故障 MTTR 从 45 分钟降至 8 分钟',
            '推行 100% 基础设施即代码（Terraform + GitOps ArgoCD），实现云资源创建与配置变更的可审计与版本化，变更故障率下降 80%',
            '构建基于 Prometheus + Grafana + VictoriaMetrics 的多维立体可观测体系，统一告警策略，有效压制 70% 无效报警风暴',
            '通过引入 KEDA 弹性扩缩容与 Spot 竞价实例调度，在业务峰值平稳度过的同时将年度云基础设施成本削减 34%',
          ],
          en: [
            'Architected multi-region Kubernetes clusters (300+ nodes, 2k+ pods), elevating platform uptime to 99.995% and lowering MTTR from 45m to 8m',
            'Enforced 100% Infrastructure as Code via Terraform & ArgoCD GitOps, reducing misconfiguration incidents by 80%',
            'Built centralized observability pipeline with Prometheus & VictoriaMetrics, cutting alert noise by 70%',
            'Optimized cloud spend by 34% through KEDA-driven event autoscaling and spot instance scheduling',
          ],
        },
      },
      {
        org: { zh: '星云数智互联科技', en: 'Nebula Internet Tech' },
        role: { zh: 'DevOps 运维工程师', en: 'DevOps Engineer' },
        period: '2019.07 - 2022.05',
        location: { zh: '北京', en: 'Beijing' },
        bullets: {
          zh: [
            '负责全公司 CI/CD 流水线（GitLab CI + Docker）标准化建设，支持 60+ 微服务的自动化构建与镜像发布，构建耗时平均缩短 55%',
            '主导生产环境容器镜像瘦身与漏洞扫描（Trivy），将镜像平均体积由 850MB 压缩至 120MB，CVE 漏洞归零',
          ],
          en: [
            'Standardized CI/CD pipelines across 60+ microservices using GitLab CI & Docker, speeding up build workflows by 55%',
            'Implemented container vulnerability scanning with Trivy and Alpine multi-stage builds, reducing average image size from 850MB to 120MB',
          ],
        },
      },
    ],
    education: [
      {
        school: { zh: '北京工业大学', en: 'Beijing University of Technology' },
        degree: { zh: '计算机网络工程 · 学士', en: 'B.S. in Computer Network Engineering' },
        period: '2015.09 - 2019.06',
      },
    ],
    projects: [
      {
        name: { zh: 'AutoKubeOps · K8s 自动化诊断与巡检机器人', en: 'AutoKubeOps · Kubernetes Diagnostic Robot' },
        stack: 'Go, Kubernetes Client-go, Helm, Prometheus API',
        period: '2023.07 - 2024.01',
        desc: {
          zh: '自动检测 K8s 集群 OOMKilled、CrashLoopBackOff 与证书过期的巡检 Agent。可联动飞书/Slack 自动排障。',
          en: 'Automated Kubernetes cluster health checker detecting OOMKilled, pod crashloops, and certificate expiration.',
        },
      },
    ],
    skills: {
      code: ['Go', 'Python', 'Shell / Bash', 'YAML / HCL', 'SQL'],
      design: [
        'Kubernetes (K8s)',
        'Terraform',
        'Docker',
        'ArgoCD / GitOps',
        'Prometheus / Grafana',
        'AWS / Cloudflare',
      ],
      research: {
        zh: ['SRE 稳定性保障', '基础设施即代码 (IaC)', 'CI/CD 流水线工程', '容器网络与存储', '云成本优化'],
        en: [
          'SRE & Reliability',
          'Infrastructure as Code',
          'CI/CD Pipeline Engineering',
          'Container Networking',
          'Cloud Cost Optimization',
        ],
      },
    },
  },
};

export default template;
