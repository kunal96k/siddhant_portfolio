import { getRouteMeta, ROUTES, type PageId } from './router';

export const DEFAULT_SITE_URL =
  'https://ais-pre-txe6m54ss26bmqfnwoq7dn-3362827001.asia-southeast1.run.app';

export const SITE_LASTMOD = '2026-12-30';

export interface RouteSeoPayload {
  id: PageId;
  title: string;
  description: string;
  keywords: string;
  robots: string;
  canonicalUrl: string;
  ogType: 'profile' | 'website' | 'article';
  ogUrl: string;
  ogImage: string;
  ogImageSecureUrl: string;
  twitterCard: 'summary_large_image';
  twitterDomain: string;
  twitterUrl: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  jsonLd: Record<string, unknown>;
}

const ROUTE_KEYWORDS: Record<PageId, string> = {
  home:
    'Siddhant Dadel, Ethical Hacker, Cyber Security Expert, Cyber Résumé, Nashik, TechnoKraft Services LLP, AWS, Azure, Linux Server Administration, Power BI, Python, SQL, IT Project Management, Corporate Trainer',
  about:
    'About Siddhant Dadel, TechnoKraft Director, Security Leader Nashik, Electronics and Telecommunication Diploma, 30+ Team Leadership, Cybersecurity Career Timeline',
  expertise:
    'Cybersecurity Hardening, AWS Cloud Infrastructure, Microsoft Azure, Linux Administration, Windows Server, Power BI Analytics, CRM Automation, IT Project Delivery, Corporate Training',
  work:
    'Siddhant Dadel Case Studies, TechnoKraft Projects, 30+ IT Team Leadership, AI WhatsApp Automation, Student Management CRM, 5000+ Students Trained',
  arsenal:
    'Cybersecurity Tools, AWS, Azure, Linux, Windows Server, Networking, Python, SQL, Power BI, Pandas, Matplotlib, Excel, Business Analysis, Project Management',
  training:
    'Cybersecurity Training Nashik, Corporate IT Training India, AWS Azure Workshops, Red Hat Linux Training, Power BI Python SQL Bootcamp, Maharashtra Police Academy Cyber Security',
  reviews:
    'Siddhant Dadel Reviews, TechnoKraft Alumni Placements, Red Hat Linux Testimonials, CCNA AWS Cyber Security Student Feedback, OS3 Infotech Capgemini Placements',
  blog:
    'Linux Server Hardening Checklist, Power BI Dashboards Guide, AI WhatsApp CRM Automation, AWS Azure Cost Governance, Cybersecurity Field Notes, Siddhant Dadel Blog',
  gallery:
    'Cybersecurity Workshop Photos, SOC Monitoring Desk, Linux Server Rack, TechnoKraft Labs, IT Infrastructure Gallery',
  contact:
    'Contact Siddhant Dadel, Hire Ethical Hacker Nashik, Cybersecurity Consulting, Cloud Deployment Inquiry, Corporate Training Booking, siddhantdadel10@gmail.com',
  privacy:
    'Privacy Policy, Siddhant Dadel Cyber Résumé, Contact Form Privacy, Zero Tracking Portfolio',
  terms:
    'Terms of Use, Siddhant Dadel Cyber Résumé, Portfolio Disclaimer, Consulting Inquiry Terms',
  'not-found':
    '404 Page Not Found, Siddhant Dadel Cyber Résumé',
};

const BLOG_SCHEMA_POSTS = [
  {
    headline: 'A Practical Linux Server Hardening Baseline for Small Teams',
    description:
      'The first seven SSH, firewall, user-permission, and logging checks I run before putting any cloud VM into production.',
    datePublished: '2026-03-01',
    section: 'Cybersecurity',
    slug: 'linux-server-hardening-baseline',
  },
  {
    headline: 'Turning Raw Admissions & Fee Logs into Clear Power BI Decisions',
    description:
      'How to move leadership teams away from scattered monthly spreadsheets toward single-source KPI views built with SQL and Power BI.',
    datePublished: '2026-02-01',
    section: 'Analytics',
    slug: 'power-bi-operations-dashboards',
  },
  {
    headline: 'Designing Reliable CRM & AI WhatsApp Automation Without Spam',
    description:
      'Lessons from rolling out attendance alerts, internship updates, and fee reminders while keeping human hand-off fast and respectful.',
    datePublished: '2026-01-01',
    section: 'Automation',
    slug: 'ai-whatsapp-ops-workflows',
  },
  {
    headline: 'Balancing Security, Cost & Uptime Across AWS and Azure Workloads',
    description:
      'Practical governance habits for SMB cloud deployments: least-privilege IAM, tagging discipline, backups, and billing alerts.',
    datePublished: '2025-12-01',
    section: 'Cloud & Linux',
    slug: 'cloud-cost-and-uptime-checklist',
  },
  {
    headline: 'Why Hands-On Labs Beat Slide Decks When Training 5,000+ Learners',
    description:
      'A repeatable teaching format pairing short concept briefings with realistic Linux, networking, and analytics troubleshooting.',
    datePublished: '2025-11-01',
    section: 'Cybersecurity',
    slug: 'running-hands-on-cyber-labs',
  },
  {
    headline: 'Mapping Operations Before Rolling Out Six Internal Digital Systems',
    description:
      'Requirement gathering notes from implementing attendance, internship, student, CRM, fee tracking, and messaging tools together.',
    datePublished: '2025-10-01',
    section: 'Automation',
    slug: 'internal-systems-before-buying-saas',
  },
];

