import type { SampleResumeTemplate } from './types.ts';

const template: SampleResumeTemplate = {
  slug: 'ai-engineer',
  category: 'ai',
  templateId: 't4-tech',
  accent: '#7c3aed',
  name: { zh: '大模型与 AI 算法工程师简历模板', en: 'LLM & AI Application Engineer Resume Template' },
  role: { zh: '大模型与 AI 算法工程师', en: 'LLM & AI Application Engineer' },
  summary: {
    zh: '专为 RAG、Agent 智能体框架、模型微调与大模型应用落地工程师打造。突出高召回率知识库、提示词工程与端到端 Agentic Pipeline 成果。',
    en: 'Crafted for LLM Application Engineers, RAG Specialists, and AI Agent Architects. Highlights retrieval precision, prompt engineering, and agent workflows.',
  },
  highlights: {
    zh: [
      'RAG 与 Agent 深度实战：构建多路召回 + 重排（Rerank）流水线，企业知识库检索准确率达 94.8%',
      '模型工程化与微调：基于 LoRA / QLoRA 针对垂直领域模型进行微调，推理吞吐量提升 3.2 倍',
      '前沿 ATS 关键词匹配：精准命中 LLM、LangChain、LlamaIndex、PyTorch、Vector DB、vLLM',
    ],
    en: [
      'RAG & Agent expertise: Built multi-stage retrieval + reranking pipeline, lifting enterprise QA accuracy to 94.8%',
      'Model engineering: Fine-tuned domain models with LoRA/QLoRA and deployed high-throughput vLLM clusters',
      'ATS keyword alignment: Tuned for LLM, RAG, LangChain, LlamaIndex, PyTorch, Vector DB, and Agentic Workflows',
    ],
  },
  atsKeywords: [
    'Large Language Models (LLM)',
    'RAG (Retrieval-Augmented Generation)',
    'Agentic Workflows & Multi-Agent',
    'LangChain / LlamaIndex',
    'Vector Database (Milvus / Pinecone / Qdrant)',
    'PyTorch',
    'Prompt Engineering',
    'vLLM / Ollama 模型部署',
    'LoRA / QLoRA 模型微调',
    'Python',
    'Function Calling & Tool Use',
    'Embedding 模型优化',
  ],
  seoTitle: {
    zh: '大模型与AI算法工程师简历模板（双语/支持PDF导出）- MuiCV',
    en: 'LLM & AI Application Engineer Resume Template & Example - MuiCV',
  },
  seoDescription: {
    zh: '专为大模型应用研发、RAG 知识库与 AI Agent 工程师设计的简历模板与优秀范文。展示 LLM 微调、向量数据库实战经验，支持在线预览与 A4 PDF 导出。',
    en: 'Resume template for LLM and AI Application Engineers. Demonstrates RAG architectures, multi-agent pipelines, and model deployment achievements.',
  },
  data: {
    schemaVersion: 1,
    name: { zh: '高宇恒', en: 'David Gao' },
    title: { zh: '大模型与 AI 算法工程师', en: 'LLM & AI Application Engineer' },
    tagline: {
      zh: '深耕 RAG 检索增强架构、Multi-Agent 智能体协作与垂直领域模型轻量化微调',
      en: 'Specializing in enterprise RAG systems, multi-agent frameworks, and lightweight LLM fine-tuning',
    },
    contact: {
      location: { zh: '北京 · 朝阳区', en: 'Beijing, China' },
      email: 'david.gao.ai@example.com',
      phone: '+86 136-8899-0011',
      github: 'github.com/davidgao-ai',
    },
    summary: {
      zh: '4 年人工智能与 NLP/LLM 工程化经验。深入理解 Transformer 架构原理、主流开源大模型（Llama、Qwen、DeepSeek）生态与提示词工程（Prompt Engineering）。主导构建过企业级 RAG 混合检索问答引擎与自动化 Multi-Agent 智能体平台，兼具算法理论深度与工业级工程落地能力。',
      en: 'AI Application Engineer with 4+ years of experience in NLP and LLMs. Deep understanding of Transformer architectures, open-source model ecosystems (Qwen, Llama, DeepSeek), and RAG pipelines. Proven track record building enterprise AI agents and fine-tuned domain models.',
    },
    experience: [
      {
        org: { zh: '智元未来人工智能研究院', en: 'Cognitive Future AI Lab' },
        role: { zh: '资深大模型算法研发工程师', en: 'Senior LLM Research & Dev Engineer' },
        period: '2023.03 - 至今',
        location: { zh: '北京', en: 'Beijing' },
        bullets: {
          zh: [
            '主导企业级智能知识库 RAG 架构升级，结合 Hybrid Search（BM25 + Dense Embedding）与 BGE-Reranker 重排模型，问答准确率从 78.5% 跃升至 94.8%，幻觉率降低 62%',
            '构建基于 LangGraph 的 Multi-Agent 复杂代码生成与校验工作流，实现需求拆解、代码编写、单元测试生成的全自动流转，任务完成率提升 45%',
            '基于 vLLM + Triton 部署高并发模型推理集群，引入 PagedAttention 与 FP8 量化技术，单卡推理并发数提升 3.4 倍，平均首字延迟（TTFT）降低至 180ms',
            '采用 LoRA/QLoRA 对 Qwen-72B 进行金融/法律垂直领域微调，针对 20,000+ 标注样本进行指令对齐，在业务评测集上的表现超越基线模型 28%',
          ],
          en: [
            'Architected enterprise RAG system with Hybrid Search (BM25 + Dense) and BGE-Reranker, boosting QA precision from 78.5% to 94.8% and reducing hallucinations by 62%',
            'Developed multi-agent code generation workflow with LangGraph, automating task planning, coding, and unit test verification with 45% higher completion rate',
            'Deployed high-concurrency inference cluster via vLLM with PagedAttention & FP8 quantization, multiplying per-GPU throughput by 3.4x and cutting TTFT to 180ms',
            'Fine-tuned Qwen-72B for vertical domain using LoRA on 20k curated instruction pairs, outperforming base model by 28% on domain benchmarks',
          ],
        },
      },
      {
        org: { zh: '海量数智算法科技', en: 'DeepData Intelligence' },
        role: { zh: 'NLP 算法工程师', en: 'NLP Algorithm Engineer' },
        period: '2021.07 - 2023.02',
        location: { zh: '北京', en: 'Beijing' },
        bullets: {
          zh: [
            '负责日均 1,000 万+ 条文本的数据清洗、分词、实体识别（NER）与情感分析分类模型训练，服务于核心舆情监控系统',
            '基于 BERT 与 Faiss 构建海量商品智能问答召回系统，实现 1,000 万级向量毫秒级近似最近邻（ANN）检索',
          ],
          en: [
            'Trained entity extraction (NER) and sentiment classification models processing 10M+ daily documents for brand sentiment monitoring',
            'Built vector similarity retrieval system using BERT & Faiss, achieving sub-10ms nearest neighbor search over 10M vectors',
          ],
        },
      },
    ],
    education: [
      {
        school: { zh: '中国科学院大学', en: 'University of Chinese Academy of Sciences' },
        degree: { zh: '模式识别与智能系统 · 硕士', en: 'M.S. in Pattern Recognition & Intelligent Systems' },
        period: '2018.09 - 2021.06',
      },
      {
        school: { zh: '北京航空航天大学', en: 'Beihang University' },
        degree: { zh: '自动化 · 学士', en: 'B.S. in Automation' },
        period: '2014.09 - 2018.06',
      },
    ],
    projects: [
      {
        name: { zh: 'OpenAgentic · 开源多模态 Agent 执行框架', en: 'OpenAgentic · Multi-Modal Agent Engine' },
        stack: 'Python, LangChain, OpenAI API, Milvus, FastAPI',
        period: '2023.09 - 2024.04',
        desc: {
          zh: '支持自主环境感知、浏览器操作与 API 调用的开源 Agent 框架，内置记忆持久化与自我反思机制。GitHub 获 3.5k Stars。',
          en: 'Open-source autonomous agent framework with browser automation, memory persistence, and tool invocation. 3.5k GitHub stars.',
        },
      },
    ],
    skills: {
      code: ['Python', 'C++', 'SQL', 'TypeScript', 'Shell'],
      design: ['PyTorch', 'Transformers / HuggingFace', 'LangChain / LangGraph', 'vLLM', 'Milvus / Qdrant'],
      research: {
        zh: ['RAG 检索增强', '大模型微调 (LoRA)', 'Multi-Agent 协作', '提示词工程', '模型推理加速'],
        en: [
          'RAG Systems',
          'LLM Fine-tuning (LoRA)',
          'Multi-Agent Collaboration',
          'Prompt Engineering',
          'Inference Acceleration',
        ],
      },
    },
  },
};

export default template;
