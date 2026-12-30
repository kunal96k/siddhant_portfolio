import eng01Img from '../assets/images/eng-01.jpg';
import eng02Img from '../assets/images/eng-02.jpg';
import eng03Img from '../assets/images/eng-03.jpg';

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface HeroStat {
  target: number;
  suffix: string;
  line1: string;
  line2: string;
  colorClass: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: 'search' | 'cloud' | 'layers' | 'clock' | 'shield' | 'sliders';
  colorClass: string;
  borderHoverClass: string;
}

export interface WhyItem {
  num: string;
  title: string;
  description: string;
  badgeColor: string;
  badgeBg: string;
  badgeBorder: string;
}

export interface EngagementMetric {
  target?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  staticValue?: string;
  label: string;
}

export interface EngagementItem {
  index: string;
  image: string;
  imageAlt: string;
  badgeLabel: string;
  badgeValue: string;
  badgeSuffix?: string;
  badgeAccent: string;
  badgeBorder: string;
  tag: string;
  tagClass: string;
  meta: string;
  title: string;
  description: string;
  metrics: EngagementMetric[];
  stack: string[];
  imagePosition: 'left' | 'right';
}

export interface ArsenalGroup {
  category: string;
  items: { name: string; note: string }[];
  isCert?: boolean;
}

export interface MethodStep {
  code: string;
  title: string;
  description: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  org: string;
  location: string;
  highlights: string[];
  featured?: boolean;
}

export const PROFILE = {
  brandName: 'Siddhant',
  fullName: 'Siddhant Dadel',
  firstName: 'SIDDHANT',
  lastName: 'DADEL',
  subtitle: 'CYBER RÉSUMÉ',
  kickerTop: 'ETHICAL HACKER',
  kickerSub: 'SECURITY EXPERT',
  roleLine1: 'Ethical Hacker &',
  roleLine2: 'Security Expert',
  locationShort: 'NASHIK, IN',
  locationFull: 'Nashik, Maharashtra, India',
  email: 'siddhantdadel10@gmail.com',
  phone: '+91 8459510159',
  phoneHref: 'tel:+918459510159',
  linkedinLabel: 'linkedin.com/in/siddhantdadel',
  linkedinUrl: 'https://www.linkedin.com/in/siddhantdadel',
  resumePdfUrl: '/assets/aistudio/Siddhant_Dadel_5f226f2a.pdf',
  resumePdfFilename: 'Siddhant_Dadel_Resume.pdf',
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#/' },
  { label: 'About', href: '#/about' },
  { label: 'Work', href: '#/work' },
  { label: 'Reviews', href: '#/reviews' },
  { label: 'Blog', href: '#/blog' },
  { label: 'Gallery', href: '#/gallery' },
  { label: 'Contact', href: '#/contact' },
];

export const FOOTER_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#/' },
  { label: 'About', href: '#/about' },
  { label: 'Expertise', href: '#/expertise' },
  { label: 'Work', href: '#/work' },
  { label: 'Arsenal', href: '#/arsenal' },
  { label: 'Training', href: '#/training' },
  { label: 'Reviews', href: '#/reviews' },
  { label: 'Blog', href: '#/blog' },
  { label: 'Gallery', href: '#/gallery' },
  { label: 'Contact', href: '#/contact' },
  { label: 'Privacy', href: '#/privacy' },
  { label: 'Terms', href: '#/terms' },
];

export interface HomeDestination {
  code: string;
  title: string;
  description: string;
  href: string;
  cta: string;
  accentClass: string;
}

