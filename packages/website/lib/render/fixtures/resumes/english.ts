import type { TemplateResumeData } from '@muicv/shared';

const resume = {
  schemaVersion: 1,
  lang: 'en',
  name: 'Ling Wei',
  title: 'Product Designer & Frontend Engineer',
  contact: {
    location: 'Berlin, Germany',
    email: 'ling.wei@example.com',
    phone: '+49 151 0000 5504',
    web: 'https://lingwei.example.com',
    github: 'github.com/lingwei',
    links: [
      {
        label: 'Portfolio',
        url: 'https://folio.lingwei.example.com',
      },
    ],
  },
  summary:
    'Product designer and frontend engineer with 7 years of experience shipping B2B SaaS products. I turn ambiguous problems into shipped interfaces, working across research, design systems, and React implementation.',
  experience: [
    {
      org: 'Northwind Analytics',
      role: 'Senior Product Designer',
      period: '2022 – Present',
      location: 'Berlin',
      bullets: [
        'Led redesign of the analytics workspace used by 40k monthly users, improving task success rate from 62% to 84%.',
        'Built and maintained the design system across 6 product teams, cutting new-feature design time by 35%.',
        'Partnered with engineering to ship React components, reducing design-to-production handoff bugs by 50%.',
      ],
    },
    {
      org: 'Contoso Cloud',
      role: 'Product Designer',
      period: '2019 – 2022',
      location: 'Munich',
      bullets: [
        'Owned onboarding and billing flows, raising activation from 41% to 58% in two quarters.',
        'Ran 20+ usability studies and translated findings into a prioritized roadmap with product and sales.',
      ],
    },
    {
      org: 'Freelance',
      role: 'Designer & Frontend Developer',
      period: '2017 – 2019',
      location: 'Remote',
      bullets: [
        'Delivered 12 client websites and dashboards end-to-end, from wireframes to deployed React apps.',
        'Introduced accessibility checks that brought three client sites to WCAG 2.1 AA.',
      ],
    },
  ],
  education: [
    {
      school: 'University of the Arts Berlin',
      degree: 'M.A. in Interaction Design',
      period: '2014 – 2017',
    },
  ],
  projects: [
    {
      name: 'Design Tokens Pipeline',
      stack: 'Figma · Style Dictionary · React',
      period: '2023',
      desc: 'Automated token export from Figma to CSS and React, removing 20 hours of manual sync per month.',
    },
    {
      name: 'Accessible Chart Library',
      stack: 'TypeScript · D3 · ARIA',
      period: '2021',
      desc: 'Open-source chart components with keyboard navigation and screen-reader summaries, 1.2k GitHub stars.',
    },
  ],
  skills: {
    groups: [
      {
        label: 'Design',
        items: ['Product design', 'Design systems', 'UX research', 'Prototyping'],
      },
      {
        label: 'Engineering',
        items: ['React', 'TypeScript', 'CSS', 'Accessibility'],
      },
      {
        label: 'Tools',
        items: ['Figma', 'Storybook', 'Git'],
      },
    ],
  },
  languages: [
    {
      name: 'English',
      level: 'Fluent',
    },
    {
      name: 'German',
      level: 'Professional',
    },
    {
      name: 'Mandarin',
      level: 'Native',
    },
  ],
  awards: [
    {
      year: '2022',
      title: 'Northwind Design Impact Award',
    },
  ],
} satisfies TemplateResumeData;

export default resume;
