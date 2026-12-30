import { type ReactNode, useEffect, useRef } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: 'up' | 'scale';
}

// Single shared IntersectionObserver across all Reveal instances to eliminate
// per-node observer overhead and React re-renders during fast scrolling.
let sharedObserver: IntersectionObserver | null = null;
let reducedMotionCache: boolean | null = null;

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  if (reducedMotionCache === null) {
    reducedMotionCache = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  return reducedMotionCache;
}

function getSharedObserver(): IntersectionObserver {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries, obs) => {
        for (let i = 0; i < entries.length; i++) {
          const entry = entries[i];
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            target.dataset.visible = 'true';
            obs.unobserve(target);
          }
        }
      },
      // Reveal well before entering viewport so scrolling never hits blank gaps
      { rootMargin: '260px 0px 220px 0px', threshold: 0 }
    );
  }
  return sharedObserver;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  variant = 'up',
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      el.dataset.visible = 'true';
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 220) {
      el.dataset.visible = 'true';
      return;
    }

    const obs = getSharedObserver();
    obs.observe(el);
    return () => {
      obs.unobserve(el);
    };
  }, []);

  const clampedDelay = Math.min(Math.max(0, delay), 60);

  return (
    <div
      ref={ref}
      data-visible="false"
      style={clampedDelay > 0 ? { transitionDelay: `${clampedDelay}ms` } : undefined}
      className={`${variant === 'scale' ? 'csume-reveal-scale' : 'csume-reveal'} ${className}`}
    >
      {children}
    </div>
  );
}