export const HOME_DESTINATIONS: HomeDestination[] = [
  {
    code: '01 · ABOUT',
    title: 'Profile & Leadership',
    description:
      'Interactive terminal bio, 4 core pillars, TechnoKraft career timeline, and Electronics & Telecommunication credential.',
    href: '#/about',
    cta: 'Explore About',
    accentClass: 'text-[#c4f82a]',
  },
  {
    code: '02 · EXPERTISE',
    title: 'Services & Methodology',
    description:
      'Six hands-on capability areas across cybersecurity, cloud/Linux, analytics, and IT delivery paired with my 5-step execution flow.',
    href: '#/expertise',
    cta: 'View Expertise',
    accentClass: 'text-[#00e5ff]',
  },
  {
    code: '03 · WORK',
    title: 'Selected Engagements',
    description:
      'Filterable case highlights covering 30+ team leadership, 6 in-house digital systems, and training 5,000+ learners.',
    href: '#/work',
    cta: 'Inspect Work',
    accentClass: 'text-[#10b981]',
  },
  {
    code: '04 · ARSENAL',
    title: 'Skills, Cloud & Stack',
    description:
      'Interactive tool inspector covering AWS, Azure, Linux/Windows servers, Python, SQL, Power BI, and automation systems.',
    href: '#/arsenal',
    cta: 'Open Arsenal',
    accentClass: 'text-[#c4f82a]',
  },
  {
    code: '05 · REVIEWS',
    title: 'Alumni & Placement Stories',
    description:
      'Real placed learner portraits and testimonials across Red Hat Linux, Cisco CCNA, AWS, Cyber Security, and corporate training.',
    href: '#/reviews',
    cta: 'Read Testimonials',
    accentClass: 'text-[#00e5ff]',
  },
  {
    code: '06 · BLOG',
    title: 'Articles & Field Notes',
    description:
      'Practical guides on Linux hardening, Power BI dashboards, WhatsApp automation workflows, and cloud uptime habits.',
    href: '#/blog',
    cta: 'Browse Articles',
    accentClass: 'text-[#10b981]',
  },
  {
    code: '07 · GALLERY',
    title: 'Workshops & Lab Snapshots',
    description:
      'Fullscreen visual archive of training halls, SOC monitoring environments, server racks, and internal digital platforms.',
    href: '#/gallery',
    cta: 'Open Gallery',
    accentClass: 'text-[#c4f82a]',
  },
  {
    code: '08 · CONTACT',
    title: 'Start an Engagement',
    description:
      'Reach out directly for security assessments, cloud deployments, BI reporting, project delivery, or corporate training.',
    href: '#/contact',
    cta: 'Get in Touch',
    accentClass: 'text-[#00e5ff]',
  },
];

export const CONTACT_FAQS = [
  {
    q: 'What types of engagements are open?',
    a: 'Cybersecurity hardening, AWS/Azure & Linux/Windows deployments, Power BI & Python analytics dashboards, IT project leadership, and corporate upskilling.',
  },
  {
    q: 'Do you conduct onsite and remote corporate training?',
    a: 'Yes — hands-on, project-based programs delivered across Nashik, Maharashtra, remotely worldwide, and onsite for industry teams.',
  },
  {
    q: 'Can I review or download your full résumé?',
    a: 'Yes. Open the interactive PDF résumé modal from any page or click View / Download PDF Résumé right inside the Contact panel.',
  },
];

export const HERO_STATS: HeroStat[] = [
  {
    target: 7,
    suffix: '+',
    line1: 'YEARS',
    line2: 'EXPERIENCE',
    colorClass: 'text-[#c4f82a]',
  },
  {
    target: 20,
    suffix: '+',
    line1: 'PROJECTS',
    line2: 'DELIVERED',
    colorClass: 'text-white',
  },
  {
    target: 5000,
    suffix: '+',
    line1: 'STUDENTS',
    line2: 'TRAINED',
    colorClass: 'text-[#00e5ff]',
  },
];

export const MARQUEE_ITEMS: string[] = [
  'Cybersecurity',
  'Cloud Infrastructure',
  'Linux Administration',
  'Data Analytics & BI',
  'IT Project Delivery',
  'Team Leadership',
];

export const ABOUT_HIGHLIGHTS = [
  { title: 'TechnoKraft', sub: 'Director · Services LLP' },
  { title: '30+ Team', sub: 'Cross-functional lead' },
  { title: '5,000+', sub: 'Students trained' },
];

