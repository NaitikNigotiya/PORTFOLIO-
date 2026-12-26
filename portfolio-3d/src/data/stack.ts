export interface StackItem {
  name: string;
  detail: string;
  iconSrc?: string;
  monogram: string;
}

export interface StackCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  items: StackItem[];
}

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend Development',
    description:
      'Building responsive and modern user interfaces with type safety and disciplined layout.',
    items: [
      {
        name: 'HTML',
        detail: 'Semantic Markup',
        iconSrc: '/images/skills/html.png',
        monogram: 'HTM',
      },
      {
        name: 'CSS',
        detail: 'Styling & Layout',
        iconSrc: '/images/skills/css.png',
        monogram: 'CSS',
      },
      {
        name: 'JavaScript',
        detail: 'Logic & Interactivity',
        iconSrc: '/images/skills/javascript.png',
        monogram: 'JS',
      },
      {
        name: 'React',
        detail: 'Hooks · Router · Real-time',
        iconSrc: '/images/skills/react.png',
        monogram: 'RCT',
      },
      {
        name: 'TypeScript',
        detail: 'Type-Safe JS',
        monogram: 'TS',
      },
      {
        name: 'Tailwind CSS',
        detail: 'Utility-First CSS',
        monogram: 'TW',
      },
    ],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend & Development',
    description:
      'Building scalable applications, spatial backends, offline PWAs, and data-driven tools.',
    items: [
      {
        name: 'Python',
        detail: 'Programming · FastAPI',
        iconSrc: '/images/skills/python.png',
        monogram: 'PY',
      },
      {
        name: 'Firebase',
        detail: 'Auth & Firestore',
        monogram: 'FB',
      },
      {
        name: 'Vite',
        detail: 'Build Tool',
        monogram: 'VT',
      },
      {
        name: 'PWA',
        detail: 'Progressive Web App',
        monogram: 'PWA',
      },
      {
        name: 'Recharts',
        detail: 'Data Visualisation',
        monogram: 'RC',
      },
    ],
  },
  {
    id: 'workflow',
    index: '03',
    title: 'Tools & Workflow',
    description: 'Version control, repository architecture, and repeatable workflow automation.',
    items: [
      {
        name: 'Git',
        detail: 'Version Control',
        iconSrc: '/images/skills/git.png',
        monogram: 'GIT',
      },
      {
        name: 'GitHub',
        detail: 'Collaboration Platform',
        monogram: 'GH',
      },
      {
        name: 'n8n',
        detail: 'Workflow Automation',
        monogram: 'N8N',
      },
    ],
  },
  {
    id: 'design',
    index: '04',
    title: 'UI / Graphic Design',
    description:
      'Designing intuitive digital interfaces, brand systems, and visual campaign collateral.',
    items: [
      {
        name: 'UI Design',
        detail: 'Figma & Prototyping',
        iconSrc: '/images/skills/figma.png',
        monogram: 'FIG',
      },
      {
        name: 'Canva',
        detail: 'Design & Content',
        iconSrc: '/images/skills/canva.png',
        monogram: 'CNV',
      },
      {
        name: 'Photoshop',
        detail: 'Graphic Editing',
        iconSrc: '/images/skills/photoshop.png',
        monogram: 'PSD',
      },
    ],
  },
];
