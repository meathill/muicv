import type { TemplateResumeData } from '@muicv/shared';

const resume = {
  schemaVersion: 1,
  name: {
    zh: '林一',
    en: 'Yi Lin',
  },
  title: {
    zh: '前端开发工程师',
    en: 'Frontend Engineer',
  },
  contact: {
    location: {
      zh: '成都',
      en: 'Chengdu, China',
    },
    email: 'yi.lin@example.com',
  },
  summary: {
    zh: '3 年前端开发经验，专注 React 与可视化。',
    en: 'Frontend engineer with three years of experience in React and data visualization.',
  },
  experience: [],
  education: [
    {
      school: {
        zh: '电子科技大学',
        en: 'University of Electronic Science and Technology of China',
      },
      degree: {
        zh: '软件工程 本科',
        en: 'B.Eng. in Software Engineering',
      },
      period: '2018.09 – 2022.06',
    },
  ],
  projects: [],
  skills: {},
} satisfies TemplateResumeData;

export default resume;