export const SERVICES: ServiceItem[] = [
  {
    title: 'Cybersecurity & Hardening',
    description:
      'Practical network and server defense, Linux & Windows hardening, vulnerability checks, and security-first system architecture.',
    icon: 'search',
    colorClass: 'text-[#c4f82a]',
    borderHoverClass: 'hover:border-[#c4f82a]/35',
  },
  {
    title: 'Cloud & Server Infrastructure',
    description:
      'Hands-on AWS, Microsoft Azure, Linux server, and Windows server deployment, networking configuration, and uptime administration.',
    icon: 'cloud',
    colorClass: 'text-[#84cc16]',
    borderHoverClass: 'hover:border-[#84cc16]/35',
  },
  {
    title: 'Data Analytics & BI',
    description:
      'Interactive Power BI dashboards, SQL queries, Python/Pandas pipelines, and Excel reporting that turn raw operations data into decisions.',
    icon: 'layers',
    colorClass: 'text-[#6366f1]',
    borderHoverClass: 'hover:border-[#6366f1]/35',
  },
  {
    title: 'Business Operations Systems',
    description:
      'End-to-end rollout of CRM, attendance, student/internship portals, fee tracking, and AI-powered WhatsApp automation workflows.',
    icon: 'clock',
    colorClass: 'text-[#10b981]',
    borderHoverClass: 'hover:border-[#10b981]/35',
  },
  {
    title: 'IT Project Delivery',
    description:
      'Requirement gathering, stakeholder coordination, resource planning, and execution across 20+ IT, cloud, and business projects.',
    icon: 'shield',
    colorClass: 'text-[#0ea5e9]',
    borderHoverClass: 'hover:border-[#0ea5e9]/35',
  },
  {
    title: 'Technical & Corporate Training',
    description:
      'Hands-on upskilling for 5,000+ students and industry teams covering cybersecurity, cloud computing, server admin, Python, and Power BI.',
    icon: 'sliders',
    colorClass: 'text-[#00e5ff]',
    borderHoverClass: 'hover:border-[#00e5ff]/35',
  },
];

export const WHY_ITEMS: WhyItem[] = [
  {
    num: '01',
    title: 'Security + Business Mindset',
    description:
      'I bridge hands-on technical execution in Linux, cloud, and cybersecurity directly with stakeholder strategy and measurable business outcomes.',
    badgeColor: 'text-[#c4f82a]',
    badgeBg: 'bg-[#c4f82a]/10',
    badgeBorder: 'border-[#c4f82a]/25',
  },
  {
    num: '02',
    title: 'Proven Delivery Scale',
    description:
      'Personally handled 20+ projects spanning business analysis, requirement gathering, project coordination, and Linux/cloud application deployments.',
    badgeColor: 'text-[#00e5ff]',
    badgeBg: 'bg-[#00e5ff]/10',
    badgeBorder: 'border-[#00e5ff]/25',
  },
  {
    num: '03',
    title: '30+ Team Leadership',
    description:
      'Direct experience leading a cross-functional team of 30+ professionals across client engagement, resource allocation, and service delivery.',
    badgeColor: 'text-[#10b981]',
    badgeBg: 'bg-[#10b981]/10',
    badgeBorder: 'border-[#10b981]/25',
  },
  {
    num: '04',
    title: '5,000+ Trained Hands-On',
    description:
      'Trusted educator and corporate trainer translating complex cloud, server, analytics, and cybersecurity topics into practical implementation.',
    badgeColor: 'text-[#818cf8]',
    badgeBg: 'bg-[#6366f1]/10',
    badgeBorder: 'border-[#6366f1]/25',
  },
];

export const MID_STATS = [
  { target: 5000, suffix: '+', label: 'Students Trained', numColor: 'text-white', suffixColor: 'text-white' },
  { target: 30, suffix: '+', label: 'Team Members Managed', numColor: 'text-[#00e5ff]', suffixColor: 'text-white' },
  { target: 20, suffix: '+', label: 'Projects Handled', numColor: 'text-[#00e5ff]', suffixColor: 'text-white' },
  { target: 7, suffix: '+', label: 'Years Experience', numColor: 'text-white', suffixColor: 'text-white' },
];

