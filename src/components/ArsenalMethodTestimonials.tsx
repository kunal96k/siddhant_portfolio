import { GraduationCap, Briefcase, MapPin } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ARSENAL_GROUPS,
  EXPERIENCE_TIMELINE,
  METHOD_STEPS,
} from '../data/siteData';
import { buildTypingSchedule, getSpinnerFrame } from '../utils/typingEngine';
import { Reveal } from './Reveal';

export function ArsenalSection() {
  const [selectedTool, setSelectedTool] = useState<{
    name: string;
    note: string;
  } | null>(null);
  const arsenalCmdLineRef = useRef<HTMLParagraphElement | null>(null);
  const arsenalCmdRef = useRef<HTMLSpanElement | null>(null);
  const arsenalCursorRef = useRef<HTMLSpanElement | null>(null);
  const arsenalExecRowRef = useRef<HTMLDivElement | null>(null);
  const arsenalSpinnerRef = useRef<HTMLSpanElement | null>(null);
  const arsenalOutRowRef = useRef<HTMLDivElement | null>(null);
  const arsenalOutRef = useRef<HTMLParagraphElement | null>(null);

  useLayoutEffect(() => {
    const cmdLineEl = arsenalCmdLineRef.current;
    const cmdEl = arsenalCmdRef.current;
    const curEl = arsenalCursorRef.current;
    const execRowEl = arsenalExecRowRef.current;
    const spinEl = arsenalSpinnerRef.current;
    const outRowEl = arsenalOutRowRef.current;
    const outEl = arsenalOutRef.current;
    if (!cmdEl || !curEl || !outEl || !outRowEl || !execRowEl) return;

    const timers: number[] = [];
    const intervals: number[] = [];
    const cmdText = selectedTool
      ? `grep -i "${selectedTool.name}" skills.txt`
      : 'uptime && ls *.txt';

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (cmdLineEl) cmdLineEl.classList.remove('csume-cmd-exec');
    execRowEl.dataset.open = 'false';

    if (!selectedTool || prefersReduced) {
      cmdEl.textContent = cmdText;
      curEl.dataset.typing = 'false';
      outRowEl.dataset.open = 'true';
      outEl.classList.remove('csume-stdout-in');
      return;
    }

    cmdEl.textContent = '';
    outRowEl.dataset.open = 'false';
    outEl.classList.remove('csume-stdout-in');
    curEl.dataset.typing = 'true';

    const schedule = buildTypingSchedule(cmdText, {
      startDelayMs: 60,
      baseMs: 46,
      seed: selectedTool.name.length,
    });

    schedule.events.forEach((ev) => {
      timers.push(
        window.setTimeout(() => {
          cmdEl.textContent = ev.textSoFar;
          curEl.dataset.typing = 'true';
        }, ev.atMs)
      );
    });

    const enterAt = schedule.totalDurationMs + 110;
    const execDurationMs = 420;

    timers.push(
      window.setTimeout(() => {
        if (cmdLineEl) cmdLineEl.classList.add('csume-cmd-exec');
        curEl.dataset.typing = 'false';
        if (spinEl) spinEl.textContent = getSpinnerFrame(0);
        execRowEl.dataset.open = 'true';

        let frame = 0;
        const intervalId = window.setInterval(() => {
          frame += 1;
          if (spinEl) spinEl.textContent = getSpinnerFrame(frame);
        }, 70);
        intervals.push(intervalId);

        timers.push(
          window.setTimeout(() => {
            window.clearInterval(intervalId);
            execRowEl.dataset.open = 'false';
            outRowEl.dataset.open = 'true';
            outEl.classList.add('csume-stdout-in');
          }, execDurationMs)
        );
      }, enterAt)
    );

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      intervals.forEach((id) => window.clearInterval(id));
    };
  }, [selectedTool]);

  return (
    <section
      id="arsenal"
      className="mx-auto max-w-[1440px] scroll-mt-24 px-6 py-16 lg:px-14 lg:py-24"
    >
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Heading + interactive $ uptime terminal */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="font-mono text-[12px] font-semibold tracking-[0.16em] text-[#c4f82a]">
              // THE ARSENAL
            </p>
            <h2 className="mt-4 font-display text-[32px] font-semibold leading-[1.06] tracking-[-0.035em] text-white sm:text-[42px]">
              Tools, cloud &amp; core skills.
            </h2>
            <p className="mt-4 max-w-md font-body text-[15px] leading-[1.65] text-[#8b95a5]">
              Hands-on capabilities spanning cybersecurity, AWS &amp; Azure,
              Linux/Windows servers, analytics, and business leadership. Click
              any skill to inspect.
            </p>

            <div className="mt-8 overflow-hidden rounded-2xl border border-[#c4f82a]/20 bg-[#050805]">
              <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#080c08] px-5 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
                </div>
                <span className="csume-terminal-font text-[11px] text-[#6b7280]">
                  siddhant@cyber:~/arsenal
                </span>
              </div>
              <div className="csume-terminal-font px-5 py-4 text-[12.5px] leading-[1.7]">
                <p ref={arsenalCmdLineRef} className="py-[1px] text-[#c4f82a]">
                  <span className="select-none text-[#10b981]">$ </span>
                  <span ref={arsenalCmdRef}>uptime &amp;&amp; ls *.txt</span>
                  <span
                    ref={arsenalCursorRef}
                    data-typing="false"
                    aria-hidden="true"
                    className="csume-cursor !h-[1em] !w-[6px]"
                  />
                </p>

                <div
                  ref={arsenalExecRowRef}
                  data-open="false"
                  className="csume-term-row"
                >
                  <div className="csume-term-row-inner">
                    <p className="flex items-center gap-2 py-[1px] text-[11.5px] text-[#00e5ff]/85">
                      <span ref={arsenalSpinnerRef} className="inline-block w-3 text-[#c4f82a]">
                        ⠋
                      </span>
                      <span>searching skills.txt...</span>
                    </p>
                  </div>
                </div>

                <div
                  ref={arsenalOutRowRef}
                  data-open="true"
                  className="csume-term-row"
                >
                  <div className="csume-term-row-inner">
                    <p
                      ref={arsenalOutRef}
                      className={
                        selectedTool
                          ? 'pt-1 text-[#10b981]'
                          : 'pt-1 text-[#8b95a5]'
                      }
                    >
                      {selectedTool ? (
                        selectedTool.note
                      ) : (
                        <>
                          up since June 2019 ·{' '}
                          <span className="text-[#10b981]">5,000+ trained</span>
                          <br />
                          <span className="text-[#00e5ff]/80">
                            skills.txt  experience.txt  training.txt  projects.txt
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: 4 tool categories */}
          <div className="space-y-9 lg:col-span-7">
            {ARSENAL_GROUPS.map((group, gIdx) => (
              <Reveal key={group.category} delay={gIdx * 65}>
                <p className="mb-4 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#8b95a5]">
                  {group.category}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((item) => {
                    const isActive = selectedTool?.name === item.name;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => setSelectedTool(isActive ? null : item)}
                        className={`cursor-pointer rounded-xl border px-4 py-2.5 csume-terminal-font text-[12px] transition-[border-color,background-color,color] duration-150 ${
                          group.isCert
                            ? isActive
                              ? 'border-[#c4f82a] bg-[#c4f82a]/15 text-[#c4f82a]'
                              : 'border-[#c4f82a]/35 bg-[#c4f82a]/[0.03] text-[#c4f82a] hover:border-[#c4f82a] hover:bg-[#c4f82a]/10'
                            : isActive
                              ? 'border-[#c4f82a] bg-[#c4f82a]/10 text-[#c4f82a]'
                              : 'border-white/[0.12] bg-[#080a08] text-white hover:border-[#c4f82a]/45 hover:text-[#c4f82a]'
                        }`}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
  );
}

export function MethodSection() {
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-step-idx'));
            if (!Number.isNaN(idx)) setActiveStepIdx(idx);
          }
        });
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: 0.1 }
    );

    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="method" className="mx-auto max-w-[1440px] scroll-mt-24 px-6 py-16 lg:px-14 lg:py-24">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="font-mono text-[12px] font-semibold tracking-[0.16em] text-[#c4f82a]">
              // HOW I WORK
            </p>
            <h2 className="mt-4 font-display text-[32px] font-semibold leading-[1.06] tracking-[-0.035em] text-white sm:text-[42px]">
              Discover. Architect. Execute. Analyze. Enable.
            </h2>
            <p className="mt-4 max-w-md font-body text-[15px] leading-[1.65] text-[#8b95a5]">
              A structured execution model that turns complex requirements into
              secure infrastructure, automated systems, and trained teams.
            </p>
          </Reveal>

          <div className="space-y-4 lg:col-span-7">
            {METHOD_STEPS.map((step, idx) => {
              const isActive = activeStepIdx === idx;
              return (
                <Reveal key={step.code} delay={idx * 45}>
                  <div
                    data-step-idx={idx}
                    ref={(el) => {
                      stepRefs.current[idx] = el;
                    }}
                    onMouseEnter={() => setActiveStepIdx(idx)}
                    className={`rounded-2xl border p-7 transition-[border-color,background-color,transform] duration-250 ease-out sm:p-8 ${
                      isActive
                        ? 'border-[#c4f82a]/55 bg-[#090d07]'
                        : 'border-white/[0.08] bg-[#060806] hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 csume-terminal-font text-[11px] font-semibold tracking-[0.14em]">
                      <span
                        className={`transition-colors duration-200 ${
                          isActive ? 'text-[#c4f82a]' : 'text-[#00e5ff]'
                        }`}
                      >
                        {step.code}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full transition-[background-color,box-shadow,transform] duration-200 ${
                          isActive
                            ? 'scale-110 bg-[#c4f82a] shadow-[0_0_10px_#c4f82a]'
                            : 'scale-100 bg-white/20'
                        }`}
                      />
                    </div>
                    <h3 className="mt-3 font-display text-[22px] font-semibold tracking-[-0.02em] text-white sm:text-[24px]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 max-w-xl font-body text-[14px] leading-[1.65] text-[#8b95a5] sm:text-[15px]">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
  );
}

export function ExperienceSection() {
  const featuredExp = EXPERIENCE_TIMELINE.find((e) => e.featured) ?? EXPERIENCE_TIMELINE[0];
  const secondaryExp = EXPERIENCE_TIMELINE.filter((e) => e !== featuredExp);

  return (
    <section id="experience" className="mx-auto max-w-[1440px] scroll-mt-24 px-6 py-16 lg:px-14 lg:py-24">
        <Reveal>
          <div className="max-w-xl">
            <p className="font-mono text-[12px] font-semibold tracking-[0.16em] text-[#c4f82a]">
              // EXPERIENCE &amp; EDUCATION
            </p>
            <h2 className="mt-4 font-display text-[32px] font-semibold leading-[1.06] tracking-[-0.035em] text-white sm:text-[42px]">
              Built at TechnoKraft. Verified in the field.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Featured primary role */}
          <Reveal className="lg:col-span-6" variant="scale">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#060806] p-8 sm:p-11">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#c4f82a]/10 blur-3xl"
              />
              <div className="relative z-10">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#c4f82a]/35 bg-[#c4f82a]/10 text-[#c4f82a]">
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <span className="csume-terminal-font text-[11px] font-semibold tracking-[0.14em] text-[#c4f82a]">
                    {featuredExp.period}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-[26px] font-semibold tracking-[-0.02em] text-white sm:text-[30px]">
                  {featuredExp.role}
                </h3>
                <p className="mt-1 flex flex-wrap items-center gap-2 font-body text-[14px] text-[#00e5ff]">
                  <span>{featuredExp.org}</span>
                  <span className="text-white/25">·</span>
                  <span className="inline-flex items-center gap-1 text-[#8b95a5]">
                    <MapPin className="h-3.5 w-3.5" />
                    {featuredExp.location}
                  </span>
                </p>

                <ul className="mt-6 space-y-3 font-body text-[14.5px] leading-[1.6] text-[#c9d1d9]">
                  {featuredExp.highlights.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c4f82a]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Right stacked trainer role + education */}
          <div className="grid grid-cols-1 gap-5 lg:col-span-6">
            {secondaryExp.map((item, idx) => (
              <Reveal key={item.role} delay={(idx + 1) * 80} variant="scale">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#060806] p-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#00e5ff]/35 bg-[#00e5ff]/10 text-[#00e5ff]">
                        {idx === 0 ? (
                          <Briefcase className="h-4 w-4" />
                        ) : (
                          <GraduationCap className="h-4 w-4" />
                        )}
                      </span>
                      <span className="csume-terminal-font text-[11px] font-semibold tracking-[0.14em] text-[#00e5ff]">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-[21px] font-semibold tracking-[-0.02em] text-white">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-[13px] text-[#8b95a5]">
                      {item.org} · {item.location}
                    </p>

                    <ul className="mt-4 space-y-2 text-[14px] leading-[1.6] text-[#c9d1d9]">
                      {item.highlights.map((pt) => (
                        <li key={pt} className="flex gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10b981]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
  );
}

export function ArsenalMethodTestimonials() {
  return (
    <>
      <ArsenalSection />
      <MethodSection />
      <ExperienceSection />
    </>
  );
}
