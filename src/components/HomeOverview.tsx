import { ArrowRight, FileText, Mail } from 'lucide-react';
import { HOME_DESTINATIONS } from '../data/siteData';
import { Reveal } from './Reveal';

export function HomeOverview({
  onOpenResume,
  onOpenContact,
}: {
  onOpenResume: () => void;
  onOpenContact?: () => void;
}) {
  return (
    <section
      id="home-overview"
      className="mx-auto max-w-[1440px] scroll-mt-24 px-6 py-20 lg:px-14 lg:py-24"
    >
      <Reveal>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[12px] font-semibold tracking-[0.16em] text-[#c4f82a]">
              // EXPLORE THE DOSSIER
            </p>
            <h2 className="mt-4 font-display text-[32px] font-semibold leading-[1.06] tracking-[-0.035em] text-white sm:text-[42px]">
              Dedicated pages for every chapter of the résumé.
            </h2>
          </div>
          <p className="max-w-sm font-body text-[15px] leading-[1.6] text-[#8b95a5]">
            Navigate straight to leadership history, services, engagements,
            technical stack, or direct inquiries.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {HOME_DESTINATIONS.map((item, idx) => (
          <Reveal key={item.href} delay={(idx % 3) * 60}>
            <a
              href={item.href}
              className="group flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#060806] p-8 transition-[border-color,background-color] duration-200 hover:border-[#c4f82a]/40 hover:bg-[#0a0e0a]"
            >
              <div>
                <p
                  className={`csume-terminal-font text-[11px] font-semibold tracking-[0.16em] ${item.accentClass}`}
                >
                  {item.code}
                </p>
                <h3 className="mt-4 font-display text-[22px] font-semibold tracking-[-0.025em] text-white">
                  {item.title}
                </h3>
                <p className="mt-3 font-body text-[14px] leading-[1.65] text-[#8b95a5]">
                  {item.description}
                </p>
              </div>

              <div className="mt-7 inline-flex items-center gap-2 font-display text-[13px] font-semibold text-white transition-colors group-hover:text-[#c4f82a]">
                <span>{item.cta}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
              </div>
            </a>
          </Reveal>
        ))}

        {/* Quick-action résumé & direct contact card rounding out the grid cleanly on md & lg */}
        <Reveal delay={120} className="md:col-span-2 lg:col-span-1">
          <div className="flex h-full flex-col justify-between rounded-2xl border border-[#c4f82a]/25 bg-[linear-gradient(155deg,rgba(196,248,42,0.08)_0%,rgba(6,8,6,0.96)_62%)] p-6 sm:p-8">
            <div>
              <p className="csume-terminal-font text-[11px] font-semibold tracking-[0.16em] text-[#c4f82a]">
                // QUICK ACTIONS
              </p>
              <h3 className="mt-4 font-display text-[22px] font-semibold tracking-[-0.025em] text-white">
                Ready to collaborate or hire?
              </h3>
              <p className="mt-3 font-body text-[14px] leading-[1.65] text-[#9aa4b2]">
                Inspect the verified PDF résumé or open a direct engagement brief
                for consulting, cloud deployment, or corporate training.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {onOpenContact ? (
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex h-[42px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#c4f82a] px-5 font-display text-[13px] font-semibold text-black csume-lime-glow transition-shadow duration-150"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Quick Contact</span>
                </button>
              ) : (
                <a
                  href="#/contact"
                  className="inline-flex h-[42px] items-center justify-center gap-2 rounded-full bg-[#c4f82a] px-5 font-display text-[13px] font-semibold text-black csume-lime-glow transition-shadow duration-150"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Contact Me</span>
                </a>
              )}
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex h-[42px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-black/70 px-5 font-display text-[13px] font-medium text-white transition-colors hover:border-[#c4f82a]/50 hover:text-[#c4f82a]"
              >
                <FileText className="h-3.5 w-3.5 text-[#c4f82a]" />
                <span>PDF Résumé</span>
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
