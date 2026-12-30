import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';

export function PageHeaderBanner({
  kicker,
  title,
  accentTitle,
  subtitle,
  pageLabel,
  action,
}: {
  kicker: string;
  title: string;
  accentTitle?: string;
  subtitle: string;
  pageLabel: string;
  action?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.08] bg-black pb-12 pt-28 sm:pb-14 sm:pt-32 lg:pb-16 lg:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 csume-hero-backdrop opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c4f82a]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-14">
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <a
            href="#/"
            className="inline-flex items-center gap-2 csume-terminal-font text-[11px] tracking-[0.14em] text-[#8b95a5] transition-colors hover:text-[#c4f82a]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>HOME</span>
            <span className="text-white/25">/</span>
            <span className="text-[#c4f82a]">{pageLabel.toUpperCase()}</span>
          </a>

          <span className="csume-terminal-font text-[10.5px] tracking-[0.14em] text-[#6b7280] sm:text-[11px] sm:tracking-[0.16em]">
            {kicker}
          </span>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-6 sm:mt-7 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h1 className="font-display text-[34px] font-bold leading-[1.04] tracking-[-0.04em] text-white sm:text-[50px] lg:text-[62px]">
              {title}
              {accentTitle && (
                <>
                  {' '}
                  <span className="text-[#c4f82a]">{accentTitle}</span>
                </>
              )}
            </h1>
            <p className="mt-5 max-w-2xl font-body text-[15px] leading-[1.68] text-[#9aa4b2] sm:text-[16px]">
              {subtitle}
            </p>
          </div>

          {action && <div className="shrink-0">{action}</div>}
        </div>
      </div>
    </section>
  );
}
