import { useEffect, useRef } from 'react';
import { formatCounterValue } from '../utils/csumeLogic';

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
  suffixClassName?: string;
  startImmediately?: boolean;
  enabled?: boolean;
}

export function AnimatedCounter({
  target,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1000,
  className = '',
  suffixClassName = '',
  startImmediately = false,
  enabled = true,
}: AnimatedCounterProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const numRef = useRef<HTMLSpanElement | null>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    const numEl = numRef.current;
    const containerEl = containerRef.current;
    if (!numEl || !containerEl) return;

    const finalText = formatCounterValue(target, decimals, prefix, '');
    if (completedRef.current) {
      numEl.textContent = finalText;
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || target === 0) {
      completedRef.current = true;
      numEl.textContent = finalText;
      return;
    }

    if (!enabled) {
      numEl.textContent = formatCounterValue(0, decimals, prefix, '');
      return;
    }

    let rafId = 0;
    let running = false;

    const run = () => {
      if (running || completedRef.current) return;
      running = true;
      const startTime = performance.now();
      let lastText = '';

      const step = (now: number) => {
        const progress = Math.max(0, Math.min(1, (now - startTime) / duration));
        // Smooth ease-out-quart curve
        const eased = 1 - Math.pow(1 - progress, 4);
        const nextText = formatCounterValue(target * eased, decimals, prefix, '');
        if (nextText !== lastText) {
          lastText = nextText;
          numEl.textContent = nextText;
        }
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          completedRef.current = true;
          numEl.textContent = finalText;
        }
      };

      rafId = requestAnimationFrame(step);
    };

    if (startImmediately) {
      run();
      return () => {
        if (rafId) cancelAnimationFrame(rafId);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          run();
          observer.disconnect();
        }
      },
      { rootMargin: '120px 0px 120px 0px', threshold: 0.01 }
    );
    observer.observe(containerEl);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, decimals, prefix, duration, startImmediately, enabled]);

  return (
    <span ref={containerRef} className={`tabular-nums ${className}`}>
      <span ref={numRef}>
        {formatCounterValue(startImmediately || !enabled ? 0 : target, decimals, prefix, '')}
      </span>
      {suffix ? <span className={suffixClassName}>{suffix}</span> : null}
    </span>
  );
}
