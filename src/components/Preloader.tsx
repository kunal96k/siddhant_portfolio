import { useEffect, useRef } from 'react';
import {
  buildTypingSchedule,
  getBootPhaseLabel,
  getSpinnerFrame,
} from '../utils/typingEngine';

interface BootRow {
  id: string;
  kind: 'header' | 'cmd' | 'out';
  prompt?: string;
  text: string;
  execText?: string;
  execDurationMs?: number;
  className: string;
  targetProgress: number;
  pauseBeforeMs: number;
  pauseAfterMs: number;
}

const BOOT_ROWS: BootRow[] = [
  {
    id: 'hdr',
    kind: 'header',
    text: 'root@siddhant:~#',
    className: 'text-[#c4f82a]',
    targetProgress: 0.08,
    pauseBeforeMs: 0,
    pauseAfterMs: 220,
  },
  {
    id: 'ssh',
    kind: 'cmd',
    prompt: '$ ',
    text: 'ssh siddhant@cyber',
    execText: 'verifying ed25519 key...',
    execDurationMs: 560,
    className: 'text-[#c4f82a]',
    targetProgress: 0.34,
    pauseBeforeMs: 140,
    pauseAfterMs: 160,
  },
  {
    id: 'key',
    kind: 'out',
    text: '> key accepted',
    className: 'text-[#8b95a5]',
    targetProgress: 0.45,
    pauseBeforeMs: 0,
    pauseAfterMs: 260,
  },
  {
    id: 'sudo',
    kind: 'cmd',
    prompt: '$ ',
    text: 'sudo ./load_profile',
    execText: 'loading cyber résumé...',
    execDurationMs: 640,
    className: 'text-[#c4f82a]',
    targetProgress: 0.86,
    pauseBeforeMs: 160,
    pauseAfterMs: 160,
  },
  {
    id: 'eng',
    kind: 'out',
    text: '> 5,000+ trained · 30+ team',
    className: 'text-[#8b95a5]',
    targetProgress: 1,
    pauseBeforeMs: 0,
    pauseAfterMs: 680,
  },
];

