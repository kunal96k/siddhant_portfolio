/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, FileText, Terminal } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import blogLinuxImg from './assets/images/blog_linux_hardening_1798615876173.jpg';
import blogPowerBiImg from './assets/images/blog_powerbi_analytics_1798615876698.jpg';
import blogWhatsappImg from './assets/images/blog_whatsapp_automation_1798615876661.jpg';
import eng01Img from './assets/images/eng-01.jpg';
import eng02Img from './assets/images/eng-02.jpg';
import eng03Img from './assets/images/eng-03.jpg';
import galleryCloudImg from './assets/images/gallery_cloud_rack_1798615877579.jpg';
import gallerySocImg from './assets/images/gallery_soc_monitoring_1798615875103.jpg';
import galleryWorkshopImg from './assets/images/gallery_workshop_hall_1798615874762.jpg';
import matrixCardImg from './assets/images/matrix-card.jpg';
import {
  ArsenalSection,
  ExperienceSection,
  MethodSection,
} from './components/ArsenalMethodTestimonials';
import {
  BlogPage,
  BlogPreviewSection,
  GalleryPage,
  GalleryPreviewSection,
  ReviewsPage,
  ReviewsPreviewSection,
} from './components/CommunitySections';
import { ContactSection, SiteFooter } from './components/ContactFooter';
import { ContactModal } from './components/ContactModal';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HomeOverview } from './components/HomeOverview';
import { LinuxTerminalModal } from './components/LinuxTerminalModal';
import {
  AboutSection,
  ExpertiseSection,
  MarqueeRibbon,
} from './components/MarqueeAboutExpertise';
import { PageHeaderBanner } from './components/PageHeaderBanner';
import {
  NotFoundPage,
  PrivacyPage,
  TermsPage,
  TrainingPage,
} from './components/PortfolioExtraPages';
import { Preloader } from './components/Preloader';
import { ResumeModal } from './components/ResumeModal';
import { Reveal } from './components/Reveal';
import { NotificationProvider, useNotify } from './components/StatusToast';
import {
  EngagementsSection,
  MidStatsBar,
  WhyChooseSection,
} from './components/WhyStatsEngagements';
import { CONTACT_FAQS } from './data/siteData';
import { parsePageFromHash, type PageId } from './utils/router';
import { getRouteSeoPayload } from './utils/seo';

