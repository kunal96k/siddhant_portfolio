import blogLinuxImg from '../assets/images/blog_linux_hardening_1798615876173.jpg';
import blogPowerBiImg from '../assets/images/blog_powerbi_analytics_1798615876698.jpg';
import blogWhatsappImg from '../assets/images/blog_whatsapp_automation_1798615876661.jpg';
import eng01Img from '../assets/images/eng-01.jpg';
import eng02Img from '../assets/images/eng-02.jpg';
import eng03Img from '../assets/images/eng-03.jpg';
import galleryCloudImg from '../assets/images/gallery_cloud_rack_1798615877579.jpg';
import gallerySocImg from '../assets/images/gallery_soc_monitoring_1798615875103.jpg';
import galleryWorkshopImg from '../assets/images/gallery_workshop_hall_1798615874762.jpg';

import anujNikamImg from '../assets/images/testimonials/anuj-nikam.jpg';
import anushriPusdekarImg from '../assets/images/testimonials/anushri-pusdekar.jpg';
import jayeshChaubeImg from '../assets/images/testimonials/jayesh-chaube.jpg';
import jayeshMahajanImg from '../assets/images/testimonials/jayesh-mahajan.jpg';
import priyankaGarudImg from '../assets/images/testimonials/priyanka-garud.jpg';
import suryaJeetImg from '../assets/images/testimonials/surya-jeet.jpg';
import yashAhireImg from '../assets/images/testimonials/yash-ahire.jpg';

export type ReviewTrack = 'All' | 'Red Hat' | 'CCNA' | 'AWS' | 'Cyber Security';

export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  org: string;
  tracks: Exclude<ReviewTrack, 'All'>[];
  trackLabel: string;
  rating: number;
  image: string;
  imageAlt: string;
  imagePosition: string;
  avatarScale?: number;
  highlight: string;
  quote: string;
  featured?: boolean;
}

export interface CorporateTrainingPartner {
  org: string;
  program: string;
}