export const ENGAGEMENTS: EngagementItem[] = [
  {
    index: '01',
    image: eng01Img,
    imageAlt: 'Dark enterprise cloud and Linux server operations center for TechnoKraft Services LLP',
    badgeLabel: 'TEAM LED',
    badgeValue: '30',
    badgeSuffix: '+',
    badgeAccent: 'text-[#c4f82a]',
    badgeBorder: 'border-[#c4f82a]/30',
    tag: 'LEADERSHIP',
    tagClass: 'border-[#c4f82a]/40 text-[#c4f82a] bg-[#c4f82a]/5',
    meta: '· TECHNOKRAFT SERVICES LLP · 2019–PRESENT',
    title: 'Scaling IT delivery with a 30+ cross-functional team.',
    description:
      'Directed client engagement, resource allocation, Linux/cloud application deployments, and business growth initiatives across TechnoKraft Services LLP while personally managing 20+ IT and business analysis projects.',
    metrics: [
      { target: 30, suffix: '+', label: 'Team members' },
      { target: 20, suffix: '+', label: 'Projects led' },
      { target: 2, suffix: '', label: 'Ad platforms' },
    ],
    stack: ['AWS / Azure', 'Linux Servers'],
    imagePosition: 'left',
  },
  {
    index: '02',
    image: eng02Img,
    imageAlt: 'Six in-house digital operations, CRM, analytics, and AI WhatsApp automation systems',
    badgeLabel: 'SYSTEMS',
    badgeValue: '6',
    badgeSuffix: '+',
    badgeAccent: 'text-[#00e5ff]',
    badgeBorder: 'border-[#00e5ff]/30',
    tag: 'AUTOMATION',
    tagClass: 'border-[#00e5ff]/40 text-[#00e5ff] bg-[#00e5ff]/5',
    meta: '· INTERNAL PLATFORMS · TECHNOKRAFT',
    title: 'Six in-house digital systems built to streamline operations.',
    description:
      'Led end-to-end rollout of Attendance Management, Internship Management, Student Management, CRM, Fee Tracking, and AI-powered WhatsApp automation — reducing manual overhead and enabling data-driven reporting.',
    metrics: [
      { staticValue: '6', label: 'Core systems' },
      { staticValue: 'CRM', label: '& fee tracking' },
      { staticValue: 'AI', label: 'WhatsApp flows' },
    ],
    stack: ['Python', 'Power BI'],
    imagePosition: 'right',
  },
  {
    index: '03',
    image: eng03Img,
    imageAlt: 'Modern dark cybersecurity, cloud computing, and data analytics training lab',
    badgeLabel: 'TRAINED',
    badgeValue: '5K',
    badgeSuffix: '+',
    badgeAccent: 'text-[#10b981]',
    badgeBorder: 'border-[#10b981]/30',
    tag: 'TRAINING',
    tagClass: 'border-[#10b981]/40 text-[#10b981] bg-[#10b981]/5',
    meta: '· TRAINING & SOLUTIONS · CORPORATE',
    title: 'Upskilled 5,000+ learners in cybersecurity, cloud & analytics.',
    description:
      'Delivered practical, project-based training across Power BI, Python, SQL, AWS, Azure, Linux/Windows server administration, networking, and cybersecurity — alongside corporate upskilling programs and admissions/fee recovery analytics.',
    metrics: [
      { target: 5000, suffix: '+', label: 'Students' },
      { staticValue: 'BI', label: 'Ops insights' },
      { staticValue: 'B2B', label: 'Corp programs' },
    ],
    stack: ['Cybersecurity', 'Cloud & Linux'],
    imagePosition: 'left',
  },
];

