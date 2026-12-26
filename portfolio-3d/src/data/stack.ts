export type StackBrandIconId =
  | 'react'
  | 'typescript'
  | 'tailwindcss'
  | 'firebase'
  | 'vite'
  | 'pwa'
  | 'recharts'
  | 'github'
  | 'n8n';

export type StackItem =
  | {
      name: string;
      detail: string;
      iconId: StackBrandIconId;
      iconSrc?: never;
    }
  | {
      name: string;
      detail: string;
      iconSrc: string;
      iconId?: never;
    };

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
      },
      {
        name: 'CSS',
        detail: 'Styling & Layout',
        iconSrc: '/images/skills/css.png',
      },
      {
        name: 'JavaScript',
        detail: 'Logic & Interactivity',
        iconSrc: '/images/skills/javascript.png',
      },
      {
        name: 'React',
        detail: 'Hooks · Router · Real-time',
        iconId: 'react',
      },
      {
        name: 'TypeScript',
        detail: 'Type-Safe JS',
        iconId: 'typescript',
      },
      {
        name: 'Tailwind CSS',
        detail: 'Utility-First CSS',
        iconId: 'tailwindcss',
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
      },
      {
        name: 'Firebase',
        detail: 'Auth & Firestore',
        iconId: 'firebase',
      },
      {
        name: 'Vite',
        detail: 'Build Tool',
        iconId: 'vite',
      },
      {
        name: 'PWA',
        detail: 'Progressive Web App',
        iconId: 'pwa',
      },
      {
        name: 'Recharts',
        detail: 'Data Visualisation',
        iconId: 'recharts',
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
      },
      {
        name: 'GitHub',
        detail: 'Collaboration Platform',
        iconId: 'github',
      },
      {
        name: 'n8n',
        detail: 'Workflow Automation',
        iconId: 'n8n',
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
      },
      {
        name: 'Canva',
        detail: 'Design & Content',
        iconSrc: '/images/skills/canva.png',
      },
      {
        name: 'Photoshop',
        detail: 'Graphic Editing',
        iconSrc: '/images/skills/photoshop.png',
      },
    ],
  },
];