export const CORPORATE_TRAINING_PARTNERS: CorporateTrainingPartner[] = [
  { org: 'RVR Edutech', program: 'CCNP Voice/Collaboration & CCNP Security' },
  { org: 'Maharashtra Police Academy, Nashik', program: 'CCNA & Cyber Security' },
  { org: 'Ashoka Buildcon, Nashik', program: 'Cyber Security' },
  { org: 'IIHT, Mumbai', program: 'CCNA' },
  { org: 'CMS Technologies', program: 'Microsoft (MCSE)' },
  { org: 'SNJB College, Chandwad', program: 'CCNA' },
  { org: 'Sandip Foundation (SITRC)', program: 'CCNA' },
  { org: 'Government Polytechnic, Nashik', program: 'CCNA & Microsoft' },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-surya-jeet',
    name: 'SURYA JEET',
    role: 'Linux Engineer',
    org: 'OS3 Infotech',
    tracks: ['Red Hat'],
    trackLabel: 'Red Hat',
    rating: 5,
    image: suryaJeetImg,
    imageAlt: 'Portrait of Surya Jeet, Linux Engineer at OS3 Infotech',
    imagePosition: '45% 22%',
    highlight: 'Placed via TTS Campus Placements',
    featured: true,
    quote:
      'Arvind sir and staff were very supportive, cooperative, and approachable throughout the learning journey. They always made sure that we understood the concepts properly and were comfortable with the topics being taught. Whenever we had doubts, they were always ready to help and explain things again. One thing I particularly appreciated was the flexibility to repeat sessions whenever required, which made learning easier and helped us gain a better understanding of the concepts. The training helped me strengthen my technical knowledge, improve my confidence, and prepare for opportunities in the IT industry. I am happy to share that I got placed at OS3 Infotech through TTS campus placements. I am sincerely thankful to Arvind Sir and entire TTS team, trainers, and staff for their constant guidance, support, and encouragement. It was a great learning experience, and I would definitely recommend TTS to anyone aspiring to build a career in the IT industry.',
  },
  {
    id: 'rev-yash-ahire',
    name: 'YASH AHIRE',
    role: 'Network Engineer',
    org: 'Matrix Smart Technologies Pvt. Ltd.',
    tracks: ['CCNA', 'Red Hat', 'Cyber Security'],
    trackLabel: 'CCNA · Red Hat · Cyber Security',
    rating: 5,
    image: yashAhireImg,
    imageAlt: 'Portrait of Yash Ahire, Network Engineer at Matrix Smart Technologies Pvt. Ltd.',
    imagePosition: '50% 24%',
    highlight: 'CCNA, Linux, Cyber Security + 6-mo Internship',
    featured: true,
    quote:
      'Hello everyone, this is Yash Ahire. Before joining TechnoKraft Training and Solutions, I was an average student with no knowledge of Networking and Linux. But under the guidance of Arvind Sir, everything became easy to understand. I successfully completed my CCNA, Linux, and Cyber Security courses, along with a 6-month internship as a Network Engineer. TechnoKraft truly makes you full job-ready. Arvind Sir take regular mock interviews, and all the staff are very supportive. They also conduct resume building sessions and multiple activities, which makes learning enjoyable. Today, I am working as a Network Engineer, and I am truly grateful to the entire TechnoKraft team for their constant support.',
  },
  {
    id: 'rev-jayesh-mahajan',
    name: 'JAYESH MAHAJAN',
    role: 'Network Engineer',
    org: 'Capgemini',
    tracks: ['CCNA', 'Red Hat', 'AWS'],
    trackLabel: 'CCNA · Red Hat · AWS',
    rating: 5,
    image: jayeshMahajanImg,
    imageAlt: 'Portrait of Jayesh Mahajan, Network Engineer at Capgemini',
    imagePosition: '50% 22%',
    highlight: 'Placed at WNS (part of Capgemini)',
    featured: true,
    quote:
      'I had a great learning experience at Technokraft Training & Solution. I gained valuable knowledge in Networking and Red Hat Linux under the guidance of my mentor, Arvind Thevar Sir. His teaching and support helped me improve my technical skills and build my confidence. I am happy to share that I got placed at WNS (part of Capgemini) after completing my training. Thank you to Technokraft Training Solutions and Arvind Sir for their guidance and support.',
  },
  {
    id: 'rev-anushri-pusdekar',
    name: 'ANUSHRI PUSDEKAR',
    role: 'Red Hat Linux Alumna',
    org: 'TechnoKraft Training & Solutions',
    tracks: ['Red Hat'],
    trackLabel: 'Red Hat',
    rating: 5,
    image: anushriPusdekarImg,
    imageAlt: 'Portrait of Anushri Pusdekar, Red Hat Linux alumna',
    imagePosition: '50% 20%',
    highlight: 'Hands-on Red Hat Linux Training',
    quote:
      'I had a great learning experience with Arvind Sir. His teaching style is simple, clear, and easy to understand. The training sessions were practical and informative, which helped me improve my technical knowledge and gain hands-on experience. He was always supportive and encouraged us to learn and ask questions. I am grateful for his guidance and support throughout the training. Thank you, Arvind Sir!',
  },
  {
    id: 'rev-priyanka-garud',
    name: 'PRIYANKA GARUD',
    role: 'CCNA, Red Hat & AWS Alumna',
    org: 'TechnoKraft Training & Solutions',
    tracks: ['CCNA', 'Red Hat', 'AWS'],
    trackLabel: 'CCNA · Red Hat',
    rating: 5,
    image: priyankaGarudImg,
    imageAlt: 'Portrait of Priyanka Garud, CCNA, Red Hat and AWS alumna',
    imagePosition: '50% 28%',
    highlight: 'Networking, Linux & AWS Foundation',
    quote:
      "I would like to express my sincere gratitude to the institute and especially to my respected sir for providing me with such a wonderful learning experience. Learning Networking technologies like CCNA, Red Hat Linux, and AWS was a great experience, and the best part was the way sir explained every topic in detail with so much patience and clarity. He made even the most difficult concepts easy to understand through simple explanations and proper guidance. He never rushed through the topics and always ensured that I understood each concept thoroughly before moving ahead. His teaching style is excellent, professional, and very student-friendly. Apart from theoretical knowledge, he also focused on building a strong practical understanding of networking concepts, which helped me gain more confidence in my technical knowledge. His dedication, supportive nature, and willingness to clear every doubt made the entire learning journey smooth and enjoyable. A good teacher doesn't just teach a subject but also makes students understand it with confidence, and sir truly reflects that quality. I'm genuinely thankful for all the knowledge, guidance, patience, and support I received throughout my learning journey. It was truly a valuable and memorable experience. Thank you so much, sir, for your excellent teaching and continuous support. I would definitely recommend this institute to anyone who wants to build a strong foundation in Networking, CCNA, Red Hat Linux, and AWS. Highly recommended!",
  },
  {
    id: 'rev-anuj-nikam',
    name: 'ANUJ NIKAM',
    role: 'Red Hat Engineer',
    org: 'TechnoKraft Alumni Network',
    tracks: ['Red Hat', 'CCNA'],
    trackLabel: 'Red Hat · CCNA',
    rating: 5,
    image: anujNikamImg,
    imageAlt: 'Portrait of Anuj Nikam, Red Hat Engineer',
    imagePosition: '50% 24%',
    avatarScale: 1.95,
    highlight: 'Mentorship & Job Placement Support',
    quote:
      "When I joined the TechnoKraft I thought it would be just like the other institution. But at the end of my journey learning there it was not like other institutions it changes my thoughts on it just due to one reason Arvind Thevar sir. He took one of my courses CCNA. He taught us very well in a very excellent way I still remember the terms of networking he has taught. He's teaching is very impressive in world of teacher student boundaries He became a good friend to us and taught us in a friendly way so it was easy to learn. He also helped me to get a job after my course. Mostly once the course is over, we never look back and go forward but till date he is my contact and a good mentor for me.",
  },
  {
    id: 'rev-jayesh-chaube',
    name: 'JAYESH CHAUBE',
    role: 'Network Engineer',
    org: 'Enterprise MNC & Govt. Infrastructure',
    tracks: ['CCNA', 'Red Hat'],
    trackLabel: 'CCNA · Red Hat',
    rating: 5,
    image: jayeshChaubeImg,
    imageAlt: 'Portrait of Jayesh Chaube, Network Engineer',
    imagePosition: '50% 22%',
    highlight: 'Servers, Storage & Enterprise Networks',
    quote:
      'When I was looking to build a strong career in the IT industry while being based in Nashik, joining TechnoKraft Training & Solutions Pvt. Ltd. turned out to be one of the best decisions of my professional journey. I completed my CCNA training at TechnoKraft and, under the expert guidance of Mr. Arvind Thevar, appeared for the CCNA certification examination twice. His teaching approach went far beyond the certification syllabus. He ensured that concepts were understood deeply and practically, rather than just memorized for an exam. This gave me the confidence to tackle real-world networking challenges and continuously improve my technical skills. I also completed my Linux training at TechnoKraft. The hands-on exposure, practical lab sessions, and real-life troubleshooting scenarios provided during the training were invaluable. The knowledge I gained during my time there became the foundation upon which I built my career. What truly sets Mr. Arvind Thevar apart is his immense depth of knowledge and his passion for sharing it with his students. Learning under someone who has extensive industry experience and a genuine commitment to mentoring others is a privilege. He always encouraged us to think beyond textbooks, understand how enterprise environments operate, and develop the problem-solving mindset required in the IT industry. Today, because of the guidance and knowledge I received from Mr. Thevar, I am able to work confidently with enterprise technologies and manage critical IT infrastructure for multiple MNCs and Government organizations. My responsibilities include handling and supporting servers, enterprise storage systems, tape libraries, backup infrastructure, and complex networking environments. The strong technical foundation I received at TechnoKraft has played a significant role in helping me reach this level in my career.',
  },
];

