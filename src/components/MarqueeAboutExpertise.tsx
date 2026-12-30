import {
  Clock,
  Cloud,
  GraduationCap,
  Layers,
  Shield,
  SlidersVertical,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import matrixCardImg from '../assets/images/matrix-card.jpg';
import {
  ABOUT_HIGHLIGHTS,
  MARQUEE_ITEMS,
  SERVICES,
  type ServiceItem,
} from '../data/siteData';
import { buildTypingSchedule, splitShellPrompt } from '../utils/typingEngine';
import { Reveal } from './Reveal';

const TERM_STEPS = [
  { kind: 'cmd' as const, text: '$ whoami', pauseBeforeMs: 260, pauseAfterMs: 240 },
  { kind: 'out' as const, text: 'siddhant_dadel // director @ technokraft', pauseBeforeMs: 0, pauseAfterMs: 240 },
  { kind: 'cmd' as const, text: '$ cat ./experience.txt', pauseBeforeMs: 180, pauseAfterMs: 220 },
  { kind: 'out' as const, text: '7+ yrs · 30+ team · 20+ projects · 5,000+ trained', pauseBeforeMs: 0, pauseAfterMs: 180 },
  { kind: 'cmd' as const, text: '$ cat ./skills.txt | head -n 2', pauseBeforeMs: 180, pauseAfterMs: 220 },
  { kind: 'out' as const, text: '[cybersec] [aws] [azure] [linux] [networking]', pauseBeforeMs: 0, pauseAfterMs: 160 },
  { kind: 'out' as const, text: '[python] [sql] [power-bi] [crm] [ai-automation]', pauseBeforeMs: 0, pauseAfterMs: 240 },
];

function ServiceIcon({ icon, className }: { icon: ServiceItem['icon']; className: string }) {
  switch (icon) {
    case 'search':
      return <Shield className={`h-5 w-5 ${className}`} />;
    case 'cloud':
      return <Cloud className={`h-5 w-5 ${className}`} />;
    case 'layers':
      return <Layers className={`h-5 w-5 ${className}`} />;
    case 'clock':
      return <SlidersVertical className={`h-5 w-5 ${className}`} />;
    case 'shield':
      return <Clock className={`h-5 w-5 ${className}`} />;
    case 'sliders':
      return <GraduationCap className={`h-5 w-5 ${className}`} />;
  }
}

export function MarqueeRibbon() {
  const repeatedMarquee = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div
      aria-label="Core security disciplines"
      className="w-full overflow-hidden border-y border-white/[0.08] bg-[#040604] py-4"
    >
      <ul className="animate-csume-marquee items-center will-change-transform">
        {repeatedMarquee.map((item, idx) => (
          <li
            key={`${item}-${idx}`}
            aria-hidden={idx >= MARQUEE_ITEMS.length}
            className="flex shrink-0 items-center"
          >
            <span className="px-6 font-display text-[19px] font-semibold tracking-[-0.02em] text-[#4a5340] sm:text-[20px]">
              {item}
            </span>
            <span className="text-sm font-bold text-[#c4f82a]/65">✦</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AboutSection() {
  const terminalRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const innerLineRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const textRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cursorRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const idleRowRef = useRef<HTMLDivElement | null>(null);
  const idleCursorRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = terminalRef.current;
    if (!el) return;

    let rafId = 0;
    let started = false;
    let cancelled = false;

    const showInstant = () => {
      TERM_STEPS.forEach((step, idx) => {
        const rowEl = rowRefs.current[idx];
        const textEl = textRefs.current[idx];
        const curEl = cursorRefs.current[idx];
        if (rowEl) rowEl.dataset.open = 'true';
        if (textEl) {
          textEl.textContent =
            step.kind === 'cmd' ? splitShellPrompt(step.text).body : step.text;
        }
        if (curEl) curEl.hidden = true;
      });
      if (idleRowRef.current) idleRowRef.current.dataset.open = 'true';
      if (idleCursorRef.current) {
        idleCursorRef.current.hidden = false;
        idleCursorRef.current.dataset.typing = 'false';
      }
    };

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      showInstant();
      return;
    }

    const setActiveCursor = (idx: number | 'idle' | null, isTyping: boolean) => {
      cursorRefs.current.forEach((c, i) => {
        if (!c) return;
        if (idx === i) {
          c.hidden = false;
          c.dataset.typing = isTyping ? 'true' : 'false';
        } else {
          c.hidden = true;
          c.dataset.typing = 'false';
        }
      });
      if (idleCursorRef.current) {
        if (idx === 'idle') {
          idleCursorRef.current.hidden = false;
          idleCursorRef.current.dataset.typing = 'false';
        } else {
          idleCursorRef.current.hidden = true;
        }
      }
    };

    // Build sequential phases driven by a single dt-clamped rAF clock so browser
    // stalls or fast scrolling can NEVER dump multiple lines all at once.
    type Phase =
      | { type: 'open'; idx: number; waitMs: number }
      | {
          type: 'type';
          idx: number;
          events: ReturnType<typeof buildTypingSchedule>['events'];
          eventIdx: number;
          elapsedMs: number;
        }
      | { type: 'enter'; idx: number; waitMs: number }
      | { type: 'out'; idx: number; waitMs: number }
      | { type: 'idle' };

    const queue: Phase[] = [];
    TERM_STEPS.forEach((step, idx) => {
      if (step.kind === 'cmd') {
        const { body } = splitShellPrompt(step.text);
        const schedule = buildTypingSchedule(body, {
          startDelayMs: 0,
          baseMs: 24,
          speedMultiplier: 0.55,
          seed: idx + 11,
        });
        queue.push({ type: 'open', idx, waitMs: idx === 0 ? 75 : 55 });
        queue.push({
          type: 'type',
          idx,
          events: schedule.events,
          eventIdx: 0,
          elapsedMs: 0,
        });
        queue.push({ type: 'enter', idx, waitMs: 95 });
      } else {
        queue.push({ type: 'out', idx, waitMs: Math.min(85, Math.round(step.pauseAfterMs * 0.34)) });
      }
    });
    queue.push({ type: 'idle' });

    const startTyping = () => {
      if (started) return;
      started = true;

      let phaseIdx = 0;
      let phaseElapsed = 0;
      let phaseInitialized = false;
      let lastNow = performance.now();

      const tick = (now: number) => {
        if (cancelled) return;
        // Clamp dt strictly so scroll jank or tab blur never fast-forwards the queue
        const dt = Math.min(48, Math.max(0, now - lastNow));
        lastNow = now;

        const phase = queue[phaseIdx];
        if (!phase) return;

        if (phase.type === 'open') {
          if (!phaseInitialized) {
            phaseInitialized = true;
            const rowEl = rowRefs.current[phase.idx];
            if (rowEl) rowEl.dataset.open = 'true';
            setActiveCursor(phase.idx, false);
          }
          phaseElapsed += dt;
          if (phaseElapsed >= phase.waitMs) {
            phaseIdx += 1;
            phaseElapsed = 0;
            phaseInitialized = false;
          }
        } else if (phase.type === 'type') {
          phase.elapsedMs += dt;
          // Advance at most ONE character per frame for guaranteed smooth human feel
          const nextEv = phase.events[phase.eventIdx];
          if (nextEv && phase.elapsedMs >= nextEv.atMs) {
            const textEl = textRefs.current[phase.idx];
            if (textEl) textEl.textContent = nextEv.textSoFar;
            setActiveCursor(phase.idx, true);
            phase.eventIdx += 1;
          }
          if (phase.eventIdx >= phase.events.length) {
            phaseIdx += 1;
            phaseElapsed = 0;
            phaseInitialized = false;
          }
        } else if (phase.type === 'enter') {
          if (!phaseInitialized) {
            phaseInitialized = true;
            const innerEl = innerLineRefs.current[phase.idx];
            if (innerEl) innerEl.classList.add('csume-cmd-exec');
            setActiveCursor(null, false);
          }
          phaseElapsed += dt;
          if (phaseElapsed >= phase.waitMs) {
            phaseIdx += 1;
            phaseElapsed = 0;
            phaseInitialized = false;
          }
        } else if (phase.type === 'out') {
          if (!phaseInitialized) {
            phaseInitialized = true;
            const rowEl = rowRefs.current[phase.idx];
            const innerEl = innerLineRefs.current[phase.idx];
            if (rowEl) rowEl.dataset.open = 'true';
            if (innerEl) innerEl.classList.add('csume-stdout-in');
          }
          phaseElapsed += dt;
          if (phaseElapsed >= phase.waitMs) {
            phaseIdx += 1;
            phaseElapsed = 0;
            phaseInitialized = false;
          }
        } else if (phase.type === 'idle') {
          if (idleRowRef.current) idleRowRef.current.dataset.open = 'true';
          setActiveCursor('idle', false);
          return;
        }

        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startTyping();
          observer.disconnect();
        }
      },
      { rootMargin: '120px 0px 60px 0px', threshold: 0.05 }
    );
    observer.observe(el);

    return () => {
      cancelled = true;
      observer.disconnect();
      if (rafId !== 0) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* // WHOAMI Section */}
      <section
        id="about"
        className="mx-auto max-w-[1440px] scroll-mt-24 px-6 py-24 lg:px-14 lg:py-32"
      >
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Terminal card (grows height dynamically per line) + matrix rain image */}
          <Reveal className="space-y-6 lg:col-span-5" variant="scale">
            <div
              ref={terminalRef}
              className="overflow-hidden rounded-2xl border border-[#c4f82a]/20 bg-[#050805]"
            >
              <div className="flex items-center gap-3 border-b border-white/[0.08] bg-[#090d09] px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
                </div>
                <span className="csume-terminal-font text-xs text-[#8b95a5]">
                  siddhant@cyber: ~
                </span>
              </div>
              <div className="csume-terminal-font px-6 py-5 text-[13px] leading-[1.75]">
                {TERM_STEPS.map((line, i) => {
                  const parts =
                    line.kind === 'cmd'
                      ? splitShellPrompt(line.text)
                      : { prompt: '', body: line.text };
                  return (
                    <div
                      key={line.text}
                      ref={(el) => {
                        rowRefs.current[i] = el;
                      }}
                      data-open={i === 0 ? 'true' : 'false'}
                      className="csume-term-row"
                    >
                      <div className="csume-term-row-inner">
                        <p
                          ref={(el) => {
                            innerLineRefs.current[i] = el;
                          }}
                          className={`py-[1px] ${
                            line.kind === 'cmd'
                              ? 'font-medium text-[#c4f82a]'
                              : 'text-[#d4dae2]'
                          }`}
                        >
                          {parts.prompt && (
                            <span className="select-none text-[#10b981]">
                              {parts.prompt}
                            </span>
                          )}
                          <span
                            ref={(el) => {
                              textRefs.current[i] = el;
                            }}
                          >
                            {line.kind === 'out' ? parts.body : ''}
                          </span>
                          <span
                            ref={(el) => {
                              cursorRefs.current[i] = el;
                            }}
                            hidden={i !== 0}
                            data-typing="false"
                            aria-hidden="true"
                            className="csume-cursor"
                          />
                        </p>
                      </div>
                    </div>
                  );
                })}
                <div
                  ref={idleRowRef}
                  data-open="false"
                  className="csume-term-row"
                >
                  <div className="csume-term-row-inner">
                    <p className="py-[1px] font-medium text-[#c4f82a]">
                      <span className="select-none text-[#10b981]">$ </span>
                      <span
                        ref={idleCursorRef}
                        hidden
                        data-typing="false"
                        aria-hidden="true"
                        className="csume-cursor"
                      />
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#050805]">
              <img
                src={matrixCardImg}
                alt="Clean emerald and lime cascading binary code stream"
                width={1280}
                height={720}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                className="aspect-[16/9] w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
              />
            </div>
          </Reveal>

          {/* Right: Bio + credentials */}
          <Reveal className="lg:col-span-7" delay={100}>
            <p className="font-mono text-[12px] font-semibold tracking-[0.16em] text-[#c4f82a]">
              // WHOAMI
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-[32px] font-semibold leading-[1.06] tracking-[-0.035em] text-white sm:text-[42px] lg:text-[46px]">
              Security mindset meets real-world IT leadership and execution.
            </h2>
            <p className="mt-6 max-w-2xl font-body text-[15px] leading-[1.7] text-[#8b95a5] sm:text-[16px]">
              I&apos;m Siddhant Dadel — an Ethical Hacker, Security Expert, and
              Director at TechnoKraft Services LLP in Nashik, India. Over 7+
              years, I&apos;ve combined hands-on expertise in cybersecurity,
              cloud infrastructure, Linux &amp; Windows servers, and data
              analytics with end-to-end business operations.
            </p>
            <p className="mt-4 max-w-2xl font-body text-[15px] leading-[1.7] text-[#8b95a5] sm:text-[16px]">
              I&apos;ve led a cross-functional team of 30+ professionals,
              personally delivered 20+ IT and cloud deployment projects, rolled
              out in-house CRM and AI-powered WhatsApp automation systems, and
              trained 5,000+ students and corporate professionals hands-on.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3 sm:gap-0">
              {ABOUT_HIGHLIGHTS.map((item, idx) => (
                <div
                  key={item.title}
                  className={`${
                    idx !== 0 ? 'sm:border-l sm:border-white/10 sm:pl-6' : ''
                  }`}
                >
                  <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-body text-[13px] text-[#8b95a5]">
                    {item.sub}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export function ExpertiseSection({ hideHeader = false }: { hideHeader?: boolean }) {
  return (
    <section
      id="expertise"
      className="mx-auto max-w-[1440px] scroll-mt-24 px-6 py-14 lg:px-14 lg:py-20"
    >
        {!hideHeader && (
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-[12px] font-semibold tracking-[0.16em] text-[#c4f82a]">
                  // WHAT I DO
                </p>
                <h2 className="mt-4 font-display text-[32px] font-semibold leading-[1.06] tracking-[-0.035em] text-white sm:text-[42px]">
                  Cybersecurity, cloud, analytics &amp; IT delivery.
                </h2>
              </div>
              <p className="max-w-sm font-body text-[15px] leading-[1.6] text-[#8b95a5]">
                From Linux server administration and cybersecurity training to
                Power BI dashboards and end-to-end project operations.
              </p>
            </div>
          </Reveal>
        )}

        <div className={`${hideHeader ? 'mt-0' : 'mt-14'} grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3`}>
          {SERVICES.map((service, idx) => (
            <Reveal key={service.title} delay={(idx % 3) * 70}>
              <div
                className={`group h-full rounded-2xl border border-white/[0.08] bg-[#060806] p-8 transition-[border-color,background-color,transform] duration-200 hover:-translate-y-1 hover:bg-[#0a0e0a] ${service.borderHoverClass}`}
              >
                <div className="mb-7 inline-flex h-10 w-10 items-center justify-center">
                  <ServiceIcon icon={service.icon} className={service.colorClass} />
                </div>
                <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-white">
                  {service.title}
                </h3>
                <p className="mt-3 font-body text-[14px] leading-[1.65] text-[#8b95a5]">
                  {service.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
  );
}

export function MarqueeAboutExpertise() {
  return (
    <>
      <MarqueeRibbon />
      <AboutSection />
      <ExpertiseSection />
    </>
  );
}
