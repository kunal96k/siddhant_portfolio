import {
  ArrowRight,
  Award,
  BookOpen,
  FileText,
  Home,
  ShieldCheck,
  Terminal,
  Users,
} from 'lucide-react';
import { PROFILE } from '../data/siteData';
import { PageHeaderBanner } from './PageHeaderBanner';
import { Reveal } from './Reveal';

const TRAINING_TRACKS = [
  {
    code: '01 · SECURITY',
    title: 'Cybersecurity & Ethical Hacking Foundations',
    topics: [
      'Network defense fundamentals, TCP/IP inspection & hardening',
      'Linux & Windows server security baselines & access controls',
      'Practical vulnerability assessment concepts & reporting workflow',
      'Safe lab-based methodology for defensive & offensive awareness',
    ],
    accent: 'text-[#c4f82a]',
  },
  {
    code: '02 · CLOUD & SERVERS',
    title: 'AWS, Azure & Linux/Windows Administration',
    topics: [
      'Cloud deployment workflows on AWS and Microsoft Azure',
      'Linux shell operations, service configuration & uptime hygiene',
      'Windows Server administration & enterprise networking basics',
      'End-to-end application deployment and monitoring practices',
    ],
    accent: 'text-[#00e5ff]',
  },
  {
    code: '03 · ANALYTICS & BI',
    title: 'Power BI, Python, SQL & Operational Reporting',
    topics: [
      'Interactive Power BI dashboard design for business KPIs',
      'Python scripting with Pandas and Matplotlib for insights',
      'SQL querying for admissions, finance & operations tracking',
      'Structured Excel reporting for executive stakeholders',
    ],
    accent: 'text-[#10b981]',
  },
];