export type BlogCategory =
  | 'All'
  | 'Cybersecurity'
  | 'Cloud & Linux'
  | 'Analytics'
  | 'Automation';

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: Exclude<BlogCategory, 'All'>;
  date: string;
  readTime: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  takeaways: string[];
  body: string[];
  snippetLabel?: string;
  snippetCode?: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-01',
    slug: 'linux-server-hardening-baseline',
    title: 'A Practical Linux Server Hardening Baseline for Small Teams',
    excerpt:
      'The first seven SSH, firewall, user-permission, and logging checks I run before putting any cloud VM into production.',
    category: 'Cybersecurity',
    date: 'March 2026',
    readTime: '6 min read',
    image: blogLinuxImg,
    imageAlt: 'Dark matte laptop displaying clean Linux command-line terminal screen',
    featured: true,
    takeaways: [
      'Disable direct root SSH login and enforce key-based authentication before opening public traffic.',
      'Default-deny incoming ports and allow only the exact services required by the application.',
      'Automate security updates and monitor failed authentication spikes early.',
    ],
    body: [
      'Most small-team server incidents do not start with sophisticated zero-days. They start with exposed administrative ports, weak password reuse, and forgotten test services running with elevated permissions.',
      'Before any workload launches on AWS, Azure, or an on-premise hypervisor, establish a repeatable baseline: dedicated non-root sudo users, key-only SSH on a tightly scoped firewall policy, automatic unattended security patches, and log retention that lets you trace changes quickly.',
      'Keep the checklist simple enough that every engineer on the team actually runs it on every new instance rather than treating security as a once-a-year audit.',
    ],
    snippetLabel: 'Quick UFW & SSH baseline check',
    snippetCode: `sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow 22/tcp comment 'SSH key-only'
sudo ufw allow 443/tcp comment 'HTTPS'
sudo ufw enable && sudo ufw status verbose`,
  },
  {
    id: 'post-02',
    slug: 'power-bi-operations-dashboards',
    title: 'Turning Raw Admissions & Fee Logs into Clear Power BI Decisions',
    excerpt:
      'How to move leadership teams away from scattered monthly spreadsheets toward single-source KPI views built with SQL and Power BI.',
    category: 'Analytics',
    date: 'February 2026',
    readTime: '5 min read',
    image: blogPowerBiImg,
    imageAlt: 'Ultrawide dark monitor displaying crisp analytics dashboards in lime and cyan',
    featured: true,
    takeaways: [
      'Standardize column names, dates, and status labels in SQL before modeling visuals.',
      'Limit each executive page to one clear question: acquisition, conversion, or recovery.',
      'Pair trend lines with actionable drill-down tables so teams know which follow-up matters today.',
    ],
    body: [
      'When operational data lives in five separate Excel files, leadership spends more time reconciling totals than deciding what to fix next. At TechnoKraft, cleaning admissions, attendance, and fee-recovery tables upstream transformed weekly reviews.',
      'Start with a lean star schema in SQL or Power Query. Define unambiguous metrics—enrolled count, pending balance by cohort, inquiry-to-admission conversion—and lock those definitions so every department reads the same number.',
      'Good dashboards stay quiet and scannable: high-contrast KPIs at the top, cohort trends in the center, and exception lists below so coordinators can act immediately.',
    ],
    snippetLabel: 'Cohort fee recovery query pattern',
    snippetCode: `SELECT cohort_name,
       COUNT(*) AS learners,
       SUM(fee_due) AS total_due,
       SUM(fee_paid) AS total_collected
FROM student_ledger
GROUP BY cohort_name
ORDER BY (SUM(fee_due) - SUM(fee_paid)) DESC;`,
  },
  {
    id: 'post-03',
    slug: 'ai-whatsapp-ops-workflows',
    title: 'Designing Reliable CRM & AI WhatsApp Automation Without Spam',
    excerpt:
      'Lessons from rolling out attendance alerts, internship updates, and fee reminders while keeping human hand-off fast and respectful.',
    category: 'Automation',
    date: 'January 2026',
    readTime: '4 min read',
    image: blogWhatsappImg,
    imageAlt: 'Minimal matte black smartphone and laptop representing automated messaging workflows',
    featured: true,
    takeaways: [
      'Trigger messages strictly from verified CRM state changes—never blind blast schedules.',
      'Always provide a one-tap option to reach a real coordinator for exceptions.',
      'Log every sent event and delivery status back into your operations database.',
    ],
    body: [
      'Automation earns trust when it saves staff time without making customers or students feel ignored. The biggest mistake teams make is wiring generic auto-replies everywhere without connecting them to real system state.',
      'In our internal rollout, each workflow tied directly to attendance, internship, and fee-tracking events. Routine status confirmations moved instantly through WhatsApp, freeing coordinators to focus on mentoring and complex inquiries.',
      'Audit message frequency monthly, keep templates concise, and ensure sensitive account details never leak in automated previews.',
    ],
  },
  {
    id: 'post-04',
    slug: 'cloud-cost-and-uptime-checklist',
    title: 'Balancing Security, Cost & Uptime Across AWS and Azure Workloads',
    excerpt:
      'Practical governance habits for SMB cloud deployments: least-privilege IAM, tagging discipline, backups, and billing alerts.',
    category: 'Cloud & Linux',
    date: 'December 2025',
    readTime: '6 min read',
    image: eng01Img,
    imageAlt: 'Enterprise cloud and Linux server operations center',
    takeaways: [
      'Separate production and training/staging accounts with clear IAM roles.',
      'Configure budget alerts early before runaway compute surprises appear.',
      'Test backup restores quarterly—untested backups are assumptions, not safety nets.',
    ],
    body: [
      'Moving to the cloud speeds up deployment, yet unmanaged resources quietly multiply both attack surface and monthly bills. Disciplined tagging, least-privilege IAM groups, and automated shutdown rules for lab instances pay for themselves immediately.',
      'During project handovers, document architecture diagrams, recovery steps, and credential rotation schedules right alongside the deployment scripts so any incoming admin can operate the stack safely.',
    ],
  },
  {
    id: 'post-05',
    slug: 'running-hands-on-cyber-labs',
    title: 'Why Hands-On Labs Beat Slide Decks When Training 5,000+ Learners',
    excerpt:
      'A repeatable teaching format pairing short concept briefings with realistic Linux, networking, and analytics troubleshooting.',
    category: 'Cybersecurity',
    date: 'November 2025',
    readTime: '5 min read',
    image: eng03Img,
    imageAlt: 'Modern dark cybersecurity and cloud computing training lab',
    takeaways: [
      'Keep theory blocks short and immediately test the concept in a live terminal or dashboard.',
      'Simulate realistic broken configurations so learners practice structured debugging.',
      'End every module with a concise written summary explaining risk and remediation.',
    ],
    body: [
      'Memorizing command flags fades within days; diagnosing a misconfigured service or building a working KPI view sticks for years. That principle shapes every student cohort and corporate workshop we run.',
      'Pairing defensive reasoning with practical execution turns learners from passive note-takers into engineers who can explain both what happened and how to prevent it next time.',
    ],
  },
  {
    id: 'post-06',
    slug: 'internal-systems-before-buying-saas',
    title: 'Mapping Operations Before Rolling Out Six Internal Digital Systems',
    excerpt:
      'Requirement gathering notes from implementing attendance, internship, student, CRM, fee tracking, and messaging tools together.',
    category: 'Automation',
    date: 'October 2025',
    readTime: '5 min read',
    image: eng02Img,
    imageAlt: 'In-house digital operations CRM and automation systems showcase',
    takeaways: [
      'Document every handoff on paper before selecting software or writing scripts.',
      'Keep one clean student/client ID linking attendance, CRM, and fee records.',
      'Roll out in phases with real staff feedback rather than big-bang migrations.',
    ],
    body: [
      'Technology magnifies existing process clarity—or existing confusion. Before introducing new digital portals, sit with coordinators, trainers, and finance staff to observe where duplicate data entry slows them down.',
      'Consistent identifiers across every module unlock instant reporting in Python and Power BI while keeping daily operations calm and predictable.',
    ],
  },
];