function shouldSkipPreloader(): boolean {
  if (typeof window === 'undefined') return true;
  const params = new URLSearchParams(window.location.search);
  return (
    params.get('autostart') === '1' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function AppShell() {
  const [preloaderDone, setPreloaderDone] = useState<boolean>(shouldSkipPreloader);
  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window === 'undefined' ? 'home' : parsePageFromHash(window.location.hash)
  );
  const [resumeOpen, setResumeOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const notify = useNotify();

  useEffect(() => {
    // Pre-fetch and decode media assets silently so route switches feel instant
    const urls = [
      matrixCardImg,
      eng01Img,
      eng02Img,
      eng03Img,
      galleryWorkshopImg,
      gallerySocImg,
      galleryCloudImg,
      blogLinuxImg,
      blogPowerBiImg,
      blogWhatsappImg,
    ];
    const imgs = urls.map((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      img.decode?.().catch(() => {
        // Ignore decode abort if unmounted quickly
      });
      return img;
    });
    return () => {
      imgs.length = 0;
    };
  }, []);

  useEffect(() => {
    const syncRoute = () => {
      const next = parsePageFromHash(window.location.hash);
      setActivePage(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  useEffect(() => {
    const baseOrigin =
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1'
        ? undefined
        : `${window.location.origin}${window.location.pathname}`;
    const seo = getRouteSeoPayload(activePage, baseOrigin);
    document.title = seo.title;

    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('name', 'description', seo.description);
    setMeta('name', 'keywords', seo.keywords);
    setMeta('name', 'robots', seo.robots);
    setMeta('name', 'googlebot', seo.robots);
    setMeta('property', 'og:type', seo.ogType);
    setMeta('property', 'og:title', seo.title);
    setMeta('property', 'og:description', seo.description);
    setMeta('property', 'og:url', seo.ogUrl);
    setMeta('property', 'og:image', seo.ogImage);
    setMeta('property', 'og:image:secure_url', seo.ogImageSecureUrl);
    setMeta('name', 'twitter:card', seo.twitterCard);
    setMeta('name', 'twitter:domain', seo.twitterDomain);
    setMeta('name', 'twitter:url', seo.twitterUrl);
    setMeta('name', 'twitter:title', seo.twitterTitle);
    setMeta('name', 'twitter:description', seo.twitterDescription);
    setMeta('name', 'twitter:image', seo.twitterImage);
    setMeta('name', 'twitter:image:src', seo.twitterImage);

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', seo.canonicalUrl);

    let jsonLdScript = document.getElementById('dynamic-seo-jsonld') as HTMLScriptElement | null;
    if (!jsonLdScript) {
      jsonLdScript = document.createElement('script');
      jsonLdScript.id = 'dynamic-seo-jsonld';
      jsonLdScript.type = 'application/ld+json';
      document.head.appendChild(jsonLdScript);
    }
    jsonLdScript.textContent = JSON.stringify(seo.jsonLd);
  }, [activePage]);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return (
          <>
            <Hero ready={preloaderDone} onOpenResume={() => setResumeOpen(true)} />
            <MarqueeRibbon />
            <div className="pt-12">
              <MidStatsBar />
            </div>
            <HomeOverview
              onOpenResume={() => setResumeOpen(true)}
              onOpenContact={() => setContactOpen(true)}
            />
            <ReviewsPreviewSection />
            <BlogPreviewSection />
            <GalleryPreviewSection />
            <ContactSection
              onNotify={notify}
              onOpenResume={() => setResumeOpen(true)}
            />
          </>
        );

      case 'about':
        return (
          <>
            <PageHeaderBanner
              kicker="// WHOAMI · PROFILE DOSSIER"
              pageLabel="About"
              title="Profile, leadership &"
              accentTitle="track record."
              subtitle="Ethical Hacker, Security Expert, and Director at TechnoKraft Services LLP in Nashik, India — combining cybersecurity, cloud infrastructure, analytics, and operational leadership."
              action={
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#c4f82a] px-6 font-display text-[13px] font-semibold text-black csume-lime-glow transition-shadow duration-150"
                >
                  <FileText className="h-4 w-4" />
                  <span>View Full Résumé</span>
                </button>
              }
            />
            <AboutSection />
            <WhyChooseSection />
            <ExperienceSection />
          </>
        );

      case 'expertise':
        return (
          <>
            <PageHeaderBanner
              kicker="// SERVICES & METHODOLOGY"
              pageLabel="Expertise"
              title="Security, cloud, analytics &"
              accentTitle="IT delivery."
              subtitle="Practical infrastructure, hardening, business operations automation, and corporate training executed through a repeatable 5-stage delivery framework."
              action={
                <a
                  href="#/contact"
                  className="inline-flex h-[46px] items-center justify-center gap-2 rounded-full bg-[#c4f82a] px-6 font-display text-[13px] font-semibold text-black csume-lime-glow transition-shadow duration-150"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              }
            />
            <ExpertiseSection hideHeader />
            <MethodSection />
          </>
        );

      case 'work':
        return (
          <>
            <PageHeaderBanner
              kicker="// SELECTED ENGAGEMENTS"
              pageLabel="Work"
              title="Real operations, built &"
              accentTitle="scaled."
              subtitle="Filter key highlights from TechnoKraft Services LLP and TechnoKraft Training & Solutions across team leadership, digital automation, and hands-on training."
              action={
                <a
                  href="#/contact"
                  className="inline-flex h-[46px] items-center justify-center gap-2 rounded-full border border-white/15 bg-[#060806] px-6 font-display text-[13px] font-semibold text-white transition-colors hover:border-[#c4f82a]/50 hover:text-[#c4f82a]"
                >
                  <span>Discuss a Project</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              }
            />
            <div className="pt-10">
              <MidStatsBar />
            </div>
            <EngagementsSection showFilters hideHeader />
          </>
        );

      case 'arsenal':
        return (
          <>
            <PageHeaderBanner
              kicker="// SKILLS, CLOUD & CREDENTIALS"
              pageLabel="Arsenal"
              title="Tools, infrastructure &"
              accentTitle="core skills."
              subtitle="Inspect capabilities spanning cybersecurity, AWS & Microsoft Azure, Linux/Windows servers, Python, SQL, Power BI, and operational leadership."
              action={
                <button
                  type="button"
                  onClick={() => setTerminalOpen(true)}
                  className="inline-flex h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#c4f82a]/40 bg-[#060a06] px-6 csume-terminal-font text-[12px] font-semibold text-[#c4f82a] transition-colors hover:border-[#c4f82a] hover:bg-[#c4f82a]/10"
                >
                  <Terminal className="h-4 w-4" />
                  <span>Open Terminal</span>
                </button>
              }
            />
            <ArsenalSection />
            <section className="mx-auto max-w-[1440px] px-6 pb-20 lg:px-14">
              <Reveal>
                <div className="rounded-2xl border border-white/[0.08] bg-[#060806] p-8 sm:p-10">
                  <p className="csume-terminal-font text-[11px] font-semibold tracking-[0.16em] text-[#c4f82a]">
                    // NEXT STEP
                  </p>
                  <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-center">
                    <div>
                      <h2 className="font-display text-[26px] font-semibold tracking-[-0.03em] text-white sm:text-[32px]">
                        See these skills applied in production.
                      </h2>
                      <p className="mt-2 max-w-xl font-body text-[14.5px] leading-[1.6] text-[#8b95a5]">
                        Review case highlights across team leadership, in-house
                        CRM &amp; AI WhatsApp systems, and 5,000+ trained learners.
                      </p>
                    </div>
                    <a
                      href="#/work"
                      className="inline-flex h-[46px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#c4f82a] px-6 font-display text-[13px] font-semibold text-black csume-lime-glow transition-shadow duration-150"
                    >
                      <span>View Selected Work</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </Reveal>
            </section>
          </>
        );

      case 'contact':
        return (
          <>
            <PageHeaderBanner
              kicker="// DIRECT CHANNEL · NASHIK, INDIA"
              pageLabel="Contact"
              title="Start a conversation"
              accentTitle="today."
              subtitle="Open for cybersecurity consulting, cloud & Linux deployments, analytics dashboards, IT project leadership, and corporate training worldwide."
            />
            <div className="pt-8">
              <ContactSection
                onNotify={notify}
                onOpenResume={() => setResumeOpen(true)}
              />
            </div>
            <section className="mx-auto max-w-[1440px] px-6 pb-20 lg:px-14">
              <Reveal>
                <p className="font-mono text-[12px] font-semibold tracking-[0.16em] text-[#c4f82a]">
                  // COMMON QUESTIONS
                </p>
                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
                  {CONTACT_FAQS.map((faq) => (
                    <div
                      key={faq.q}
                      className="rounded-2xl border border-white/[0.08] bg-[#060806] p-7"
                    >
                      <h3 className="font-display text-[18px] font-semibold leading-snug text-white">
                        {faq.q}
                      </h3>
                      <p className="mt-3 font-body text-[14px] leading-[1.65] text-[#8b95a5]">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </section>
          </>
        );
      case 'reviews':
        return <ReviewsPage />;

      case 'blog':
        return <BlogPage />;

      case 'gallery':
        return <GalleryPage />;

      case 'training':
        return <TrainingPage onOpenResume={() => setResumeOpen(true)} />;

      case 'privacy':
        return <PrivacyPage />;

      case 'terms':
        return <TermsPage />;

      case 'not-found':
        return <NotFoundPage onOpenTerminal={() => setTerminalOpen(true)} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      {!preloaderDone && <Preloader onComplete={handlePreloaderComplete} />}
      <Header
        activePage={activePage}
        onOpenTerminal={() => setTerminalOpen(true)}
      />
      <main key={activePage} className="flex-1">
        {renderPage()}
      </main>
      <SiteFooter activePage={activePage} />

      {/* Floating bottom-right interactive Linux Help Terminal toggle */}
      <button
        type="button"
        onClick={() => setTerminalOpen(true)}
        aria-label="Open interactive Linux help terminal"
        className="fixed bottom-5 right-5 z-[90] inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#c4f82a]/45 bg-[#060a06]/96 px-4 py-3 csume-terminal-font text-[12px] font-medium text-white shadow-[0_12px_36px_rgba(0,0,0,0.85)] transition-colors duration-150 hover:border-[#c4f82a] hover:text-[#c4f82a] sm:bottom-6 sm:right-6"
      >
        <span className="h-2 w-2 rounded-full bg-[#10b981] text-[#10b981] animate-csume-pulse" />
        <Terminal className="h-4 w-4 text-[#c4f82a]" />
        <span className="hidden sm:inline">Terminal</span>
      </button>

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onNotify={notify}
      />

      <LinuxTerminalModal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onOpenResume={() => setResumeOpen(true)}
        onNotify={notify}
      />

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        onNotify={notify}
      />
    </div>
  );
}

export default function App() {
  return (
    <NotificationProvider>
      <AppShell />
    </NotificationProvider>
  );
}
