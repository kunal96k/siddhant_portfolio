import { ArrowRight, FileText } from 'lucide-react';
import { HERO_STATS, PROFILE } from '../data/siteData';
import { AnimatedCounter } from './AnimatedCounter';
import { CyberHeroCanvas } from './CyberHeroCanvas';

export function Hero({
  ready,
  onOpenResume,
}: {
  ready: boolean;
  onOpenResume: () => void;
}) {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-black pt-[79px] lg:h-screen lg:min-h-[780px] lg:max-h-[960px]"
    >
      {/* Static CSS scan-stripes, subtle 1px grid & ambient depth glows (zero per-frame canvas blit) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 csume-hero-backdrop"
      />

      {/* Live mirrored Matrix-style cascading binary (0/1) waterfall canvas */}
      <CyberHeroCanvas />

      {/* Top/bottom seamless fade + soft left readability scrim so copy stays crisp over dense rain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.48)_0%,rgba(0,0,0,0)_16%,rgba(0,0,0,0)_62%,rgba(0,0,0,0.92)_92%,#000000_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_54%_at_38%_44%,rgba(0,0,0,0.74)_0%,rgba(0,0,0,0.44)_62%,rgba(0,0,0,0)_100%)] lg:bg-[radial-gradient(ellipse_48%_68%_at_22%_50%,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.48)_55%,rgba(0,0,0,0)_100%)]"
      />

      {/* Giant faint outlined PORTFOLIO watermark anchored high like csume-v4 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-6%] top-[4px] z-0 select-none whitespace-nowrap font-display text-[22vw] font-bold leading-none tracking-[0.02em] csume-portfolio-outline xl:text-[282px]"
      >
        PORTFOLIO
      </div>

      {/* Top meta row inside hero matching exact original corners */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] items-start justify-between px-6 pt-3 lg:px-[50px]">
        <div className="csume-terminal-font text-[11px] leading-[1.4] tracking-[0.14em]">
          <p className="font-medium text-[#c4f82a]">{PROFILE.kickerTop}</p>
          <p className="text-[#8b95a5]">{PROFILE.kickerSub}</p>
        </div>

        <div className="hidden items-center gap-2.5 pt-1.5 csume-terminal-font text-[11px] tracking-[0.14em] text-[#8b95a5] sm:flex">
          <span>AVAILABLE FOR ENGAGEMENTS</span>
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#c4f82a] text-[#c4f82a] animate-csume-pulse"
          />
        </div>
      </div>

      {/* Main overlapping 3-layer stage matching csume-v4 geometry */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 pb-8 pt-6 lg:flex-row lg:items-center lg:justify-between lg:px-[80px] lg:pb-0 lg:pt-0">
        {/* Left: headline, copy, CTAs (overlaps cleanly across dark left chest edge) */}
        <div
          data-ready={ready}
          style={{ transitionDelay: '40ms' }}
          className="csume-hero-item relative z-30 w-full lg:max-w-[540px] lg:pb-12 xl:max-w-[660px]"
        >
          <p className="font-script text-[38px] font-bold leading-none text-[#c4f82a] sm:text-[46px]">
            Hello, I&apos;m
          </p>

          <h1 className="mt-2 font-display text-[39px] font-bold leading-[0.92] tracking-[-0.045em] sm:text-[58px] lg:whitespace-nowrap lg:text-[58px] xl:text-[82px]">
            <span className="text-white">{PROFILE.firstName} </span>
            <span className="text-[#c4f82a]">{PROFILE.lastName}</span>
          </h1>

          <div className="mt-4 font-display text-[15px] font-semibold uppercase leading-[1.35] tracking-[0.04em] text-[#c4f82a] sm:mt-5 sm:text-[18px]">
            <p>{PROFILE.roleLine1}</p>
            <p>{PROFILE.roleLine2}</p>
          </div>

          <p className="mt-5 max-w-[420px] font-body text-[15px] leading-[1.65] text-[#9aa4b2]">
            7+ years spanning cybersecurity, cloud infrastructure, Linux servers,
            business analysis, and IT project delivery. Director at TechnoKraft
            leading 30+ professionals, delivering 20+ projects, and training
            5,000+ students.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#/work"
              className="group inline-flex h-[50px] items-center gap-3 whitespace-nowrap rounded-full bg-[#c4f82a] px-7 font-display text-[14px] font-semibold text-black csume-lime-glow transition-shadow duration-150"
            >
              <span>View My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex h-[50px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-black/75 px-6 font-display text-[14px] font-semibold text-white transition-colors duration-150 hover:border-[#c4f82a]/50 hover:text-[#c4f82a]"
            >
              <FileText className="h-4 w-4 text-[#c4f82a]" />
              <span>View Resume</span>
            </button>
          </div>

          <div className="mt-7 flex items-center gap-2.5 csume-terminal-font text-[11px] tracking-[0.14em] text-[#8b95a5]">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#10b981] text-[#10b981] animate-csume-pulse"
            />
            <span>AVAILABLE WORLDWIDE · {PROFILE.locationShort}</span>
          </div>
        </div>

        {/* Center: clean Photoroom portrait sized proportionally to hero height with zero overflow & seamless edge feathering */}
        <div
          data-ready={ready}
          style={{ transitionDelay: '120ms' }}
          className="csume-hero-item relative z-10 mx-auto mt-8 flex w-full max-w-[440px] items-end justify-center sm:max-w-[500px] lg:pointer-events-none lg:absolute lg:bottom-[calc(-6%+30px)] lg:left-[63%] lg:mx-0 lg:mt-0 lg:h-[96%] lg:w-auto lg:max-w-none lg:-translate-x-1/2"
        >
          <img
            src="/assets/aistudio/siddhant-hero-Photoroom_4ae89655.png"
            alt="Siddhant Dadel — Ethical Hacker and Security Expert"
            width={896}
            height={1090}
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%), linear-gradient(to bottom, black 0%, black 58%, transparent 94%)',
              WebkitMaskComposite: 'source-in',
              maskImage:
                'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%), linear-gradient(to bottom, black 0%, black 58%, transparent 94%)',
              maskComposite: 'intersect',
            }}
            className="relative z-10 mx-auto h-auto w-full object-contain object-bottom lg:h-full lg:w-auto lg:max-w-none"
          />
        </div>

        {/* Right: 3 stacked counters right-aligned like csume-v4 */}
        <div
          data-ready={ready}
          style={{ transitionDelay: '200ms' }}
          className="csume-hero-item relative z-20 mt-8 flex flex-row justify-between gap-2 border-t border-white/10 pt-6 sm:gap-4 lg:mt-0 lg:w-[132px] lg:flex-col lg:items-end lg:justify-center lg:gap-0 lg:border-t-0 lg:pb-10 lg:pt-0 xl:w-[180px]"
        >
          {HERO_STATS.map((stat, idx) => (
            <div
              key={stat.line1}
              className={`flex flex-col items-start lg:w-full lg:items-end ${
                idx !== 0 ? 'lg:border-t lg:border-white/10 lg:pt-6' : ''
              } ${idx !== HERO_STATS.length - 1 ? 'lg:pb-6' : ''}`}
            >
              <div
                className={`font-display text-[28px] font-semibold leading-none tracking-[-0.04em] sm:text-[40px] xl:text-[44px] ${stat.colorClass}`}
              >
                <AnimatedCounter
                  target={stat.target}
                  suffix={stat.suffix}
                  enabled={ready}
                  startImmediately={ready}
                  duration={950}
                />
              </div>
              <div className="mt-2 text-left csume-terminal-font text-[10px] leading-[1.35] tracking-[0.16em] text-[#8b95a5] lg:text-right">
                <p>{stat.line1}</p>
                <p>{stat.line2}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hero-wide seamless bottom fade directly above the portrait layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[28%] bg-gradient-to-t from-black via-black/78 to-transparent"
      />

      {/* Bottom scroll to decrypt cue pinned at bottom-left */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-start gap-5 px-6 pb-8 lg:px-[50px]">
        <a
          href="#/about"
          className="group inline-flex items-center gap-3 csume-terminal-font text-[11px] tracking-[0.16em] text-[#8b95a5] transition-colors hover:text-[#c4f82a]"
        >
          <span className="h-px w-8 bg-[#c4f82a]/60 transition-all duration-200 group-hover:w-12 group-hover:bg-[#c4f82a]" />
          <span>SCROLL TO DECRYPT</span>
        </a>
        <span
          aria-hidden="true"
          className="hidden h-1 w-1 rounded-full bg-white/20 sm:inline-block"
        />
        <span className="hidden csume-terminal-font text-[10px] tracking-[0.18em] text-[#6b7280] sm:inline">
          BUILD v6.9
        </span>
      </div>
    </section>
  );
}
