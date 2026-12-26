export interface CertificateItem {
  id: string;
  index: string;
  category: 'Course' | 'Hackathon';
  title: string;
  issuer: string;
  recipient: string;
  date: string;
  displayDate: string;
  tags: string[];
  image: string;
  imageWidth: number;
  imageHeight: number;
  verifyUrl?: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'coursera-engineering-reports',
    index: '01',
    category: 'Course',
    title: 'Engineering Reports & Research Publishing',
    issuer: 'Bennett University via Coursera',
    recipient: 'Naitik Nigotiya',
    date: '2026-09-24',
    displayDate: '24 SEP 2026',
    tags: ['Research', 'Technical Writing', 'Publishing', 'Engineering'],
    image: '/images/certificates/Coursera Q63QTNX96SD2_page-0001.jpg',
    imageWidth: 3300,
    imageHeight: 2550,
    verifyUrl: 'https://coursera.org/verify/Q63QTNX96SD2',
  },
  {
    id: 'coursera-ethics-ipr',
    index: '02',
    category: 'Course',
    title: 'Ethics for Engineers, Patents, Copyrights & IPR',
    issuer: 'Bennett University via Coursera',
    recipient: 'Naitik Nigotiya',
    date: '2026-09-24',
    displayDate: '24 SEP 2026',
    tags: ['Ethics', 'IPR', 'Patents', 'Copyright Law'],
    image: '/images/certificates/Coursera YNYJE7M1NEPM_page-0001.jpg',
    imageWidth: 3300,
    imageHeight: 2550,
    verifyUrl: 'https://coursera.org/verify/YNYJE7M1NEPM',
  },
  {
    id: 'coursera-arm-microprocessors',
    index: '03',
    category: 'Course',
    title: 'Introduction to Microprocessors',
    issuer: 'Arm Education & Coursera',
    recipient: 'Naitik Nigotiya',
    date: '2026-09-16',
    displayDate: '16 SEP 2026',
    tags: ['Microprocessors', 'Arm Architecture'],
    image: '/images/certificates/Coursera O9TRLXP4PCXB_page-0001.jpg',
    imageWidth: 3300,
    imageHeight: 2550,
  },
  {
    id: 'hackaccino-4',
    index: '04',
    category: 'Hackathon',
    title: 'Hackaccino 4.0',
    issuer: 'Bennett University & HackCulture',
    recipient: 'Naitik Nigotiya',
    date: '2026-04-13',
    displayDate: '13 APR 2026',
    tags: ['Hackathon', 'Teamwork', 'Web Development', 'Problem Solving'],
    image: '/images/certificates/Certificate_Naitik_Nigotiya.png',
    imageWidth: 2048,
    imageHeight: 1582,
  },
  {
    id: 'infosys-circuits',
    index: '05',
    category: 'Course',
    title: 'Electronic Circuits & Number System',
    issuer: 'Infosys Springboard',
    recipient: 'Naitik Nigotiya',
    date: '2026-02-28',
    displayDate: '28 FEB 2026',
    tags: ['Digital Electronics', 'Number Systems', 'Logic Gates', 'Circuits'],
    image: '/images/certificates/certificate.png',
    imageWidth: 1024,
    imageHeight: 724,
  },
];
