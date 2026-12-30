import { ArrowUpRight, Linkedin, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { NAV_LINKS, PROFILE } from '../data/siteData';
import { calculateScrollProgress } from '../utils/csumeLogic';
import { parsePageFromHash, type PageId } from '../utils/router';

export function Header({
  activePage,
  onOpenTerminal,
}: {
  activePage: PageId;
  onOpenTerminal: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const scrolledRef = useRef(false);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const pct = calculateScrollProgress(
        y,
        document.documentElement.scrollHeight,
        window.innerHeight
      );
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${(pct / 100).toFixed(4)})`;
      }
      const nextScrolled = y > 24;
      if (nextScrolled !== scrolledRef.current) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }
    };

    const scheduleUpdate = () => {
      if (rafId === 0) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId !== 0) cancelAnimationFrame(rafId);
    };
  }, [activePage]);

  // Close mobile/tablet drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [activePage]);

  // Body scroll lock, Escape close, and lg+ resize close for mobile/tablet drawer
  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 transition-colors duration-200 ${
          mobileOpen
            ? 'z-[100] border-b border-white/[0.08] bg-[#050705]'
            : scrolled
              ? 'z-50 border-b border-white/[0.06] bg-black/92 backdrop-blur-sm'
              : 'z-50 bg-transparent'
        }`}
      >
        {/* Top 3px GPU-composited gradient scroll progress bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none h-[3px] w-full bg-transparent"
        >
          <div
            ref={progressRef}
            style={{ transform: 'scaleX(0)' }}
            className="h-full w-full origin-left bg-gradient-to-r from-[#c4f82a] via-[#10b981] to-[#00e5ff] will-change-transform"
          />
        </div>

        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:gap-4 lg:px-[50px]">
          {/* Brand logo */}
          <a
            href="#/"
            onClick={() => setMobileOpen(false)}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c4f82a] sm:gap-3"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#c4f82a]/35 bg-[#c4f82a]/10 csume-terminal-font text-sm font-bold text-[#c4f82a]">
              &gt;_
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[19px] font-bold tracking-[-0.03em] text-white sm:text-[20px]">
                Siddhant<span className="text-[#c4f82a]">.</span>
              </span>
              <span className="mt-1 csume-terminal-font text-[9px] tracking-[0.2em] text-[#8b95a5]">
                CYBER RÉSUMÉ
              </span>
            </span>
          </a>

          {/* Center pill navigation (desktop lg+ — unchanged) */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 rounded-full border border-white/10 bg-[#050805]/92 px-1.5 py-1.5 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activePage === parsePageFromHash(item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`whitespace-nowrap shrink-0 rounded-full border px-2.5 py-1.5 font-display text-[12.5px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c4f82a] xl:px-3.5 xl:text-[13px] ${
                    isActive
                      ? 'border-[#c4f82a]/45 bg-[#c4f82a]/14 text-[#c4f82a]'
                      : 'border-transparent text-[#8b95a5] hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop lg+ actions (unchanged) */}
          <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
            <button
              type="button"
              onClick={onOpenTerminal}
              title="Open interactive Linux terminal"
              className="inline-flex h-[44px] min-w-[104px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#c4f82a]/35 bg-[#050805]/90 px-5 csume-terminal-font text-[13px] font-semibold text-[#c4f82a] transition-colors duration-150 hover:border-[#c4f82a] hover:bg-[#c4f82a]/10"
            >
              <span>&gt;_</span>
              <span>help</span>
            </button>
            <a
              href="#/contact"
              className="inline-flex h-[44px] min-w-[108px] shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#c4f82a] px-6 font-display text-[13px] font-semibold text-black csume-lime-glow transition-shadow duration-150"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile & md (< lg) Twenty-inspired chamfered CTA + square bordered menu trigger */}
          <div className="flex shrink-0 items-center gap-2.5 lg:hidden">
            <a
              href="#/contact"
              onClick={() => setMobileOpen(false)}
              className="csume-chamfer inline-flex h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-tl-[6px] rounded-tr-[6px] rounded-bl-[6px] bg-[#c4f82a] px-4 csume-terminal-font text-[11px] font-bold uppercase tracking-[0.12em] text-black transition-opacity duration-150 hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c4f82a] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:px-5"
            >
              Hire Me
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-dialog"
              className={`inline-flex h-[40px] w-[40px] shrink-0 cursor-pointer items-center justify-center rounded-[6px] border transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c4f82a] ${
                mobileOpen
                  ? 'border-[#c4f82a]/50 bg-[#0d120b] text-[#c4f82a]'
                  : 'border-white/15 bg-[#0a0d0a]/90 text-white hover:border-white/30 hover:bg-white/[0.06]'
              }`}
            >
              {mobileOpen ? (
                <X className="h-[18px] w-[18px]" strokeWidth={1.9} />
              ) : (
                <Menu className="h-[18px] w-[18px]" strokeWidth={1.9} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & md (< lg) full-screen Twenty-inspired navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="csume-mobile-drawer fixed inset-0 z-[95] flex flex-col overflow-y-auto bg-[#050705] pt-[79px] lg:hidden"
        >
          {/* Subtle brand ambient glow matching obsidian + lime theme */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-[79px] h-[260px] bg-[radial-gradient(ellipse_75%_65%_at_50%_0%,rgba(196,248,42,0.08),transparent_72%)]"
          />

          <div className="relative z-10 mx-auto flex min-h-full w-full max-w-[768px] flex-1 flex-col px-6 pb-7 pt-10 sm:px-10 sm:pt-14">
            {/* Primary uppercase navigation list with dashed dividers */}
            <nav aria-label="Mobile navigation" className="my-auto flex flex-col">
              {NAV_LINKS.map((item, idx) => {
                const isActive = activePage === parsePageFromHash(item.href);
                const isLast = idx === NAV_LINKS.length - 1;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`group flex items-center justify-between py-4 transition-colors duration-150 focus:outline-none focus-visible:text-[#c4f82a] sm:py-5 ${
                      isLast ? '' : 'border-b border-dashed border-white/[0.16]'
                    } ${
                      isActive
                        ? 'text-[#c4f82a]'
                        : 'text-[#e5ebf2] hover:text-[#c4f82a]'
                    }`}
                  >
                    <span className="font-display text-[23px] font-medium uppercase leading-none tracking-[0.06em] sm:text-[29px]">
                      {item.label}
                    </span>
                    <span className="flex items-center gap-2">
                      {isActive ? (
                        <span className="csume-terminal-font text-[10px] font-semibold tracking-[0.16em] text-[#c4f82a]">
                          ACTIVE
                        </span>
                      ) : (
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4 text-[#5e6875] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#c4f82a] sm:h-5 sm:w-5"
                        />
                      )}
                    </span>
                  </a>
                );
              })}
            </nav>

            {/* Bottom-left chamfered outline secondary CTA (mirrors Twenty's LOG IN button) */}
            <div className="mt-10 flex items-center justify-between pt-4">
              <div className="csume-chamfer inline-flex rounded-tl-[5px] rounded-tr-[5px] rounded-bl-[5px] bg-[#c4f82a]/45 p-[1px] transition-colors hover:bg-[#c4f82a]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenTerminal();
                  }}
                  className="csume-chamfer-inner inline-flex h-[38px] cursor-pointer items-center gap-2 rounded-tl-[4px] rounded-tr-[4px] rounded-bl-[4px] bg-[#080c07] px-4 csume-terminal-font text-[11px] font-semibold uppercase tracking-[0.12em] text-[#c4f82a] transition-colors hover:bg-[#10180d]"
                >
                  <span>&gt;_</span>
                  <span>Terminal</span>
                </button>
              </div>
              <span className="csume-terminal-font text-[10px] uppercase tracking-[0.14em] text-[#6d7684]">
                v6.9 · IST
              </span>
            </div>

            {/* Bottom utility strip with vertical dividers (mirrors Twenty's bottom social bar) */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-y-2 border-t border-white/[0.08] pt-5 csume-terminal-font text-[11px] text-[#9aa4b2]">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#c4f82a]"
              >
                <Mail className="h-3.5 w-3.5 text-[#c4f82a]" />
                <span>Email</span>
                <ArrowUpRight className="h-3 w-3 text-[#00e5ff]" />
              </a>
              <span aria-hidden="true" className="text-white/15">|</span>
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#c4f82a]"
              >
                <Phone className="h-3.5 w-3.5 text-[#c4f82a]" />
                <span>Call</span>
                <ArrowUpRight className="h-3 w-3 text-[#00e5ff]" />
              </a>
              <span aria-hidden="true" className="text-white/15">|</span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#c4f82a]"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#00e5ff]" />
                <span className="sr-only sm:not-sr-only">LinkedIn</span>
                <ArrowUpRight className="h-3 w-3 text-[#00e5ff]" />
              </a>
              <span aria-hidden="true" className="text-white/15">|</span>
              <span className="inline-flex items-center gap-1 text-[#7e8794]">
                <MapPin className="h-3 w-3 text-[#10b981]" />
                <span>{PROFILE.locationShort}</span>
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