export const ARSENAL_GROUPS: ArsenalGroup[] = [
  {
    category: 'INFRASTRUCTURE & SECURITY',
    items: [
      { name: 'Cybersecurity', note: 'Practical networking defense, server hardening & security training' },
      { name: 'AWS', note: 'Cloud compute, storage & production application deployment' },
      { name: 'Microsoft Azure', note: 'Cloud infrastructure, identity & managed workloads' },
      { name: 'Linux Servers', note: 'Administration, shell operations & cloud app deployments' },
      { name: 'Windows Servers', note: 'Server setup, administration & enterprise ops' },
      { name: 'Networking', note: 'Core routing, connectivity & infrastructure troubleshooting' },
    ],
  },
  {
    category: 'ANALYTICS & CODE',
    items: [
      { name: 'Python', note: 'Automation, data analysis, scripting & hands-on instruction' },
      { name: 'SQL', note: 'Relational querying, reporting pipelines & ops data audits' },
      { name: 'Power BI', note: 'Executive dashboards for admissions, fee recovery & KPIs' },
      { name: 'Pandas', note: 'Data cleaning, transformation & operational insight modeling' },
      { name: 'Matplotlib', note: 'Analytical charting & trend visualization for stakeholders' },
      { name: 'Microsoft Excel', note: 'Business reporting, tracking sheets & executive summaries' },
    ],
  },
  {
    category: 'BUSINESS & OPERATIONS',
    items: [
      { name: 'Business Analysis', note: 'Requirement gathering & translating needs into IT systems' },
      { name: 'Project Management', note: 'End-to-end delivery across 20+ IT & cloud engagements' },
      { name: 'Team Leadership', note: 'Directing 30+ cross-functional professionals & resources' },
      { name: 'CRM & Ops Systems', note: 'Attendance, internship, student & fee-tracking rollouts' },
      { name: 'AI WhatsApp Automation', note: 'Automated communication reducing manual team tasks' },
      { name: 'Digital Marketing', note: 'Facebook & Instagram brand growth & lead generation' },
    ],
  },
  {
    category: 'CREDENTIALS & TRACK RECORD',
    isCert: true,
    items: [
      { name: 'Diploma E&TC · 2020', note: 'Diploma in Electronics and Telecommunication (2020)' },
      { name: 'Director · LLP', note: 'Director at TechnoKraft Services LLP (June 2019 – Present)' },
      { name: 'Tech Trainer', note: 'Technology Trainer at TechnoKraft Training & Solutions' },
      { name: '30+ Team Lead', note: 'Cross-functional team management & resource allocation' },
      { name: '20+ Projects', note: 'Personally delivered IT, cloud & business analysis projects' },
      { name: '5,000+ Trained', note: 'Students & professionals mentored hands-on' },
    ],
  },
];

export const METHOD_STEPS: MethodStep[] = [
  {
    code: '01 · DISCOVERY',
    title: 'Understand goals & gaps',
    description:
      'Align with stakeholders, gather crisp business and technical requirements, and map existing workflows, infrastructure, and operational bottlenecks.',
  },
  {
    code: '02 · ARCHITECT',
    title: 'Design secure, scalable systems',
    description:
      'Plan practical Linux/cloud deployments, CRM & automation workflows, and security-first architectures tailored to real operational budgets.',
  },
  {
    code: '03 · EXECUTE',
    title: 'Lead delivery end-to-end',
    description:
      'Coordinate cross-functional teams, deploy production infrastructure, and roll out digital tools with clear milestones and zero guesswork.',
  },
  {
    code: '04 · ANALYZE',
    title: 'Measure with real data',
    description:
      'Build Power BI, SQL, and Python reporting dashboards to track performance, admissions, fee recovery, and team delivery efficiency.',
  },
  {
    code: '05 · ENABLE',
    title: 'Train, document & harden',
    description:
      'Deliver hands-on technical enablement so your team owns the systems confidently and operates securely long after launch.',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    period: 'JUNE 2019 – PRESENT',
    role: 'Director',
    org: 'TechnoKraft Services LLP',
    location: 'Nashik, Maharashtra',
    featured: true,
    highlights: [
      'Led a cross-functional team of 30+ professionals across client engagement, resource allocation, service delivery, and business growth.',
      'Personally handled 20+ projects spanning business analysis, requirement gathering, project coordination, and Linux/cloud application deployments.',
      'Implemented in-house systems including Attendance, Internship, Student Management, CRM, Fee Tracking, and AI-powered WhatsApp automation.',
      'Planned and executed digital marketing campaigns across Facebook and Instagram for lead generation and brand growth.',
    ],
  },
  {
    period: 'JUNE 2019 – PRESENT',
    role: 'Technology Trainer',
    org: 'TechnoKraft Training & Solutions Pvt. Ltd.',
    location: 'Nashik, Maharashtra',
    highlights: [
      'Trained 5,000+ students across data analytics, Power BI, Python, cloud computing, server administration, networking, and cybersecurity.',
      'Analyzed training operations data to guide admissions and fee recovery decisions, and delivered corporate upskilling programs.',
    ],
  },
  {
    period: 'COMPLETED 2020',
    role: 'Diploma in Electronics & Telecommunication',
    org: 'Academic Credential',
    location: 'Maharashtra, India',
    highlights: [
      'Strong technical foundation in electronics, communication networks, hardware systems, and practical problem-solving.',
    ],
  },
];