export function normalizeBaseUrl(rawUrl?: string): string {
  const candidate = (rawUrl || '').trim();
  if (!candidate) return DEFAULT_SITE_URL;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return DEFAULT_SITE_URL;
    }
    const cleanPath = parsed.pathname.replace(/\/+$/, '');
    return `${parsed.origin}${cleanPath}`;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export function getOriginHostname(baseUrl: string): string {
  try {
    return new URL(baseUrl).hostname;
  } catch {
    return new URL(DEFAULT_SITE_URL).hostname;
  }
}

export function buildRouteUrl(baseUrl: string, pageId: PageId): string {
  const cleanBase = normalizeBaseUrl(baseUrl);
  if (pageId === 'home') return `${cleanBase}/`;
  const meta = getRouteMeta(pageId);
  return `${cleanBase}/${meta.href}`;
}

export function buildPageJsonLd(
  pageId: PageId,
  baseUrl: string
): Record<string, unknown> {
  const cleanBase = normalizeBaseUrl(baseUrl);
  const meta = getRouteMeta(pageId);
  const pageUrl = buildRouteUrl(cleanBase, pageId);
  const ogImage = `${cleanBase}/og-image.jpg`;
  const personId = `${cleanBase}/#person`;
  const websiteId = `${cleanBase}/#website`;
  const orgId = `${cleanBase}/#organization`;

  const breadcrumbItems =
    pageId === 'home'
      ? [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${cleanBase}/`,
          },
        ]
      : [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${cleanBase}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: meta.label,
            item: pageUrl,
          },
        ];

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Person',
      '@id': personId,
      name: 'Siddhant Dadel',
      alternateName: 'Siddhant — Cyber Résumé',
      url: `${cleanBase}/`,
      image: {
        '@type': 'ImageObject',
        url: ogImage,
        width: 1200,
        height: 630,
      },
      jobTitle: 'Ethical Hacker & Security Expert | Director',
      description:
        'Ethical Hacker, Security Expert, Technology Trainer, and Director at TechnoKraft Services LLP with 7+ years across cybersecurity, cloud infrastructure, Linux/Windows server administration, analytics, and IT project delivery.',
      email: 'mailto:siddhantdadel10@gmail.com',
      telephone: '+918459510159',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Nashik',
        addressRegion: 'Maharashtra',
        addressCountry: 'IN',
      },
      worksFor: { '@id': orgId },
      sameAs: ['https://www.linkedin.com/in/siddhantdadel'],
      knowsAbout: [
        'Cybersecurity',
        'Ethical Hacking',
        'Cloud Computing',
        'AWS',
        'Microsoft Azure',
        'Linux Server Administration',
        'Windows Server Administration',
        'Networking',
        'Python',
        'SQL',
        'Power BI',
        'Business Analysis',
        'IT Project Management',
        'Technical Training',
      ],
    },
    {
      '@type': 'Organization',
      '@id': orgId,
      name: 'TechnoKraft Services LLP',
      url: `${cleanBase}/#/about`,
      areaServed: ['Nashik', 'Maharashtra', 'India', 'Worldwide'],
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: `${cleanBase}/`,
      name: 'Siddhant Dadel — Cyber Résumé',
      description:
        'Interactive cyber résumé portfolio of Siddhant Dadel, Ethical Hacker, Security Expert, Director at TechnoKraft Services LLP, and Technology Trainer.',
      inLanguage: 'en-IN',
      publisher: { '@id': personId },
      about: { '@id': personId },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: breadcrumbItems,
    },
  ];

  if (pageId === 'home') {
    graph.push({
      '@type': 'ProfilePage',
      '@id': `${cleanBase}/#profilepage`,
      url: `${cleanBase}/`,
      name: meta.title,
      description: meta.description,
      dateModified: SITE_LASTMOD,
      inLanguage: 'en-IN',
      isPartOf: { '@id': websiteId },
      mainEntity: { '@id': personId },
    });
    graph.push({
      '@type': 'ProfessionalService',
      '@id': `${cleanBase}/#service`,
      name: 'Siddhant Dadel — Cybersecurity, Cloud & Corporate Training',
      url: `${cleanBase}/#/contact`,
      image: ogImage,
      provider: { '@id': personId },
      telephone: '+918459510159',
      email: 'siddhantdadel10@gmail.com',
      areaServed: [
        { '@type': 'City', name: 'Nashik' },
        { '@type': 'State', name: 'Maharashtra' },
        { '@type': 'Country', name: 'India' },
        'Worldwide',
      ],
      serviceType: [
        'Cybersecurity & Server Hardening',
        'AWS & Microsoft Azure Cloud Deployment',
        'Linux & Windows Server Administration',
        'Power BI, Python & SQL Data Analytics',
        'IT Project Delivery & CRM Automation',
        'Corporate Cybersecurity & IT Training',
      ],
    });
    graph.push({
      '@type': 'FAQPage',
      '@id': `${cleanBase}/#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What types of engagements are open?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Cybersecurity hardening, AWS/Azure & Linux/Windows deployments, Power BI & Python analytics dashboards, IT project leadership, and corporate upskilling.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do you conduct onsite and remote corporate training?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes — hands-on, project-based programs delivered across Nashik, Maharashtra, remotely worldwide, and onsite for industry teams.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I review or download your full résumé?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Open the interactive PDF résumé modal from any page or click View / Download PDF Résumé inside the Contact panel.',
          },
        },
      ],
    });
  } else if (pageId === 'about') {
    graph.push({
      '@type': 'AboutPage',
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      isPartOf: { '@id': websiteId },
      mainEntity: { '@id': personId },
    });
  } else if (pageId === 'contact') {
    graph.push({
      '@type': 'ContactPage',
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      isPartOf: { '@id': websiteId },
      mainEntity: { '@id': personId },
    });
  } else if (pageId === 'blog') {
    graph.push({
      '@type': 'Blog',
      '@id': `${pageUrl}#blog`,
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      author: { '@id': personId },
      blogPost: BLOG_SCHEMA_POSTS.map((post) => ({
        '@type': 'BlogPosting',
        headline: post.headline,
        description: post.description,
        datePublished: post.datePublished,
        articleSection: post.section,
        author: { '@id': personId },
        publisher: { '@id': personId },
        url: `${pageUrl}#${post.slug}`,
      })),
    });
  } else if (pageId === 'training') {
    graph.push({
      '@type': 'Course',
      name: 'Cybersecurity, Cloud, Linux & Data Analytics Corporate Training',
      description: meta.description,
      provider: { '@id': orgId },
      instructor: { '@id': personId },
      educationalLevel: 'Beginner to Enterprise Professional',
      url: pageUrl,
    });
  } else if (pageId !== 'not-found') {
    graph.push({
      '@type': 'CollectionPage',
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      isPartOf: { '@id': websiteId },
      about: { '@id': personId },
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function getRouteSeoPayload(
  pageId: PageId,
  baseUrl?: string
): RouteSeoPayload {
  const cleanBase = normalizeBaseUrl(baseUrl);
  const meta = getRouteMeta(pageId);
  const canonicalUrl = buildRouteUrl(cleanBase, pageId);
  const ogImage = `${cleanBase}/og-image.jpg`;
  const ogType: RouteSeoPayload['ogType'] =
    pageId === 'home' || pageId === 'about'
      ? 'profile'
      : pageId === 'blog'
        ? 'article'
        : 'website';

  return {
    id: pageId,
    title: meta.title,
    description: meta.description,
    keywords: ROUTE_KEYWORDS[pageId],
    robots:
      pageId === 'not-found'
        ? 'noindex, follow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    canonicalUrl,
    ogType,
    ogUrl: canonicalUrl,
    ogImage,
    ogImageSecureUrl: ogImage,
    twitterCard: 'summary_large_image',
    twitterDomain: getOriginHostname(cleanBase),
    twitterUrl: canonicalUrl,
    twitterTitle: meta.title,
    twitterDescription: meta.description,
    twitterImage: ogImage,
    jsonLd: buildPageJsonLd(pageId, cleanBase),
  };
}

export function getIndexableRoutes() {
  return ROUTES.filter((route) => route.id !== 'not-found');
}
