export interface ExperienceLink {
  label: string;
  href: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  period: string;
  role: string;
  organization: string;
  summary: string;
  links: ExperienceLink[];
}

export interface JourneyMilestone {
  id: string;
  index: string;
  period: string;
  kicker: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  detail: string;
}

export const PROFILE = {
  name: 'Naitik Nigotiya',
  monogram: 'NN — 26',
  roles: ['Frontend Developer', 'Visual Designer', 'Freelance Developer'],
  tagline:
    'Building scalable web applications, crafting high-fidelity digital experiences, and leading student design initiatives.',
  availability: 'Available for Freelance & Internships',
  responseTime: 'Under 24 Hours',
  university: 'Bennett University',
  degree: 'B.Tech in Computer Science Engineering',
  location: 'Greater Noida, Uttar Pradesh, India',
  coordinates: '28.4506° N · 77.5842° E',
  cgpa: '8.02 / 10.0',
  heroImage: '/images/hero-profile.jpg',
  aboutImage: '/images/about-profile.png',
  bannerImage: '/images/hero-banner.png',
  resumeUrl: 'https://drive.google.com/file/d/1vFGixTy2Yl3pu2CBPaigUK_iwNi2IIZs/view?usp=sharing',
  formspreeEndpoint: 'https://formspree.io/f/xyklrqlo',
  email: 'nigotiyanaitik@gmail.com',
  whatsappUrl: 'https://wa.me/919109430575',
  linkedinUrl: 'https://www.linkedin.com/in/naitik-nigotiya',
  githubUrl: 'https://github.com/NaitikNigotiya',
  instagramUrl: 'https://www.instagram.com/naitik_nigotiya',
  mapsUrl: 'https://maps.google.com/?q=Bennett+University,+Greater+Noida,+Uttar+Pradesh,+India',
  bio: [
    'A Computer Science Engineering student at Bennett University focused on building meaningful, dependable digital software.',
    'Working at the intersection of frontend engineering, visual design systems, and practical product execution — turning specifications into responsive interfaces and offline-first web applications.',
  ],
  availableFor: [
    'Portfolio Websites',
    'Business Websites',
    'Full Stack Web Applications',
    'UI/UX Design',
    'n8n Workflow Automation',
    'Esports & Gaming Projects',
  ],
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'csi-bu',
    index: '01',
    period: 'Sep 2026 — Present',
    role: 'Co-Head of Design Department',
    organization: 'Computer Society of India (CSI) — Bennett University',
    summary:
      'Co-leading creative direction, branding, event collateral, and visual media assets for technical workshops, hackathons, and student initiatives.',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/company/computer-society-of-india/' },
      {
        label: '@csi.bu',
        href: 'https://www.instagram.com/csi.bu?utm_source=ig_web_button_share_sheet&cplk=ZDNlZDc0MzIxNw==',
      },
    ],
  },
  {
    id: 'alan-turing-club',
    index: '02',
    period: 'Sep 2026 — Present',
    role: 'Head of Design Department',
    organization: 'Alan Turing Club — Bennett University',
    summary:
      'Leading the Design Department across creative projects, guiding team contributors, and shipping UI/UX, branding, and event visual systems.',
    links: [
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/company/alan-turing-club-bennett-university/posts/?feedView=all',
      },
      { label: '@alanturingclub_bu', href: 'https://www.instagram.com/alanturingclub_bu' },
    ],
  },
  {
    id: 'freelance-web',
    index: '03',
    period: '2026 — Present',
    role: 'Freelance Web Developer & Designer',
    organization: 'Self-Employed',
    summary:
      'Building and pitching tailored demo websites for local businesses — clinics, resorts, and restaurants — backed by a three-tier pricing structure and direct onboarding.',
    links: [],
  },
  {
    id: 'in-amigos-foundation',
    index: '04',
    period: 'Jun 2026 — Jul 2026 · 2 wks',
    role: 'Content Writing Intern',
    organization: 'InAmigos Foundation (IAF)',
    summary:
      'Completed a remote content writing internship alongside ongoing freelance web development deliveries.',
    links: [
      {
        label: 'Offer Letter',
        href: 'https://drive.google.com/file/d/19QeJYi_n1AI4PobOK_aLY0zfBeOETdlv/view?usp=drive_link',
      },
      {
        label: 'Completion Certificate',
        href: 'https://drive.google.com/file/d/1xs8Xdx9Au1FPK6xkLhSS3483g94YFnk7/view?usp=drive_link',
      },
    ],
  },
  {
    id: 'arc-esports',
    index: '05',
    period: 'Feb 2026 — Jun 2026 · 5 mos',
    role: 'Social Media Executive',
    organization: 'ARC Esports',
    summary:
      'Produced social media design campaigns, managed the Instagram channel, and executed content strategy across a 5-month tenure.',
    links: [
      { label: '@arcesportsapp', href: 'https://www.instagram.com/arcesportsapp' },
      {
        label: 'Offer Letter',
        href: 'https://drive.google.com/file/d/1EobvaGGtAySKayeZcwpWBt_oWX10T7PD/view?usp=drive_link',
      },
      {
        label: 'Experience Letter',
        href: 'https://drive.google.com/file/d/14cMsKpEqBModUihNilqSNl4D1hE-C1WD/view?usp=drive_link',
      },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Project Discussion',
    detail: 'Align on audience, business goals, key deliverables, and success metrics.',
  },
  {
    step: '02',
    title: 'Requirement Analysis',
    detail: 'Define information architecture, data schema, responsive grid constraints, and scope.',
  },
  {
    step: '03',
    title: 'Development',
    detail:
      'Engineer modular frontend, backend integrations, offline support, and typography polish.',
  },
  {
    step: '04',
    title: 'Launch & Support',
    detail: 'Verify performance across desktop and mobile, deploy cleanly, and hand over docs.',
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'present',
    index: '01',
    period: 'Present — Moving Forward',
    kicker: 'CONTINUOUS GROWTH',
    title: 'Building the Future',
    description:
      'Continuously engineering full-stack web apps, refining visual systems, and leading university design teams.',
  },
  {
    id: 'june-2026',
    index: '02',
    period: 'June 2026',
    kicker: 'CAREER MOVE',
    title: 'New Chapter — Freelance + InAmigos Foundation',
    description:
      'Concluded the 5-month tenure at ARC Esports, pivoted into freelance web development, and completed a remote Content Writing Internship with InAmigos Foundation.',
  },
  {
    id: 'may-2026',
    index: '03',
    period: 'May 2026',
    kicker: 'ACADEMIC MILESTONE',
    title: 'First Year Completed · CGPA 8.02 / 10.0',
    description:
      'Completed the first year of B.Tech Computer Science Engineering at Bennett University with a 8.02 / 10.0 CGPA.',
  },
  {
    id: 'early-2026',
    index: '04',
    period: '2026 — Growth & Opportunities',
    kicker: 'EXPANDING HORIZONS',
    title: 'ARC Esports & Hackaccino',
    description:
      'Joined ARC Esports as Social Media Executive and engineered SkySentry AI during Hackaccino Hackathon.',
  },
  {
    id: '2025-start',
    index: '05',
    period: '2025 — The Beginning',
    kicker: 'FOUNDATION',
    title: 'Started B.Tech CSE · Bennett University',
    description:
      'Entered Computer Science Engineering, competed in Smart India Hackathon (SIH), and led the Edugigs freelancing team project.',
  },
];