export function TrainingPage({ onOpenResume }: { onOpenResume: () => void }) {
  return (
    <>
      <PageHeaderBanner
        kicker="// CORPORATE & STUDENT ENABLEMENT"
        pageLabel="Training"
        title="Practical training for"
        accentTitle="5,000+ learners."
        subtitle="Hands-on, project-based programs delivered through TechnoKraft Training & Solutions Pvt. Ltd. across cybersecurity, cloud infrastructure, Linux/Windows servers, and data analytics."
        action={
          <a
            href="#/contact"
            className="inline-flex h-[46px] items-center justify-center gap-2 rounded-full bg-[#c4f82a] px-6 font-display text-[13px] font-semibold text-black csume-lime-glow transition-shadow duration-150"
          >
            <span>Book a Workshop</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        }
      />

      <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-14">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            { icon: Users, value: '5,000+', label: 'Students & professionals trained hands-on', color: 'text-[#c4f82a]' },
            { icon: BookOpen, value: '7+ Yrs', label: 'Continuous technical instruction since 2019', color: 'text-[#00e5ff]' },
            { icon: Award, value: 'B2B + Ed', label: 'Corporate upskilling & institutional bootcamps', color: 'text-[#10b981]' },
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <Reveal key={stat.label} delay={idx * 60}>
                <div className="rounded-2xl border border-white/[0.08] bg-[#060806] p-7">
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                  <p className={`mt-4 font-display text-[34px] font-semibold leading-none tracking-[-0.03em] ${stat.color}`}>
                    {stat.value}
                  </p>
                  <p className="mt-2 font-body text-[14px] leading-relaxed text-[#8b95a5]">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-14">
          <p className="csume-terminal-font text-[11px] font-semibold tracking-[0.16em] text-[#c4f82a]">
            // CORE CURRICULUM TRACKS
          </p>
          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {TRAINING_TRACKS.map((track, idx) => (
              <Reveal key={track.code} delay={idx * 70}>
                <article className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#060806] p-8 transition-colors hover:border-[#c4f82a]/35">
                  <p className={`csume-terminal-font text-[11px] font-semibold tracking-[0.16em] ${track.accent}`}>
                    {track.code}
                  </p>
                  <h2 className="mt-3 font-display text-[22px] font-semibold leading-snug text-white">
                    {track.title}
                  </h2>
                  <ul className="mt-5 space-y-2.5 font-body text-[14px] leading-[1.6] text-[#9aa4b2]">
                    {track.topics.map((topic) => (
                      <li key={topic} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c4f82a]" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={100}>
          <div className="mt-14 rounded-2xl border border-[#c4f82a]/25 bg-[linear-gradient(155deg,rgba(196,248,42,0.08)_0%,rgba(6,8,6,0.96)_62%)] p-8 sm:p-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <p className="csume-terminal-font text-[11px] font-semibold tracking-[0.16em] text-[#c4f82a]">
                  // CUSTOM CORPORATE COHORTS
                </p>
                <h2 className="mt-2 font-display text-[26px] font-semibold tracking-[-0.03em] text-white sm:text-[32px]">
                  Need tailored onsite or remote training?
                </h2>
                <p className="mt-2 max-w-xl font-body text-[14.5px] leading-[1.6] text-[#9aa4b2]">
                  Programs are available in Nashik, Maharashtra, onsite across India, or live remotely for engineering, analytics, and IT operations teams.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#/contact"
                  className="inline-flex h-[44px] items-center justify-center gap-2 rounded-full bg-[#c4f82a] px-6 font-display text-[13px] font-semibold text-black csume-lime-glow transition-shadow duration-150"
                >
                  <span>Request Syllabus</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-black/70 px-5 font-display text-[13px] font-medium text-white transition-colors hover:border-[#c4f82a]/50 hover:text-[#c4f82a]"
                >
                  <FileText className="h-4 w-4 text-[#c4f82a]" />
                  <span>View Résumé</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

export function PrivacyPage() {
  return (
    <>
      <PageHeaderBanner
        kicker="// LEGAL · PRIVACY POLICY"
        pageLabel="Privacy"
        title="Privacy Policy &"
        accentTitle="data practices."
        subtitle="Clear summary of how this cyber résumé portfolio handles your browsing session, contact brief inputs, and external links. Last updated: 2026."
      />
      <section className="mx-auto max-w-[920px] px-6 py-16 lg:px-14">
        <div className="space-y-8 rounded-2xl border border-white/[0.08] bg-[#060806] p-8 sm:p-10 font-body text-[15px] leading-[1.7] text-[#9aa4b2]">
          <div>
            <h2 className="font-display text-[20px] font-semibold text-white">1. Zero Advertising Cookies or Tracking Pixels</h2>
            <p className="mt-2">
              This portfolio does not run third-party advertising trackers, behavioral profiling scripts, or invasive cookie banners. Standard browser rendering applies only.
            </p>
          </div>
          <div>
            <h2 className="font-display text-[20px] font-semibold text-white">2. Contact Inquiries</h2>
            <p className="mt-2">
              Submitting the contact form validates your message directly in your browser and provides a convenient email hand-off to{' '}
              <a href={`mailto:${PROFILE.email}`} className="text-[#c4f82a] underline underline-offset-2">
                {PROFILE.email}
              </a>
              . No form submission is silently stored in a third-party database or sold to external parties.
            </p>
          </div>
          <div>
            <h2 className="font-display text-[20px] font-semibold text-white">3. Interactive Console &amp; Simulations</h2>
            <p className="mt-2">
              Commands executed in the interactive terminal modal (such as color themes, package installation bars, ping, nmap, or virtual files) run exclusively inside your local browser memory and reset automatically when the tab closes.
            </p>
          </div>
          <div>
            <h2 className="font-display text-[20px] font-semibold text-white">4. External Links &amp; Contact</h2>
            <p className="mt-2">
              Links to LinkedIn or downloadable résumé PDF files follow their respective privacy policies. For privacy questions, write directly to{' '}
              <a href={`mailto:${PROFILE.email}`} className="text-[#c4f82a] underline underline-offset-2">
                {PROFILE.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function TermsPage() {
  return (
    <>
      <PageHeaderBanner
        kicker="// LEGAL · TERMS OF USE"
        pageLabel="Terms"
        title="Terms of Use &"
        accentTitle="responsible scope."
        subtitle="Guidelines covering portfolio content, simulated security demonstrations, and professional engagement requests. Last updated: 2026."
      />
      <section className="mx-auto max-w-[920px] px-6 py-16 lg:px-14">
        <div className="space-y-8 rounded-2xl border border-white/[0.08] bg-[#060806] p-8 sm:p-10 font-body text-[15px] leading-[1.7] text-[#9aa4b2]">
          <div>
            <h2 className="font-display text-[20px] font-semibold text-white">1. Informational &amp; Portfolio Purpose</h2>
            <p className="mt-2">
              All profiles, case highlights, metrics, and training track descriptions on this website represent Siddhant Dadel’s professional résumé and TechnoKraft experience for informational and inquiry purposes.
            </p>
          </div>
          <div>
            <h2 className="font-display text-[20px] font-semibold text-white">2. Simulated Security Console</h2>
            <p className="mt-2">
              Network, package manager, and shell outputs displayed inside the interactive terminal modal are client-side simulations designed solely to showcase interface craft. No real hosts are scanned, attacked, or modified.
            </p>
          </div>
          <div>
            <h2 className="font-display text-[20px] font-semibold text-white">3. Ethical Security Authorization</h2>
            <p className="mt-2">
              Security assessments, hardening, and training engagements are conducted strictly with documented written authorization and legal scope agreement.
            </p>
          </div>
          <div>
            <h2 className="font-display text-[20px] font-semibold text-white">4. Intellectual Property</h2>
            <p className="mt-2">
              Original portfolio copy, layout, and résumé materials belong to Siddhant Dadel. Do not redistribute or impersonate this profile without written permission.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function NotFoundPage({ onOpenTerminal }: { onOpenTerminal: () => void }) {
  return (
    <section className="mx-auto flex min-h-[75vh] max-w-[900px] flex-col items-center justify-center px-6 py-28 text-center">
      <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#c4f82a]/35 bg-[#c4f82a]/10 text-[#c4f82a]">
        <ShieldCheck className="h-7 w-7" />
      </div>
      <p className="mt-6 csume-terminal-font text-[12px] font-semibold tracking-[0.18em] text-[#c4f82a]">
        // ERROR 404 · ROUTE NOT FOUND
      </p>
      <h1 className="mt-3 font-display text-[40px] font-bold leading-tight tracking-[-0.04em] text-white sm:text-[56px]">
        Access path unavailable.
      </h1>
      <p className="mt-4 max-w-md font-body text-[15px] leading-[1.65] text-[#8b95a5]">
        The page address you opened doesn’t exist in this cyber résumé. Jump back to the homepage or launch the interactive console to explore.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
        <a
          href="#/"
          className="inline-flex h-[46px] items-center justify-center gap-2 rounded-full bg-[#c4f82a] px-6 font-display text-[13.5px] font-semibold text-black csume-lime-glow transition-shadow duration-150"
        >
          <Home className="h-4 w-4" />
          <span>Back to Home</span>
        </a>
        <button
          type="button"
          onClick={onOpenTerminal}
          className="inline-flex h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-[#060806] px-6 csume-terminal-font text-[12px] font-medium text-white transition-colors hover:border-[#c4f82a]/60 hover:text-[#c4f82a]"
        >
          <Terminal className="h-4 w-4 text-[#c4f82a]" />
          <span>Open Terminal</span>
        </button>
      </div>
    </section>
  );
}