const INTRO_DURATION_MS = 780;

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const introRef = useRef<HTMLDivElement | null>(null);
  const cliRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const pctRef = useRef<HTMLSpanElement | null>(null);
  const statusRef = useRef<HTMLSpanElement | null>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const innerLineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cursorRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const execRowRef = useRef<HTMLDivElement | null>(null);
  const execSpinnerRef = useRef<HTMLSpanElement | null>(null);
  const execTextRef = useRef<HTMLSpanElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const intervalsRef = useRef<number[]>([]);
  const finishedRef = useRef(false);
  const currentProgressRef = useRef(0);
  const targetProgressRef = useRef(0);

  useEffect(() => {
    let rafId = 0;
    let lastPct = -1;
    let lastPhase = '';
    let lastFrameTime = performance.now();
    let granted = false;
    finishedRef.current = false;
    currentProgressRef.current = 0;
    targetProgressRef.current = 0;

    if (overlayRef.current) {
      overlayRef.current.dataset.leaving = 'false';
      overlayRef.current.dataset.granted = 'false';
    }
    if (introRef.current) {
      introRef.current.hidden = false;
    }
    if (cliRef.current) {
      cliRef.current.style.opacity = '0';
      cliRef.current.style.pointerEvents = 'none';
    }
    if (barRef.current) {
      barRef.current.style.transform = 'scaleX(0)';
    }
    if (pctRef.current) {
      pctRef.current.textContent = '0%';
    }
    if (statusRef.current) {
      statusRef.current.textContent = 'CONNECTING';
      statusRef.current.classList.remove('text-[#00e5ff]', 'csume-granted-flash');
      statusRef.current.classList.add('text-[#8b95a5]');
    }

    BOOT_ROWS.forEach((row, idx) => {
      const rowEl = rowRefs.current[idx];
      const textEl = textRefs.current[idx];
      const curEl = cursorRefs.current[idx];
      const innerEl = innerLineRefs.current[idx];
      if (rowEl) rowEl.dataset.open = 'false';
      if (innerEl) innerEl.classList.remove('csume-cmd-exec', 'csume-stdout-in');
      if (textEl) textEl.textContent = row.kind === 'cmd' ? '' : row.text;
      if (curEl) {
        curEl.hidden = true;
        curEl.dataset.typing = 'false';
      }
    });

    if (execRowRef.current) {
      execRowRef.current.dataset.open = 'false';
    }

    const clearAllTimers = () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
      intervalsRef.current.forEach((id) => window.clearInterval(id));
      intervalsRef.current = [];
    };

    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timersRef.current.push(id);
      return id;
    };

    const setActiveCursor = (rowIdx: number | null, isTyping: boolean) => {
      cursorRefs.current.forEach((el, idx) => {
        if (!el) return;
        if (rowIdx === idx) {
          el.hidden = false;
          el.dataset.typing = isTyping ? 'true' : 'false';
        } else {
          el.hidden = true;
          el.dataset.typing = 'false';
        }
      });
    };

    const setGrantedState = () => {
      if (granted) return;
      granted = true;
      if (overlayRef.current) {
        overlayRef.current.dataset.granted = 'true';
      }
      if (statusRef.current) {
        statusRef.current.textContent = 'ACCESS GRANTED';
        statusRef.current.classList.remove('text-[#8b95a5]');
        statusRef.current.classList.add('text-[#00e5ff]', 'csume-granted-flash');
      }
      lastPhase = 'ACCESS GRANTED';
    };

    const startSpinner = (label: string, durationMs: number) => {
      if (execTextRef.current) execTextRef.current.textContent = label;
      if (execSpinnerRef.current) execSpinnerRef.current.textContent = getSpinnerFrame(0);
      if (execRowRef.current) execRowRef.current.dataset.open = 'true';

      let frame = 0;
      const intervalId = window.setInterval(() => {
        frame += 1;
        if (execSpinnerRef.current) {
          execSpinnerRef.current.textContent = getSpinnerFrame(frame);
        }
      }, 72);
      intervalsRef.current.push(intervalId);

      schedule(() => {
        window.clearInterval(intervalId);
        if (execRowRef.current) execRowRef.current.dataset.open = 'false';
      }, durationMs);
    };

    const exit = (delayMs: number) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      clearAllTimers();
      if (overlayRef.current) {
        overlayRef.current.dataset.leaving = 'true';
      }
      schedule(onComplete, delayMs);
    };

    // Smooth GPU scaleX interpolation for the razor 2px progress bar
    const animateBar = (now: number) => {
      const dt = Math.min(48, Math.max(0, now - lastFrameTime));
      lastFrameTime = now;
      const lerp = 1 - Math.exp(-dt * 0.0085);
      const next =
        currentProgressRef.current +
        (targetProgressRef.current - currentProgressRef.current) * lerp;
      currentProgressRef.current =
        Math.abs(targetProgressRef.current - next) < 0.001
          ? targetProgressRef.current
          : next;

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${currentProgressRef.current.toFixed(4)})`;
      }

      const pct = Math.round(currentProgressRef.current * 100);
      if (pct !== lastPct) {
        lastPct = pct;
        if (pctRef.current) {
          pctRef.current.textContent = `${pct}%`;
        }
      }

      if (!granted) {
        const phase = getBootPhaseLabel(currentProgressRef.current, false);
        if (phase !== lastPhase && phase !== 'ACCESS GRANTED') {
          lastPhase = phase;
          if (statusRef.current) {
            statusRef.current.textContent = phase;
          }
        }
      }

      if (!finishedRef.current || currentProgressRef.current < 1) {
        rafId = requestAnimationFrame(animateBar);
      }
    };
    rafId = requestAnimationFrame(animateBar);

    // Phase 0 -> Phase 1: Transition from minimal >_ CSume mark into live CLI
    schedule(() => {
      if (introRef.current) introRef.current.hidden = true;
      if (cliRef.current) {
        cliRef.current.style.opacity = '1';
        cliRef.current.style.pointerEvents = 'auto';
      }
    }, INTRO_DURATION_MS);

    let cursorMs = INTRO_DURATION_MS + 40;

    BOOT_ROWS.forEach((row, idx) => {
      const stepStart = cursorMs;

      if (row.kind === 'header') {
        schedule(() => {
          const rowEl = rowRefs.current[idx];
          if (rowEl) rowEl.dataset.open = 'true';
          targetProgressRef.current = Math.max(targetProgressRef.current, row.targetProgress);
        }, stepStart);
        cursorMs = stepStart + row.pauseAfterMs;
      } else if (row.kind === 'cmd') {
        // Dynamically grow terminal height by 1 row as new prompt opens
        schedule(() => {
          const rowEl = rowRefs.current[idx];
          if (rowEl) rowEl.dataset.open = 'true';
          setActiveCursor(idx, false);
        }, stepStart);

        const typingStart = stepStart + row.pauseBeforeMs;
        const scheduleData = buildTypingSchedule(row.text, {
          startDelayMs: typingStart,
          baseMs: 68,
          seed: idx + 5,
        });

        const baseProgress = idx === 0 ? 0.08 : BOOT_ROWS[idx - 1].targetProgress;
        const span = row.targetProgress - baseProgress;

        scheduleData.events.forEach((ev, charIdx) => {
          const ratio = (charIdx + 1) / scheduleData.events.length;
          schedule(() => {
            const textEl = textRefs.current[idx];
            if (textEl) textEl.textContent = ev.textSoFar;
            setActiveCursor(idx, true);
            targetProgressRef.current = Math.max(
              targetProgressRef.current,
              baseProgress + span * ratio * 0.72
            );
          }, ev.atMs);
        });

        // Simulate pressing Enter: subtle exec flash, hide cursor, spin exec indicator
        const enterAt = scheduleData.totalDurationMs + 140;
        const execMs = row.execDurationMs ?? 480;
        schedule(() => {
          const innerEl = innerLineRefs.current[idx];
          if (innerEl) innerEl.classList.add('csume-cmd-exec');
          setActiveCursor(null, false);
          if (row.execText) {
            startSpinner(row.execText, execMs);
          }
          targetProgressRef.current = Math.max(
            targetProgressRef.current,
            row.targetProgress
          );
        }, enterAt);

        cursorMs = enterAt + execMs + row.pauseAfterMs;
      } else {
        // Stdout row expands smoothly right after execution finishes
        const showAt = stepStart + row.pauseBeforeMs;
        schedule(() => {
          const rowEl = rowRefs.current[idx];
          const innerEl = innerLineRefs.current[idx];
          if (rowEl) rowEl.dataset.open = 'true';
          if (innerEl) innerEl.classList.add('csume-stdout-in');
          targetProgressRef.current = Math.max(
            targetProgressRef.current,
            row.targetProgress
          );

          if (idx === BOOT_ROWS.length - 1) {
            currentProgressRef.current = 1;
            if (barRef.current) barRef.current.style.transform = 'scaleX(1)';
            if (pctRef.current) pctRef.current.textContent = '100%';
            setGrantedState();
          }
        }, showAt);

        cursorMs = showAt + row.pauseAfterMs;
      }
    });

    // Exit cleanly after ACCESS GRANTED hold
    schedule(() => {
      targetProgressRef.current = 1;
      currentProgressRef.current = 1;
      if (barRef.current) barRef.current.style.transform = 'scaleX(1)';
      if (pctRef.current) pctRef.current.textContent = '100%';
      setGrantedState();
      exit(460);
    }, cursorMs);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        targetProgressRef.current = 1;
        currentProgressRef.current = 1;
        if (barRef.current) barRef.current.style.transform = 'scaleX(1)';
        if (pctRef.current) pctRef.current.textContent = '100%';
        setGrantedState();
        exit(280);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      cancelAnimationFrame(rafId);
      clearAllTimers();
    };
  }, [onComplete]);

  const handleSkip = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    intervalsRef.current.forEach((id) => window.clearInterval(id));
    intervalsRef.current = [];
    if (introRef.current) introRef.current.hidden = true;
    if (cliRef.current) cliRef.current.style.opacity = '1';
    if (barRef.current) barRef.current.style.transform = 'scaleX(1)';
    if (pctRef.current) pctRef.current.textContent = '100%';
    if (statusRef.current) {
      statusRef.current.textContent = 'ACCESS GRANTED';
      statusRef.current.classList.remove('text-[#8b95a5]');
      statusRef.current.classList.add('text-[#00e5ff]', 'csume-granted-flash');
    }
    if (overlayRef.current) {
      overlayRef.current.dataset.granted = 'true';
      overlayRef.current.dataset.leaving = 'true';
    }
    const id = window.setTimeout(onComplete, 280);
    timersRef.current.push(id);
  };

  return (
    <div
      ref={overlayRef}
      data-leaving="false"
      data-granted="false"
      onClick={handleSkip}
      role="status"
      aria-label="Loading Siddhant Dadel portfolio"
      className="csume-preloader fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-black px-6"
    >
      {/* Brief original-style >_ Siddhant intro mark */}
      <div
        ref={introRef}
        className="csume-brand-intro pointer-events-none flex flex-col items-center gap-3"
      >
        <span className="csume-terminal-font text-[44px] font-bold leading-none text-[#c4f82a]">
          &gt;_
        </span>
        <span className="font-display text-[28px] font-bold tracking-[-0.03em] text-white">
          Siddhant<span className="text-[#c4f82a]">.</span>
        </span>
      </div>

      {/* Minimal authentic borderless CLI that expands dynamically line by line */}
      <div
        ref={cliRef}
        style={{ opacity: 0 }}
        className="csume-preloader-cli absolute w-full max-w-[320px] sm:max-w-[340px]"
      >
        <div className="csume-terminal-font text-[13px] leading-[1.7] tracking-[-0.01em]">
          {BOOT_ROWS.map((row, idx) => (
            <div
              key={row.id}
              ref={(el) => {
                rowRefs.current[idx] = el;
              }}
              data-open="false"
              className="csume-term-row"
            >
              <div className="csume-term-row-inner">
                <div
                  ref={(el) => {
                    innerLineRefs.current[idx] = el;
                  }}
                  className={`py-[1px] ${row.className}`}
                >
                  {row.prompt && (
                    <span className="select-none text-[#c4f82a]">{row.prompt}</span>
                  )}
                  <span
                    ref={(el) => {
                      textRefs.current[idx] = el;
                    }}
                  >
                    {row.kind === 'cmd' ? '' : row.text}
                  </span>
                  <span
                    ref={(el) => {
                      cursorRefs.current[idx] = el;
                    }}
                    hidden
                    data-typing="false"
                    aria-hidden="true"
                    className="csume-cursor"
                  />
                </div>
              </div>
            </div>
          ))}

          {/* Transient live command execution row (expands & collapses smoothly) */}
          <div
            ref={execRowRef}
            data-open="false"
            className="csume-term-row"
          >
            <div className="csume-term-row-inner">
              <div className="flex items-center gap-2 py-[1px] text-[12px] text-[#00e5ff]/85">
                <span ref={execSpinnerRef} className="inline-block w-3 text-[#c4f82a]">
                  ⠋
                </span>
                <span ref={execTextRef}>verifying...</span>
              </div>
            </div>
          </div>
        </div>

        {/* Hairline 2px lime -> cyan progress track matching original */}
        <div className="mt-3.5 h-[2px] w-full overflow-hidden bg-white/15">
          <div
            ref={barRef}
            style={{ transform: 'scaleX(0)' }}
            className="h-full w-full origin-left bg-gradient-to-r from-[#c4f82a] via-[#10b981] to-[#00e5ff] will-change-transform"
          />
        </div>

        <div className="csume-terminal-font mt-2.5 flex items-center justify-between text-[11px] tracking-[0.06em]">
          <span
            ref={statusRef}
            className="text-[#8b95a5] transition-colors duration-200"
          >
            CONNECTING
          </span>
          <span ref={pctRef} className="tabular-nums text-[#8b95a5]">
            0%
          </span>
        </div>
      </div>

      {/* Subtle bottom skip cue */}
      <p className="csume-terminal-font pointer-events-none fixed bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] tracking-[0.14em] text-[#4b5563]">
        CLICK OR PRESS ESC TO SKIP
      </p>
    </div>
  );
}
