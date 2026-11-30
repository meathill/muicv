import type { SampleResumeTemplate } from './types.ts';

const template: SampleResumeTemplate = {
  slug: 'data-scientist',
  category: 'data',
  templateId: 't5-timeline',
  accent: '#2563eb',
  name: { zh: '数据科学家 / 机器学习工程师简历模板', en: 'Data Scientist / Machine Learning Resume Template' },
  role: { zh: '数据科学家 / 机器学习工程师', en: 'Data Scientist / Machine Learning Engineer' },
  summary: {
    zh: '适合数据分析师、数据科学家与机器学习工程师。突出特征工程、预测建模、A/B 实验设计与商业智能（BI）决策支撑。',
    en: 'Designed for Data Scientists, ML Engineers, and BI Analysts. Highlights predictive modeling, statistical testing, and ROI impact.',
  },
  highlights: {
    zh: [
      '算法驱动业务增收：构建精准用户流失预测与推荐模型，挽回流失用户提升留存率 22%，贡献额外营收超 300 万元',
      '实验严谨可信：主导建立因果推断（Causal Inference）与严谨 A/B 测试评估框架，杜绝虚假显著性',
      '高匹配 ATS 词库：Python、SQL、Pandas、Scikit-learn、A/B Testing、XGBoost、Tableau、特征工程',
    ],
    en: [
      'Revenue impact: Built churn prediction & recommendation models, boosting user retention by 22% and generating $500k+ in recovered revenue',
      'Rigorous experimentation: Established causal inference and A/B test methodologies to prevent sample ratio mismatch',
      'ATS keyword richness: Python, SQL, Pandas, Scikit-learn, A/B Testing, XGBoost, Tableau, Feature Engineering',
    ],
  },
  atsKeywords: [
    'Data Science',
    'Machine Learning (ML)',
    'Python (Pandas / NumPy / Scikit-learn)',
    'Advanced SQL',
    'A/B Testing & 因果推断',
    '特征工程 (Feature Engineering)',
    'XGBoost / LightGBM',
    'Tableau / PowerBI 数据看板',
    '用户画像与流失预测模型',
    '时间序列预测 (Time Series)',
  ],
  seoTitle: {
    zh: '数据科学家与机器学习工程师简历模板（双语/PDF）- MuiCV',
    en: 'Data Scientist & Machine Learning Resume Template & Example - MuiCV',
  },
  seoDescription: {
    zh: '免费数据科学家与机器学习工程师简历模板。包含特征工程、预测建模、A/B 实验设计与数据决策成果，支持在线预览中英文并导出 A4 PDF。',
    en: 'Free Data Scientist and ML Engineer resume template. Features feature engineering, predictive models, and A/B testing achievements.',
  },
  data: {
    schemaVersion: 1,
    name: { zh: '宋清雅', en: 'Claire Song' },
    title: { zh: '数据科学家 / 机器学习工程师', en: 'Data Scientist / Machine Learning Engineer' },
    tagline: {
      zh: '运用统计建模、机器学习与严谨 A/B 实验洞察复杂数据，驱动业务科学决策与增长',
      en: 'Leveraging statistical modeling, ML, and rigorous experimentation to drive growth and product decisions',
    },
    contact: {
      location: { zh: '深圳 · 福田区', en: 'Shenzhen, China' },
      email: 'claire.song.data@example.com',
      phone: '+86 137-5566-7788',
      github: 'github.com/clairesong-data',
    },
    summary: {
      zh: '5 年数据科学与机器学习算法落地经验。精通 Python、SQL、统计学推断与主流机器学习算法（XGBoost、LightGBM、随机森林）。深度参与过用户画像构建、智能推荐系统、客户流失预警及大规模 A/B 测试实验体系设计，善于将数据模型转化为实际业务增长成果。',
      en: 'Data Scientist with 5+ years of experience applying statistical modeling and machine learning to solve critical business problems. Expert in Python, SQL, predictive modeling (XGBoost/LightGBM), user lifetime value prediction, and causal inference.',
    },
    experience: [
      {
        org: { zh: '数维洞见智能科技', en: 'DataInsight AI Global' },
        role: { zh: '高级数据科学家 / 算法组长', en: 'Senior Data Scientist · Team Lead' },
        period: '2022.04 - 至今',
        location: { zh: '深圳', en: 'Shenzhen' },
        bullets: {
          zh: [
            '构建高精度客户流失预警与召回推荐模型（LightGBM + 特征交叉），AUC 达 0.892，使高危客户挽回率提升 22%，年化挽回收入逾 320 万元',
            '设计并落地全自动 A/B 实验分析平台，覆盖样本量估算、方差缩减（CUPED）与 SRM 检测，实验分析周期从 5 天缩短至 2 小时',
            '搭建基于 RFM 与行为图谱的用户分层画像体系，支持精准定向营销，营销点击率（CTR）提升 35%，ROI 达到 1:4.8',
          ],
          en: [
            'Engineered customer churn prediction model (LightGBM + feature engineering) with 0.892 AUC, lifting retention by 22% and recovering $500k+ annually',
            'Built automated A/B experimentation platform with CUPED variance reduction, reducing experiment turnaround from 5 days to 2 hours',
            'Established dynamic RFM user segmentation framework for marketing campaigns, increasing CTR by 35% with 4.8x ROI',
          ],
        },
      },
      {
        org: { zh: '腾云数智信息咨询', en: 'Tengyun Data Solutions' },
        role: { zh: '数据分析工程师', en: 'Data Analyst' },
        period: '2020.07 - 2022.03',
        location: { zh: '广州', en: 'Guangzhou' },
        bullets: {
          zh: [
            '负责核心业务指标监控体系搭建，开发 20+ 款 Tableau / PowerBI 自动化数据看板，日均服务 200+ 业务决策人',
            '通过归因分析（Attribution Modeling）定位获客渠道 ROI 异常，优化广告投放预算分配，获客成本（CAC）降低 19%',
          ],
          en: [
            'Created 20+ automated Tableau/PowerBI executive dashboards serving 200+ daily decision makers',
            'Conducted multi-touch attribution analysis to reallocate marketing budgets, reducing customer acquisition cost (CAC) by 19%',
          ],
        },
      },
    ],
    education: [
      {
        school: { zh: '中山大学', en: 'Sun Yat-sen University' },
        degree: { zh: '应用统计学 · 理学硕士', en: 'M.S. in Applied Statistics' },
        period: '2018.09 - 2020.06',
      },
      {
        school: { zh: '华南农业大学', en: 'South China Agricultural University' },
        degree: { zh: '数学与应用数学 · 学士', en: 'B.S. in Mathematics' },
        period: '2014.09 - 2018.06',
      },
    ],
    projects: [
      {
        name: {
          zh: 'CausalLab · 自动化因果推断与 A/B 检验库',
          en: 'CausalLab · Causal Inference & A/B Testing Toolkit',
        },
        stack: 'Python, Statsmodels, Scipy, Pandas',
        period: '2023.05 - 2023.12',
        desc: {
          zh: '集成了倾向得分匹配（PSM）、双重差分法（DID）与 CUPED 方差缩减算法的开源 Python 数据分析工具包。',
          en: 'Open-source Python package implementing PSM, DID, and CUPED variance reduction for empirical data analysis.',
        },
      },
    ],
    skills: {
      code: ['Python', 'SQL (PostgreSQL / Hive / ClickHouse)', 'R', 'Shell'],
      design: ['Pandas / NumPy', 'Scikit-learn', 'LightGBM / XGBoost', 'Tableau / PowerBI', 'Airflow'],
      research: {
        zh: ['统计学推断', 'A/B 测试实验设计', '特征工程', '用户画像建模', '因果推断 (Causal Inference)'],
        en: [
          'Statistical Inference',
          'A/B Testing Design',
          'Feature Engineering',
          'User Segmentation',
          'Causal Inference',
        ],
      },
    },
  },
};

export default template;
