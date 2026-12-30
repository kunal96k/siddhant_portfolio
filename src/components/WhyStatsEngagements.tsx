import { useState } from 'react';
import { ENGAGEMENTS, MID_STATS, WHY_ITEMS } from '../data/siteData';
import { AnimatedCounter } from './AnimatedCounter';
import { Reveal } from './Reveal';

export function WhyChooseSection() {
  return (
    <section id="why" className="mx-auto max-w-[1440px] scroll-mt-24 px-6 py-16 lg:px-14 lg:py-24">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="font-mono text-[12px] font-semibold tracking-[0.16em] text-[#c4f82a]">
              // WHY CHOOSE ME
            </p>
            <h2 className="mt-4 font-display text-[32px] font-semibold leading-[1.06] tracking-[-0.035em] text-white sm:text-[40px]">
              Hands-on security depth paired with operational leadership.
            </h2>
            <p className="mt-5 max-w-md font-body text-[15px] leading-[1.65] text-[#8b95a5]">
              You get practical Linux, cloud, and cybersecurity execution backed
              by 7+ years running teams, analytics, and IT delivery.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={90} variant="scale">
            <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#060806] sm:grid-cols-2">
              {WHY_ITEMS.map((item, idx) => (
                <div
                  key={item.num}
                  className={`p-8 transition-colors duration-200 hover:bg-[#0a0e0a] sm:p-9 ${
                    idx % 2 === 1 ? 'sm:border-l sm:border-white/[0.08]' : ''
                  } ${
                    idx >= 2
                      ? 'border-t border-white/[0.08]'
                      : idx === 1
                        ? 'border-t border-white/[0.08] sm:border-t-0'
                        : ''
                  }`}
                >
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border font-mono text-[14px] font-semibold ${item.badgeBg} ${item.badgeBorder} ${item.badgeColor}`}
                  >
                    {item.num}
                  </span>
                  <h3 className="mt-6 font-display text-[20px] font-semibold tracking-[-0.02em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 font-body text-[14px] leading-[1.65] text-[#8b95a5]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
  );
}

export function MidStatsBar() {
  return (
    <section className="mx-auto max-w-[1440px] px-6 py-8 lg:px-14">
        <Reveal variant="scale">
          <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#060806] lg:grid-cols-4">
            {MID_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`px-5 py-7 sm:px-9 sm:py-11 ${
                  idx % 2 === 1 ? 'border-l border-white/[0.08]' : ''
                } ${
                  idx >= 2 ? 'border-t border-white/[0.08] lg:border-t-0' : ''
                } ${idx === 2 ? 'lg:border-l lg:border-white/[0.08]' : ''}`}
              >
                <div className="font-display text-[34px] font-semibold leading-none tracking-[-0.04em] sm:text-[48px]">
                  <AnimatedCounter
                    target={stat.target}
                    suffix={stat.suffix}
                    className={stat.numColor}
                    suffixClassName={stat.suffixColor}
                  />
                </div>
                <p className="mt-3 font-body text-[13px] text-[#8b95a5]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
  );
}

const ENGAGEMENT_FILTERS = ['ALL', 'LEADERSHIP', 'AUTOMATION', 'TRAINING'] as const;

export function EngagementsSection({
  showFilters = false,
  hideHeader = false,
}: {
  showFilters?: boolean;
  hideHeader?: boolean;
}) {
  const [filter, setFilter] = useState<(typeof ENGAGEMENT_FILTERS)[number]>('ALL');
  const visible =
    filter === 'ALL'
      ? ENGAGEMENTS
      : ENGAGEMENTS.filter((item) => item.tag === filter);

  return (
    <section
      id="work"
      className="mx-auto max-w-[1440px] scroll-mt-24 overflow-x-clip px-6 pb-20 pt-8 lg:px-14 lg:pb-28"
    >
      {!hideHeader && (
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="font-mono text-[12px] font-semibold tracking-[0.16em] text-[#c4f82a]">
                // SELECTED ENGAGEMENTS
              </p>
              <h2 className="mt-4 font-display text-[32px] font-semibold leading-[1.06] tracking-[-0.035em] text-white sm:text-[42px]">
                Real operations, built &amp; scaled.
              </h2>
            </div>
            <p className="max-w-sm font-body text-[15px] leading-[1.6] text-[#8b95a5]">
              Key highlights from TechnoKraft Services LLP and Training &amp;
              Solutions across delivery, automation, and mentorship.
            </p>
          </div>
        </Reveal>
      )}

      {showFilters && (
        <div
          role="tablist"
          aria-label="Filter engagements by category"
          className={`${hideHeader ? 'mt-2' : 'mt-10'} flex flex-wrap items-center gap-2.5`}
        >
          {ENGAGEMENT_FILTERS.map((tag) => {
            const active = filter === tag;
            return (
              <button
                key={tag}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tag)}
                className={`cursor-pointer rounded-full border px-4 py-2 csume-terminal-font text-[11px] font-semibold tracking-[0.14em] transition-colors duration-150 ${
                  active
                    ? 'border-[#c4f82a] bg-[#c4f82a]/12 text-[#c4f82a]'
                    : 'border-white/[0.12] bg-[#060806] text-[#8b95a5] hover:border-white/25 hover:text-white'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-16 space-y-24 lg:space-y-32">
        {visible.map((eng) => {
          const imgLeft = eng.imagePosition === 'left';
          return (
            <article
              key={eng.index}
                className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14"
              >
                {/* Media Column */}
                <Reveal
                  variant="scale"
                  className={`relative lg:col-span-6 ${
                    imgLeft ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-12 z-0 select-none font-display text-[110px] font-bold leading-none csume-num-outline sm:-top-16 sm:text-[148px] ${
                      imgLeft ? 'left-4' : 'right-4'
                    }`}
                  >
                    {eng.index}
                  </span>

                  <div className="relative z-10 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#060806]">
                    <img
                      src={eng.image}
                      alt={eng.imageAlt}
                      width={1280}
                      height={720}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                    />
                  </div>

                  {/* Floating stat badge */}
                  <div
                    className={`absolute -bottom-6 z-20 min-w-[116px] rounded-xl border bg-[#050805]/96 px-5 py-3.5 ${
                      eng.badgeBorder
                    } ${imgLeft ? 'left-4 sm:-left-3' : 'right-4 sm:-right-3'}`}
                  >
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[#8b95a5]">
                      {eng.badgeLabel}
                    </p>
                    <p className="mt-1 font-display text-[28px] font-semibold leading-none tracking-[-0.03em]">
                      <span className={eng.badgeAccent}>{eng.badgeValue}</span>
                      {eng.badgeSuffix && (
                        <span className="text-[18px] text-white">
                          {eng.badgeSuffix}
                        </span>
                      )}
                    </p>
                  </div>
                </Reveal>

                {/* Copy Column */}
                <Reveal
                  delay={100}
                  className={`pt-4 lg:col-span-6 lg:pt-0 ${
                    imgLeft ? 'lg:order-2 lg:pl-4' : 'lg:order-1 lg:pr-4'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.14em]">
                    <span
                      className={`rounded-full border px-3.5 py-1 font-semibold ${eng.tagClass}`}
                    >
                      {eng.tag}
                    </span>
                    <span className="text-[#8b95a5]">{eng.meta}</span>
                  </div>

                  <h3 className="mt-5 font-display text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-[34px]">
                    {eng.title}
                  </h3>

                  <p className="mt-4 max-w-xl font-body text-[15px] leading-[1.68] text-[#8b95a5]">
                    {eng.description}
                  </p>

                  {/* Metrics Row */}
                  <div className="mt-7 grid max-w-lg grid-cols-3 overflow-hidden rounded-xl border border-white/[0.09] bg-[#060806]">
                    {eng.metrics.map((metric, mIdx) => (
                      <div
                        key={metric.label}
                        className={`px-3 py-3.5 sm:px-5 sm:py-4 ${
                          mIdx !== 0 ? 'border-l border-white/[0.08]' : ''
                        }`}
                      >
                        <div className="font-display text-[18px] font-semibold leading-none text-white sm:text-[22px]">
                          {metric.staticValue !== undefined ? (
                            <span className="tabular-nums">
                              {metric.staticValue}
                            </span>
                          ) : (
                            <AnimatedCounter
                              target={metric.target ?? 0}
                              decimals={metric.decimals ?? 0}
                              prefix={metric.prefix ?? ''}
                              suffix={metric.suffix ?? ''}
                            />
                          )}
                        </div>
                        <p className="mt-1.5 font-body text-[11px] text-[#8b95a5] sm:text-[12px]">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Stack row */}
                  <div className="mt-6 flex flex-wrap items-center gap-2.5">
                    <span className="mr-1 font-mono text-[10px] tracking-[0.14em] text-[#64707d]">
                      STACK
                    </span>
                    {eng.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/12 bg-[#0a0c0a] px-3.5 py-1 font-mono text-[11px] text-[#d4dae2]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>
  );
}

export function WhyStatsEngagements() {
  return (
    <>
      <WhyChooseSection />
      <MidStatsBar />
      <EngagementsSection />
    </>
  );
}
