export type PageId =
  | 'home'
  | 'about'
  | 'expertise'
  | 'work'
  | 'arsenal'
  | 'training'
  | 'reviews'
  | 'blog'
  | 'gallery'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'not-found';

export interface RouteMeta {
  id: PageId;
  label: string;
  href: string;
  title: string;
  description: string;
  kicker: string;
  inHeader?: boolean;
  inFooter?: boolean;
}

export const ROUTES: RouteMeta[] = [
  {
    id: 'home',
    label: 'Home',
    href: '#/',
    title: 'Siddhant Dadel — Ethical Hacker & Cyber Security Expert',
    description:
      'Ethical Hacker, Security Expert & Director at TechnoKraft in Nashik. 7+ years in cybersecurity, AWS/Azure cloud, Linux, analytics & 5,000+ trained.',
    kicker: 'Cyber Résumé',
    inHeader: true,
    inFooter: true,
  },
  {
    id: 'about',
    label: 'About',
    href: '#/about',
    title: 'About Siddhant Dadel — Security Leader & TechnoKraft Director',
    description:
      'Explore Siddhant Dadel’s profile, leadership of 30+ professionals at TechnoKraft Services LLP, career timeline, and E&TC engineering credential.',
    kicker: 'Profile Dossier',
    inHeader: true,
    inFooter: true,
  },
  {
    id: 'expertise',
    label: 'Expertise',
    href: '#/expertise',
    title: 'Expertise — Cybersecurity, Cloud, Linux & IT Delivery',
    description:
      'Discover six core capabilities: cybersecurity hardening, AWS/Azure cloud, Power BI analytics, business ops automation, IT delivery & corporate training.',
    kicker: 'Services & Method',
    inHeader: false,
    inFooter: true,
  },
  {
    id: 'work',
    label: 'Work',
    href: '#/work',
    title: 'Selected Work — Siddhant Dadel | Case Studies & Impact',
    description:
      'Review real operational case highlights: scaling a 30+ IT team, launching 6 in-house CRM & AI WhatsApp systems, and training 5,000+ learners.',
    kicker: 'Case Studies',
    inHeader: true,
    inFooter: true,
  },
  {
    id: 'arsenal',
    label: 'Arsenal',
    href: '#/arsenal',
    title: 'Tech Arsenal — AWS, Azure, Linux, Python & Power BI',
    description:
      'Inspect tools and infrastructure across cybersecurity, cloud computing, Linux/Windows server admin, SQL, Python, Pandas, Matplotlib, and Power BI.',
    kicker: 'Tech Stack',
    inHeader: false,
    inFooter: true,
  },
  {
    id: 'training',
    label: 'Training',
    href: '#/training',
    title: 'Corporate Training & Workshops — 5,000+ Students Trained',
    description:
      'Hands-on cybersecurity, cloud computing, Linux server admin, Power BI, SQL & Python training programs delivered by Siddhant Dadel across India.',
    kicker: 'Education & Workshops',
    inHeader: false,
    inFooter: true,
  },
  {
    id: 'reviews',
    label: 'Reviews',
    href: '#/reviews',
    title: 'Reviews & Testimonials — Siddhant Dadel Cyber Résumé',
    description:
      'Read verified feedback from corporate teams, IT managers, and TechnoKraft students trained in cybersecurity, cloud, Linux, Python, and Power BI.',
    kicker: 'Testimonials',
    inHeader: true,
    inFooter: true,
  },
  {
    id: 'blog',
    label: 'Blog',
    href: '#/blog',
    title: 'Blog & Field Notes — Security, Cloud & Analytics Guides',
    description:
      'Practical articles and checklists by Siddhant Dadel covering Linux hardening, Power BI reporting, CRM automation, AWS/Azure cloud, and cyber labs.',
    kicker: 'Articles & Notes',
    inHeader: true,
    inFooter: true,
  },
  {
    id: 'gallery',
    label: 'Gallery',
    href: '#/gallery',
    title: 'Gallery — Cybersecurity Workshops, Labs & Infrastructure',
    description:
      'Visual gallery showcasing hands-on security workshops, SOC lab desks, server infrastructure builds, and operational automation systems.',
    kicker: 'Media Gallery',
    inHeader: true,
    inFooter: true,
  },
  {
    id: 'contact',
    label: 'Contact',
    href: '#/contact',
    title: 'Contact Siddhant Dadel — Consulting & Corporate Training',
    description:
      'Get in touch for cybersecurity consulting, cloud & Linux server deployments, analytics dashboards, IT project leadership, or corporate training.',
    kicker: 'Direct Channel',
    inHeader: true,
    inFooter: true,
  },
  {
    id: 'privacy',
    label: 'Privacy',
    href: '#/privacy',
    title: 'Privacy Policy — Siddhant Dadel Cyber Résumé',
    description:
      'Learn how this portfolio handles contact inquiries, local browser preferences, analytics, and your privacy rights.',
    kicker: 'Legal · Privacy',
    inHeader: false,
    inFooter: true,
  },
  {
    id: 'terms',
    label: 'Terms',
    href: '#/terms',
    title: 'Terms of Use — Siddhant Dadel Cyber Résumé',
    description:
      'Read terms governing use of this cyber résumé portfolio, interactive terminal simulations, training materials, and consulting inquiries.',
    kicker: 'Legal · Terms',
    inHeader: false,
    inFooter: true,
  },
];

const NOT_FOUND_META: RouteMeta = {
  id: 'not-found',
  label: '404',
  href: '#/404',
  title: 'Page Not Found — Siddhant Dadel Cyber Résumé',
  description:
    'The requested route could not be found. Return to Siddhant Dadel’s Cyber Résumé homepage to explore services, work, training, and contact info.',
  kicker: 'Error 404',
};

const VALID_IDS = new Set<PageId>(ROUTES.map((r) => r.id));

/**
 * Resolves a location.hash string (e.g. "#/about", "#work", "", "#/") into a valid PageId.
 * Unknown paths return 'not-found' so users receive a proper 404 experience.
 */
export function parsePageFromHash(hash: string): PageId {
  const cleaned = (hash || '')
    .trim()
    .toLowerCase()
    .replace(/^#\/?/, '')
    .replace(/\/+$/, '')
    .split('?')[0];

  if (!cleaned || cleaned === 'top' || cleaned === 'home') return 'home';
  if (cleaned === 'experience' || cleaned === 'why') return 'about';
  if (cleaned === 'method' || cleaned === 'services') return 'expertise';
  if (cleaned === 'projects' || cleaned === 'engagements') return 'work';
  if (cleaned === 'skills' || cleaned === 'tools') return 'arsenal';
  if (cleaned === 'workshops' || cleaned === 'courses') return 'training';
  if (cleaned === 'testimonials' || cleaned === 'feedback') return 'reviews';
  if (cleaned === 'blogs' || cleaned === 'articles' || cleaned === 'insights') return 'blog';
  if (cleaned === 'galleries' || cleaned === 'photos' || cleaned === 'media') return 'gallery';
  if (cleaned === 'privacy-policy') return 'privacy';
  if (cleaned === 'terms-of-use' || cleaned === 'disclaimer') return 'terms';

  return VALID_IDS.has(cleaned as PageId) ? (cleaned as PageId) : 'not-found';
}

export function getRouteMeta(page: PageId): RouteMeta {
  if (page === 'not-found') return NOT_FOUND_META;
  return ROUTES.find((r) => r.id === page) ?? ROUTES[0];
}