export type GalleryCategory =
  | 'All'
  | 'Workshops'
  | 'Security Labs'
  | 'Infrastructure'
  | 'Systems';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  location: string;
  date: string;
  caption: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-01',
    title: 'Hands-On Cybersecurity & Network Defense Session',
    category: 'Workshops',
    location: 'Nashik, Maharashtra',
    date: 'February 2026',
    caption:
      'Evening lab walkthrough covering network segmentation, packet inspection, and cloud security architecture with live terminal exercises.',
    image: galleryWorkshopImg,
    imageAlt: 'Corporate cybersecurity training workshop hall with learners on laptops',
    featured: true,
  },
  {
    id: 'gal-02',
    title: 'Security Monitoring & Incident Analysis Desk',
    category: 'Security Labs',
    location: 'SOC Practice Environment',
    date: 'January 2026',
    caption:
      'Dual-display dark monitoring workstation modeled for log triage, topology tracing, and defensive readiness training.',
    image: gallerySocImg,
    imageAlt: 'Security Operations Center desk with dual dark monitoring screens',
  },
  {
    id: 'gal-03',
    title: 'Linux Server Rack & Cloud Connectivity Corridor',
    category: 'Infrastructure',
    location: 'Production Lab Reference',
    date: 'December 2025',
    caption:
      'Structured rack cabling and hybrid server administration concepts demonstrated across enterprise cloud and Linux deployment engagements.',
    image: galleryCloudImg,
    imageAlt: 'Dark data center corridor with symmetrical matte-black Linux server racks',
  },
  {
    id: 'gal-04',
    title: 'Cloud & Enterprise IT Delivery Operations',
    category: 'Infrastructure',
    location: 'TechnoKraft Services LLP',
    date: 'November 2025',
    caption:
      'Coordinating 30+ team members and 20+ IT, cloud, and business analysis deliverables with structured uptime practices.',
    image: eng01Img,
    imageAlt: 'Enterprise cloud and server delivery environment for TechnoKraft Services LLP',
  },
  {
    id: 'gal-05',
    title: 'In-House CRM, Fee & AI WhatsApp Workflows',
    category: 'Systems',
    location: 'Internal Digital Suite',
    date: 'October 2025',
    caption:
      'Six integrated operational tools built to streamline student management, attendance, internships, CRM, and automated messaging.',
    image: eng02Img,
    imageAlt: 'Internal digital systems and automation workflow overview',
  },
  {
    id: 'gal-06',
    title: 'Data Analytics & Technical Upskilling Lab',
    category: 'Workshops',
    location: 'TechnoKraft Training & Solutions',
    date: 'September 2025',
    caption:
      'Practical project-based cohorts empowering 5,000+ students across Power BI, Python, SQL, networking, and cybersecurity.',
    image: eng03Img,
    imageAlt: 'Modern cybersecurity, cloud computing, and analytics training lab',
  },
];
