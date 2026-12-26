export type ProjectCategory = 'Full-Stack' | 'PWA' | 'Hackathon';

export type ProjectFilter = 'All' | ProjectCategory;

export interface ProjectLink {
  label: string;
  href: string;
  variant: 'primary' | 'secondary';
}

export interface ProjectItem {
  id: string;
  index: string;
  slug: string;
  title: string;
  date: string;
  displayDate: string;
  discipline: string;
  categories: ProjectCategory[];
  summary: string;
  architectureNote: string;
  highlights: string[];
  stack: string[];
  image: string;
  imageWidth: number;
  imageHeight: number;
  links: ProjectLink[];
}

export const PROJECT_FILTERS: ProjectFilter[] = ['All', 'Full-Stack', 'PWA', 'Hackathon'];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cinetrack',
    index: '01',
    slug: 'cinetrack',
    title: 'CineTrack',
    date: '2026-07',
    displayDate: 'JULY 2026',
    discipline: 'Featured / PWA',
    categories: ['PWA', 'Full-Stack'],
    summary:
      'A private, offline-first Progressive Web App for tracking movies and TV shows with external catalog search and personal library management.',
    architectureNote:
      'Client-side React 19 and TypeScript application structured around offline-first local caching, TMDb API metadata resolution, Firebase state sync, and installable PWA service-worker packaging on Vercel.',
    highlights: [
      'Offline-first installable PWA workflow for personal film and series logs',
      'TMDb API integration with Firebase synchronization and open starter template',
      'Bundled with an accompanying architectural project report',
    ],
    stack: ['React 19', 'TypeScript', 'Firebase', 'Vite', 'TMDb API', 'PWA', 'Vercel'],
    image: '/images/projects/cinetrack.png',
    imageWidth: 1774,
    imageHeight: 887,
    links: [
      { label: 'Live Demo', href: 'https://awsome-orpin.vercel.app/', variant: 'primary' },
      {
        label: 'GitHub',
        href: 'https://github.com/NaitikNigotiya/Cinetrack-V2.git',
        variant: 'secondary',
      },
      {
        label: 'Template',
        href: 'https://github.com/NaitikNigotiya/CineTrack-Template',
        variant: 'secondary',
      },
      {
        label: 'Report',
        href: 'https://drive.google.com/file/d/1zTofmPFIt2OlDutbjlEJk4SY5DGMduqw/view',
        variant: 'secondary',
      },
    ],
  },
  {
    id: 'landsync',
    index: '02',
    slug: 'landsync',
    title: 'LandSync (NLAMS)',
    date: '2026-10',
    displayDate: 'OCT 2026',
    discipline: 'Hackathon · SIH 2026',
    categories: ['Hackathon', 'Full-Stack'],
    summary:
      "An enterprise-grade GovTech platform for digitizing India's land acquisition workflows under the RFCTLARR Act, built for Smart India Hackathon 2026 (PS 26016).",
    architectureNote:
      'Python FastAPI service layer coupled with PostgreSQL and PostGIS spatial queries via SQLAlchemy, powering an 11-stage statutory lifecycle engine, hybrid RBAC + ABAC authorization, immutable audit trails, and a Leaflet GIS cadastral parcel inspector.',
    highlights: [
      'Interactive cadastral GIS map built on Leaflet GIS and PostGIS spatial indexing',
      '11-stage statutory lifecycle state machine modeled on the RFCTLARR Act',
      'Hybrid RBAC + ABAC access policies with legally immutable audit trails',
    ],
    stack: ['FastAPI', 'PostgreSQL', 'PostGIS', 'Leaflet GIS', 'Python', 'SQLAlchemy'],
    image: '/images/projects/landsync.png',
    imageWidth: 1376,
    imageHeight: 768,
    links: [
      { label: 'Live App', href: 'https://land-sync-live.vercel.app/', variant: 'primary' },
      {
        label: 'GitHub',
        href: 'https://github.com/pranjalranjan27/LandSync',
        variant: 'secondary',
      },
      {
        label: 'View PPT',
        href: 'https://drive.google.com/file/d/1tVburzFh5YBlrJ9BN7zqLkLb409TrGYw/view?usp=drive_link',
        variant: 'secondary',
      },
    ],
  },
  {
    id: 'sprint-tracker',
    index: '03',
    slug: 'sprint-100-day-tracker',
    title: 'Sprint-100-Day Tracker',
    date: '2026-07',
    displayDate: 'JULY 2026',
    discipline: 'PWA',
    categories: ['PWA', 'Full-Stack'],
    summary:
      'A modern offline-first Progressive Web App that helps students plan, track, and complete structured learning sprints with analytics, health tracking, and contextual study resources.',
    architectureNote:
      'React 19 and TypeScript modular workspace powered by Zustand client stores synced against Firebase cloud storage and styled with Tailwind CSS for fast offline/online state reconciliation.',
    highlights: [
      'Structured 100-day learning sprint planner paired with health and consistency logs',
      'Zustand store layer with Firebase cloud synchronization',
      'Contextual study resource indexing and progress analytics',
    ],
    stack: ['React 19', 'TypeScript', 'Firebase', 'Zustand', 'Tailwind CSS', 'Vite'],
    image: '/images/projects/sprint-tracker.png',
    imageWidth: 1672,
    imageHeight: 941,
    links: [
      { label: 'Live App', href: 'https://sprint-tracker-silk.vercel.app/', variant: 'primary' },
      {
        label: 'GitHub',
        href: 'https://github.com/NaitikNigotiya/sprint-tracker.git',
        variant: 'secondary',
      },
      {
        label: 'Report',
        href: 'https://drive.google.com/file/d/1nnziIJWBrdiTLo2QlNoEQ_UeazWn_V4Q/view?usp=drive_link',
        variant: 'secondary',
      },
    ],
  },
  {
    id: 'crop-recommendation-system',
    index: '04',
    slug: 'crop-recommendation-system',
    title: 'Crop Recommendation System',
    date: '2026-11',
    displayDate: 'NOV 2026',
    discipline: 'ML · Full-Stack · Research',
    categories: ['Full-Stack'],
    summary:
      'Statistical machine-learning decision-support system predicting optimal crops across 22 classes from soil NPK and climate parameters, pairing custom web/Streamlit UIs with a Bagging vs. Random Forest paper.',
    architectureNote:
      'Reproducible Python scikit-learn pipeline trained on 2,200 validated agronomical rows (N, P, K, temperature, humidity, pH, rainfall) using ANOVA/Kruskal-Wallis Holm-corrected EDA and stratified 5-fold CV, served via both a custom Python HTTP server + vanilla JS frontend and a Streamlit interface alongside a reproducible LaTeX study.',
    highlights: [
      'Selected Random Forest reached 99.32% test accuracy (0.9932 macro-F1, 1.0 macro-AUC, 3 misclassified of 440 samples)',
      'Benchmarked BaggingClassifier (99.09% accuracy, 0.9999 macro-AUC) vs. Random Forest with 22-class One-vs-Rest ROC curves',
      'Ships dual web interfaces (custom HTML/CSS/JS frontend + Streamlit app) with automated synthetic pytest verification',
    ],
    stack: [
      'Python',
      'scikit-learn',
      'Streamlit',
      'JavaScript',
      'HTML5',
      'CSS3',
      'LaTeX',
      'pytest',
    ],
    image: '/images/projects/crop-recommendation.png',
    imageWidth: 1440,
    imageHeight: 810,
    links: [
      {
        label: 'Research Paper',
        href: 'https://drive.google.com/file/d/1GrotYDB4gI49qcjvnU2zWyC-Sa_fd4o2/view?usp=drive_link',
        variant: 'primary',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/NaitikNigotiya/crop-recommendation-system',
        variant: 'secondary',
      },
    ],
  },
  {
    id: 'proxyledger',
    index: '05',
    slug: 'proxyledger',
    title: 'ProxyLedger',
    date: '2026-06',
    displayDate: 'JUNE 2026',
    discipline: 'PWA',
    categories: ['PWA', 'Full-Stack'],
    summary:
      'A personal Progressive Web App built for engineering students to log, visualize, and manage proxy attendance records across semesters.',
    architectureNote:
      'React 19 + TypeScript PWA backed by Firebase Auth/Firestore persistence and Recharts attendance threshold visualizations, deployed on Vercel with a reusable open template.',
    highlights: [
      'Course-wise attendance ledger tailored for engineering schedules',
      'Interactive attendance trend charts built with Recharts',
      'Installable offline PWA with companion open template repo',
    ],
    stack: ['React 19', 'TypeScript', 'Firebase', 'Vite', 'Recharts', 'Vercel', 'PWA'],
    image: '/images/projects/proxyledger.png',
    imageWidth: 1472,
    imageHeight: 828,
    links: [
      { label: 'Live App', href: 'https://proxy-ledger.vercel.app', variant: 'primary' },
      {
        label: 'GitHub',
        href: 'https://github.com/NaitikNigotiya/ProxyLedger',
        variant: 'secondary',
      },
      {
        label: 'Template',
        href: 'https://github.com/NaitikNigotiya/ProxyLedger-Template',
        variant: 'secondary',
      },
      {
        label: 'Report',
        href: 'https://drive.google.com/file/d/12pep9kth-TNkVBJrfpPoHl-iXE2DPO_0/view?usp=drive_link',
        variant: 'secondary',
      },
    ],
  },
  {
    id: 'raunak-verma-portfolio',
    index: '06',
    slug: 'raunak-verma-portfolio',
    title: 'Raunak Verma Portfolio',
    date: '2026-05',
    displayDate: 'MAY 2026',
    discipline: 'Client Work',
    categories: [],
    summary:
      'Commissioned client portfolio delivering a clean responsive showcase with tailored layout hierarchy and smooth frontend interactions.',
    architectureNote:
      'Semantic HTML5, modular CSS3 responsive grid architecture, and vanilla JavaScript interaction handlers deployed directly to Vercel.',
    highlights: [
      'End-to-end client delivery from visual direction through Vercel deployment',
      'Responsive multi-viewport navigation and section reveal behavior',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive', 'Vercel'],
    image: '/images/projects/client.png',
    imageWidth: 1918,
    imageHeight: 908,
    links: [
      { label: 'Live Demo', href: 'https://raunak-verma-portfolio.vercel.app', variant: 'primary' },
      {
        label: 'GitHub',
        href: 'https://github.com/NaitikNigotiya/Raunak-verma-Portfolio',
        variant: 'secondary',
      },
    ],
  },
  {
    id: 'portfolio-website',
    index: '07',
    slug: 'portfolio-website-v1',
    title: 'Portfolio Website (Archive v1)',
    date: '2026-04',
    displayDate: 'APR 2026',
    discipline: 'Personal',
    categories: [],
    summary:
      'Initial personal web portfolio combining interactive carousels, GSAP entrance choreography, certificate lightbox modal, and inquiry routing.',
    architectureNote:
      'Static HTML5/CSS3/JS architecture hosted at naitiknigotiya.xyz using GSAP motion triggers and Formspree lead capture.',
    highlights: [
      'Preserved as the root legacy reference site',
      'Includes custom carousel sorting and keyboard-accessible lightbox modals',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive', 'GSAP', 'Vercel'],
    image: '/images/projects/portfolio.png',
    imageWidth: 2400,
    imageHeight: 600,
    links: [
      { label: 'Live Site', href: 'https://www.naitiknigotiya.xyz/', variant: 'primary' },
      { label: 'GitHub', href: 'https://github.com/NaitikNigotiya', variant: 'secondary' },
    ],
  },
  {
    id: 'java-mini-game-hub',
    index: '08',
    slug: 'java-mini-game-hub',
    title: 'Java Mini Game Hub',
    date: '2026-03',
    displayDate: 'MAR 2026',
    discipline: 'Java / Desktop',
    categories: [],
    summary:
      'Desktop collection of interactive mini games built in Java focusing on object-oriented game state modeling and event-driven UI switching.',
    architectureNote:
      'Built on Java Swing using CardLayout view orchestration, encapsulated OOP game controllers, and synchronous ActionListener event loops.',
    highlights: [
      'Multi-game desktop hub navigated via Swing CardLayout panels',
      'Object-oriented separation between game mechanics and UI rendering',
    ],
    stack: ['Java', 'Java Swing', 'CardLayout', 'OOP', 'Event Handling', 'GUI'],
    image: '/images/projects/java-mini-game.png',
    imageWidth: 1402,
    imageHeight: 1122,
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/NaitikNigotiya/JAVA-MINI-GAME-HUB',
        variant: 'primary',
      },
      {
        label: 'View PPT',
        href: 'https://drive.google.com/file/d/18QQH-ehgxhgZi8WgGuHzt3Rke6zZaUHs/view?usp=drive_link',
        variant: 'secondary',
      },
    ],
  },
  {
    id: 'skysentry-ai',
    index: '09',
    slug: 'skysentry-ai',
    title: 'SkySentry AI',
    date: '2026-01',
    displayDate: 'JAN 2026',
    discipline: 'Hackathon · Hackaccino',
    categories: ['Hackathon'],
    summary:
      'Real-world AI and computer-vision prototype designed and pitched during Hackaccino Hackathon.',
    architectureNote:
      'Python computer-vision pipeline integrating OpenCV frame processing with machine-learning inference for automated aerial/visual detection.',
    highlights: [
      'Built under hackathon constraints during Hackaccino',
      'Combines OpenCV image preprocessing with Python ML classification',
    ],
    stack: ['Python', 'AI', 'Computer Vision', 'OpenCV', 'Machine Learning', 'Hackathon'],
    image: '/images/projects/skysentry.png',
    imageWidth: 2560,
    imageHeight: 1000,
    links: [
      {
        label: 'View PPT',
        href: 'https://drive.google.com/file/d/1R8joLElr_k7JUDrVnfFyfgRAZwg5L7mA/view?usp=drive_link',
        variant: 'primary',
      },
    ],
  },
  {
    id: 'time-management-research',
    index: '10',
    slug: 'time-management-research',
    title: 'Time Management Research',
    date: '2026-02',
    displayDate: 'FEB 2026',
    discipline: 'Research',
    categories: [],
    summary:
      'Structured team research presentation examining time management systems, productivity frameworks, and repeatable execution workflows.',
    architectureNote:
      'Synthesized qualitative productivity patterns and academic execution metrics into a visual research deck.',
    highlights: [
      'Collaborative team research synthesis on execution habits',
      'Structured visual deck engineered in Canva and PowerPoint',
    ],
    stack: ['Canva', 'PowerPoint', 'Research', 'Presentation'],
    image: '/images/projects/time-management.png',
    imageWidth: 2560,
    imageHeight: 1000,
    links: [
      {
        label: 'View PPT',
        href: 'https://drive.google.com/file/d/1Xe3z5H9syrXKTX9jaXt4vSujze0XjbZ9/view?usp=drive_link',
        variant: 'primary',
      },
    ],
  },
  {
    id: 'edugigs-freelancing',
    index: '11',
    slug: 'edugigs-freelancing-work',
    title: 'Edugigs Freelancing Work',
    date: '2025-12',
    displayDate: 'DEC 2025',
    discipline: 'Team Lead',
    categories: [],
    summary:
      'Team-led student freelancing initiative spanning business modeling, market research, and cross-functional project execution.',
    architectureNote:
      'Directed team coordination, scope breakdown, market validation, and stakeholder presentation deliverables.',
    highlights: [
      'Led multidisciplinary team workflow and delivery cadence',
      'Authored business model framing and market positioning deck',
    ],
    stack: [
      'Canva',
      'PowerPoint',
      'Leadership',
      'Business Model',
      'Market Research',
      'Team Management',
    ],
    image: '/images/projects/edugigs.png',
    imageWidth: 2560,
    imageHeight: 1000,
    links: [
      {
        label: 'View PPT',
        href: 'https://drive.google.com/file/d/1-3nKNJI7XHM8Z-arpgH5-IUcfJ9dBUen/view?usp=drive_link',
        variant: 'primary',
      },
    ],
  },
  {
    id: 'smart-india-hackathon',
    index: '12',
    slug: 'smart-india-hackathon',
    title: 'Smart India Hackathon (SIH)',
    date: '2025-11',
    displayDate: 'NOV 2025',
    discipline: 'Hackathon',
    categories: ['Hackathon'],
    summary:
      'National-level hackathon participation showcasing structured problem decomposition, solution pitching, and collaborative engineering.',
    architectureNote:
      'Rapid problem-statement research, solution system framing, and technical proposal presentation for national hackathon evaluation.',
    highlights: [
      'National hackathon ideation and teamwork under strict submission milestones',
      'Problem definition, feasibility research, and visual architecture deck',
    ],
    stack: ['Canva', 'PowerPoint', 'Research', 'Teamwork', 'Presentation'],
    image: '/images/projects/sih.png',
    imageWidth: 2560,
    imageHeight: 1000,
    links: [
      {
        label: 'View PPT',
        href: 'https://drive.google.com/file/d/1BkzooWFZn4B9sQPtjHXCIGHRC5bNz7CJ/view?usp=drive_link',
        variant: 'primary',
      },
    ],
  },
];
