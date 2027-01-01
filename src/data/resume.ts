import type { ResumeData } from '@/types';

/** Mock resume content. Swap `pdfUrl` and details for the real ones. */
export const resume: ResumeData = {
  summary:
    'Full-stack engineer with 8+ years building with React and React Native. Writes clean, maintainable code with a strong eye for detail and organization. Brings a design sensibility to the work, from UI polish to broader UX decisions. Comfortable owning features end to end. Uses Claude and Cursor to build faster AI-assisted workflows without cutting corners on code quality.',
  experience: [
    {
      company: 'American Autonomy',
      role: 'Software Engineer',
      period: 'January 2025 — December 2026',
      location: 'Remote',
      highlights: [
        'Collaborated with stakeholders to define product requirements, design user workflows, and deliver complex features using React and TypeScript.',
        'Led end-to-end development of regulatory reporting features, reducing manual workflows by enhancing chemical API integrations, automating data population, and implementing state-specific compliance logic.',
        'Designed and built a dashboard prototype during a team hackathon that was adopted for production, then owned its full-stack development through launch.',
        'Developed Kotlin services, REST APIs, and PostgreSQL data models to support complex operational workflows.',
        'Streamlined feature planning by building an AI-powered tool that converts product requirements into structured Jira epics and user stories, reducing manual effort.',
      ],
    },
    {
      company: 'WebPT',
      role: 'Software Engineer',
      period: 'August 2022 — December 2024',
      location: 'Remote',
      highlights: [
        'Developed full-stack clinical documentation features for SOAP Notes 2.0 using React, TypeScript, Node.js, Express, and REST APIs.',
        'Increased unit and integration test coverage from 45% to 75% by expanding Jest test suites.',
        'Placed third in a company-wide hackathon by building a real-time collaborative editing prototype using WebSockets.',
      ],
    },
    {
      company: 'PetSmart',
      role: 'Software Engineer',
      period: 'December 2018 — July 2022',
      location: 'Phoenix, Arizona',
      highlights: [
        "Built and launched PetSmart's iOS and Android e-commerce app as part of a three-person React Native team.",
        'Drove development of a reusable component library and design system using Storybook and shared theming.',
        'Mentored an engineer through a formal mentorship program.',
        "Received the team's MVP Award in recognition of versatility and technical contributions across multiple web and mobile platforms.",
      ],
    },
    {
      company: 'STYR Labs',
      role: 'Jr. Full Stack Developer',
      period: 'April 2018 — November 2018',
      location: 'Phoenix, Arizona',
      highlights: [
        'Led UX/UI design and React Native development of a pregnancy and nutrition tracking app, taking the product from concept to launch within a five-person startup.',
      ],
    },
  ],
  skills: [
    {
      label: 'Languages',
      skills: ['TypeScript', 'JavaScript', 'Kotlin', 'SQL'],
    },
    {
      label: 'Frontend Development',
      skills: ['React', 'Next.js', 'React Native', 'Redux Toolkit', 'TanStack Query', 'Mapbox'],
    },
    {
      label: 'Backend & APIs',
      skills: ['Node.js', 'Express', 'Spring Boot', 'REST APIs', 'GraphQL', 'PostgreSQL', 'Kafka'],
    },
    {
      label: 'AI & Developer Tools',
      skills: [
        'Claude Code',
        'Cursor',
        'AI Skills',
        'Agentic Workflows',
        'Git',
        'CI/CD',
        'AWS',
        'Datadog',
      ],
    },
    {
      label: 'Testing & Quality',
      skills: [
        'Jest',
        'Vitest',
        'React Testing Library',
        'Playwright',
        'Unit & Integration Testing',
      ],
    },
    {
      label: 'Design Systems & UI',
      skills: [
        'Design Systems',
        'Component Libraries',
        'Storybook',
        'Tailwind CSS',
        'Sass',
        'Figma',
      ],
    },
  ],
  education: [
    {
      school: 'Arizona State University',
      credential: "Bachelor's in Biology",
      period: '2009 — 2013',
    },
    {
      school: 'Dev Mountain',
      credential: 'Full Stack Developer',
      period: '2017 — 2018',
    },
  ],
  volunteer: [
    {
      organization: 'High Desert Volleyball Association',
      role: 'Social Media, Web and Marketing Committee Chair',
    },
  ],
  pdfUrl: '/resume.pdf',
};
