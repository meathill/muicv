import type { TemplateResumeData } from '@muicv/shared';

const resume = {
  schemaVersion: 1,
  name: {
    zh: '顾清和',
    en: 'Qinghe Gu',
  },
  title: {
    zh: '计算机视觉研究员 / 博士后',
    en: 'Computer Vision Researcher / Postdoc',
  },
  contact: {
    location: {
      zh: '北京',
      en: 'Beijing, China',
    },
    email: 'qinghe.gu@example.edu',
    web: 'https://qinghe.example.edu',
  },
  summary: {
    zh: '研究方向为多模态视觉理解与高效推理，在 CVPR/ICCV/NeurIPS 发表 6 篇论文，一作 3 篇。主导过两个国家级科研项目，具备从论文到工程落地的完整经验。',
    en: 'Research focuses on multimodal vision understanding and efficient inference, with six CVPR/ICCV/NeurIPS papers (three first-author). Led two national research projects from theory to deployment.',
  },
  experience: [
    {
      org: {
        zh: '某高校人工智能研究院',
        en: 'University AI Research Institute',
      },
      role: {
        zh: '博士后研究员',
        en: 'Postdoctoral Researcher',
      },
      period: '2023.07 – 至今',
      location: {
        zh: '北京',
        en: 'Beijing',
      },
      bullets: {
        zh: [
          '主持多模态检索课题，提出跨模态对齐方法，在 3 个公开基准上超过 SOTA 4.2 个百分点。',
          '与产业团队合作把模型部署到边缘设备，推理延迟降低 57%，已覆盖 20 万台设备。',
        ],
        en: [
          'Led multimodal retrieval research, proposing a cross-modal alignment method that beat SOTA by 4.2 points on three benchmarks.',
          'Collaborated with industry to deploy models on edge devices, cutting inference latency 57% across 200k units.',
        ],
      },
    },
    {
      org: {
        zh: '某国家重点实验室',
        en: 'National Key Laboratory',
      },
      role: {
        zh: '研究助理',
        en: 'Research Assistant',
      },
      period: '2019.09 – 2023.06',
      location: {
        zh: '北京',
        en: 'Beijing',
      },
      bullets: {
        zh: [
          '参与国家自然科学基金项目，负责数据管线与实验平台，支撑 12 人团队日常实验。',
          '搭建大规模视频理解训练流水线，训练吞吐提升 2.8 倍。',
        ],
        en: [
          'Contributed to an NSFC project, owning data pipelines and the experiment platform for a 12-person team.',
          'Built a large-scale video understanding training pipeline, improving throughput 2.8x.',
        ],
      },
    },
  ],
  education: [
    {
      school: {
        zh: '中国科学院大学',
        en: 'University of Chinese Academy of Sciences',
      },
      degree: {
        zh: '计算机应用技术 博士',
        en: 'Ph.D. in Computer Applications',
      },
      period: '2017.09 – 2023.06',
      detail: {
        zh: '导师：某某教授；博士论文获院优秀博士论文提名。',
        en: "Advisor: Prof. XXX; dissertation nominated for the institute's outstanding thesis award.",
      },
    },
    {
      school: {
        zh: '哈尔滨工业大学',
        en: 'Harbin Institute of Technology',
      },
      degree: {
        zh: '计算机科学与技术 本科',
        en: 'B.Eng. in Computer Science',
      },
      period: '2013.09 – 2017.06',
    },
  ],
  projects: [
    {
      name: {
        zh: '跨模态视频检索系统',
        en: 'Cross-modal Video Retrieval System',
      },
      stack: 'PyTorch · CLIP · FAISS',
      period: '2023 – 2024',
      desc: {
        zh: '构建文本-视频统一检索系统，支持百万级视频库，召回率@10 达到 92%。',
        en: 'Built a unified text-video retrieval system over a million-video corpus with Recall@10 of 92%.',
      },
    },
  ],
  publications: [
    {
      title: {
        zh: '面向长视频的跨模态对齐与检索',
        en: 'Cross-modal Alignment and Retrieval for Long Videos',
      },
      venue: 'CVPR',
      authors: 'Q. Gu, X. Li, Y. Wang',
      year: '2024',
    },
    {
      title: {
        zh: '高效视觉推理的令牌剪枝方法',
        en: 'Token Pruning for Efficient Visual Inference',
      },
      venue: 'NeurIPS',
      authors: 'Q. Gu, Y. Wang',
      year: '2023',
    },
    {
      title: {
        zh: '多模态预训练中的对比学习再思考',
        en: 'Rethinking Contrastive Learning in Multimodal Pretraining',
      },
      venue: 'ICCV',
      authors: 'Q. Gu, X. Li, Z. Zhao',
      year: '2023',
    },
    {
      title: {
        zh: '边缘设备上的实时视频理解',
        en: 'Real-time Video Understanding on Edge Devices',
      },
      venue: 'ACM MM',
      authors: 'Q. Gu, H. Sun',
      year: '2022',
    },
  ],
  skills: {
    groups: [
      {
        label: {
          zh: '研究',
          en: 'Research',
        },
        items: ['多模态学习', '视觉检索', '模型压缩'],
      },
      {
        label: {
          zh: '工程',
          en: 'Engineering',
        },
        items: ['PyTorch', 'CUDA', '分布式训练', 'ONNX'],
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
        zh: '学术写作与报告',
        en: 'Academic writing and talks',
      },
    },
  ],
  awards: [
    {
      year: '2023',
      title: {
        zh: '院优秀博士论文提名',
        en: 'Outstanding Dissertation Nomination',
      },
    },
  ],
} satisfies TemplateResumeData;

export default resume;
