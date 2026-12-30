import { Terminal, X } from 'lucide-react';
import {
  type FormEvent,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { PROFILE } from '../data/siteData';
import {
  DEFAULT_TERMINAL_THEME,
  executeTerminalCommand,
  formatPrompt,
  getAutocompleteSuggestion,
  getInlineGhostSuffix,
  type ShellMode,
  shortCwd,
  type StreamStep,
  type TerminalLine,
  type TerminalTheme,
  VIRTUAL_HOME,
} from '../utils/terminalShell';
import { getSpinnerFrame } from '../utils/typingEngine';

const INITIAL_LINES: TerminalLine[] = [
  {
    id: 'boot-1',
    kind: 'accent',
    text: 'Siddhant Dadel — Linux Skills & Experience Console v6.9',
  },
  {
    id: 'boot-2',
    kind: 'muted',
    text: "Run 'cat skills.txt', 'cat experience.txt', 'grep linux', 'ls -la', 'tree', or 'help'.",
  },
];

const QUICK_COMMANDS = [
  'whoami',
  'ls -la',
  'cat skills.txt',
  'cat experience.txt',
  'cat training.txt',
  'grep aws',
  'projects',
  'tags',
  'tree',
  'resume',
  'help',
  'clear',
];

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return `rgba(196,248,42,${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

export function LinuxTerminalModal({
  open,
  onClose,
  onOpenResume,
  onNotify,
}: {
  open: boolean;
  onClose: () => void;
  onOpenResume: () => void;
  onNotify: (kind: 'success' | 'error' | 'info', message: string) => void;
}) {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const [cwd, setCwd] = useState<string>(VIRTUAL_HOME);
  const [mode, setMode] = useState<ShellMode>('bash');
  const [theme, setTheme] = useState<TerminalTheme>(DEFAULT_TERMINAL_THEME);
  const [windowTitle, setWindowTitle] = useState<string | null>(null);
  const [installedPackages, setInstalledPackages] = useState<string[]>([]);
  const [extraFiles, setExtraFiles] = useState<Record<string, string[]>>({});
  const [extraDirs, setExtraDirs] = useState<string[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [histCursor, setHistCursor] = useState<number>(-1);
  const [input, setInput] = useState('');
  const [executing, setExecuting] = useState(false);
  const [spinnerText, setSpinnerText] = useState('⠋');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollAreaRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const spinnerIntervalRef = useRef<number | null>(null);

  const clearScheduled = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (spinnerIntervalRef.current !== null) {
      window.clearInterval(spinnerIntervalRef.current);
      spinnerIntervalRef.current = null;
    }
  }, []);

  const scrollToBottom = useCallback(() => {
    const el = scrollAreaRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, []);

  const focusInput = useCallback(() => {
    if (executing) return;
    const selection = window.getSelection();
    if (selection && selection.toString().length > 0) return;
    inputRef.current?.focus();
  }, [executing]);

  useEffect(() => {
    if (!open) {
      clearScheduled();
      setExecuting(false);
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.ctrlKey && e.key.toLowerCase() === 'c' && executing) {
        e.preventDefault();
        clearScheduled();
        setExecuting(false);
        setLines((prev) => [
          ...prev,
          { id: `sig-${Date.now()}`, kind: 'muted', text: '^C' },
        ]);
        window.setTimeout(() => inputRef.current?.focus(), 20);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose, executing, clearScheduled]);

  useEffect(() => {
    scrollToBottom();
  }, [lines, executing, scrollToBottom]);

  useEffect(() => {
    return () => clearScheduled();
  }, [clearScheduled]);

  const finishAction = useCallback(
    (action: ReturnType<typeof executeTerminalCommand>['action']) => {
      if (action === 'open-resume') {
        timersRef.current.push(
          window.setTimeout(() => {
            onClose();
            onOpenResume();
          }, 260)
        );
      } else if (action === 'download-resume') {
        const link = document.createElement('a');
        link.href = PROFILE.resumePdfUrl;
        link.download = PROFILE.resumePdfFilename;
        document.body.appendChild(link);
        link.click();
        link.remove();
      } else if (action === 'goto-contact') {
        timersRef.current.push(
          window.setTimeout(() => {
            onClose();
            window.location.hash = '#/contact';
          }, 240)
        );
      } else if (action === 'close') {
        timersRef.current.push(window.setTimeout(() => onClose(), 220));
      } else if (action === 'switch-pwsh') {
        setMode('pwsh');
      } else if (action === 'switch-cmd') {
        setMode('cmd');
      } else if (action === 'switch-bash') {
        setMode('bash');
      }
    },
    [onClose, onOpenResume]
  );

  const playStreamSteps = useCallback(
    (
      steps: StreamStep[],
      onComplete: () => void,
      prefersReduced: boolean
    ) => {
      if (prefersReduced) {
        const collapsed: TerminalLine[] = [];
        const keyIndex = new Map<string, number>();
        steps.forEach((step, idx) => {
          const line: TerminalLine = {
            id: `str-${Date.now()}-${idx}`,
            kind: step.kind,
            text: step.text,
          };
          if (step.replaceKey && keyIndex.has(step.replaceKey)) {
            collapsed[keyIndex.get(step.replaceKey)!] = line;
          } else {
            if (step.replaceKey) keyIndex.set(step.replaceKey, collapsed.length);
            collapsed.push(line);
          }
        });
        setLines((prev) => [...prev, ...collapsed]);
        onComplete();
        return;
      }

      const replaceIds = new Map<string, string>();
      let elapsed = 0;

      steps.forEach((step, idx) => {
        elapsed += step.delayMs;
        const timerId = window.setTimeout(() => {
          setLines((prev) => {
            if (step.replaceKey) {
              const existingId = replaceIds.get(step.replaceKey);
              if (existingId) {
                return prev.map((line) =>
                  line.id === existingId
                    ? { ...line, kind: step.kind, text: step.text }
                    : line
                );
              }
              const newId = `rep-${Date.now()}-${idx}`;
              replaceIds.set(step.replaceKey, newId);
              return [...prev, { id: newId, kind: step.kind, text: step.text }];
            }
            return [
              ...prev,
              { id: `str-${Date.now()}-${idx}`, kind: step.kind, text: step.text },
            ];
          });

          if (idx === steps.length - 1) {
            if (spinnerIntervalRef.current !== null) {
              window.clearInterval(spinnerIntervalRef.current);
              spinnerIntervalRef.current = null;
            }
            onComplete();
          }
        }, elapsed);
        timersRef.current.push(timerId);
      });
    },
    []
  );

  const runCommand = useCallback(
    (raw: string) => {
      clearScheduled();
      const promptPrefix = formatPrompt(cwd, mode);
      const cmdLine: TerminalLine = {
        id: `cmd-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        kind: 'cmd',
        promptPrefix,
        text: raw,
      };

      const result = executeTerminalCommand(raw, cwd, history, mode, {
        installedPackages,
        extraFiles,
        extraDirs,
      });

      if (raw.trim()) {
        setHistory((prev) => [...prev.slice(-29), raw.trim()]);
      }
      setHistCursor(-1);
      setCwd(result.nextCwd);

      if (result.theme) {
        setTheme(result.theme);
      }
      if (result.windowTitle) {
        setWindowTitle(result.windowTitle);
      }
      if (result.addDir) {
        setExtraDirs((prev) =>
          prev.includes(result.addDir!) ? prev : [...prev, result.addDir!]
        );
      }
      if (result.addFile) {
        const added = result.addFile;
        setExtraFiles((prev) => ({ ...prev, [added.path]: added.content }));
      }
      if (result.removePackage) {
        setInstalledPackages((prev) =>
          prev.filter((p) => p !== result.removePackage)
        );
      }

      if (result.clear) {
        setLines([]);
        setExecuting(false);
        window.setTimeout(() => inputRef.current?.focus(), 20);
        return;
      }

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const finalize = () => {
        if (result.installPackage) {
          setInstalledPackages((prev) =>
            prev.includes(result.installPackage!)
              ? prev
              : [...prev, result.installPackage!]
          );
        }
        setExecuting(false);
        if (result.toast) onNotify(result.toast.kind, result.toast.message);
        finishAction(result.action);
        window.setTimeout(() => inputRef.current?.focus(), 20);
      };

      // Progressive streaming simulation (apt/npm/pip/winget install, ping, nmap, tracert, matrix)
      if (result.streamSteps && result.streamSteps.length > 0) {
        setLines((prev) => [...prev, cmdLine, ...result.lines]);
        if (!prefersReduced) {
          setExecuting(true);
          setSpinnerText(getSpinnerFrame(0));
          let frame = 0;
          spinnerIntervalRef.current = window.setInterval(() => {
            frame += 1;
            setSpinnerText(getSpinnerFrame(frame));
          }, 70);
        }
        playStreamSteps(result.streamSteps, finalize, prefersReduced);
        return;
      }

      // Instant render for empty input, cd, color, or reduced-motion users
      if (prefersReduced || result.lines.length === 0 || result.theme) {
        setLines((prev) => [...prev, cmdLine, ...result.lines]);
        finalize();
        return;
      }

      // Authentic brief spinner + rapid stdout stream
      setLines((prev) => [...prev, cmdLine]);
      setExecuting(true);
      setSpinnerText(getSpinnerFrame(0));

      let frame = 0;
      spinnerIntervalRef.current = window.setInterval(() => {
        frame += 1;
        setSpinnerText(getSpinnerFrame(frame));
      }, 65);

      const spinDelayMs = result.lines.length > 4 ? 190 : 120;
      const perLineMs = Math.min(30, Math.max(14, Math.round(280 / result.lines.length)));

      const startTimer = window.setTimeout(() => {
        if (spinnerIntervalRef.current !== null) {
          window.clearInterval(spinnerIntervalRef.current);
          spinnerIntervalRef.current = null;
        }

        result.lines.forEach((outLine, idx) => {
          const lineTimer = window.setTimeout(() => {
            setLines((prev) => [...prev, outLine]);
            if (idx === result.lines.length - 1) {
              finalize();
            }
          }, idx * perLineMs);
          timersRef.current.push(lineTimer);
        });
      }, spinDelayMs);

      timersRef.current.push(startTimer);
    },
    [
      clearScheduled,
      cwd,
      extraDirs,
      extraFiles,
      finishAction,
      history,
      installedPackages,
      mode,
      onNotify,
      playStreamSteps,
    ]
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (executing) return;
    const toRun = input;
    setInput('');
    runCommand(toRun);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const suggestion = getAutocompleteSuggestion(input, cwd, {
        extraFiles,
        extraDirs,
      });
      if (suggestion) setInput(suggestion);
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!history.length) return;
      const nextIdx =
        histCursor === -1 ? history.length - 1 : Math.max(0, histCursor - 1);
      setHistCursor(nextIdx);
      setInput(history[nextIdx]);
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histCursor === -1) return;
      if (histCursor >= history.length - 1) {
        setHistCursor(-1);
        setInput('');
      } else {
        const nextIdx = histCursor + 1;
        setHistCursor(nextIdx);
        setInput(history[nextIdx]);
      }
      return;
    }

    if (e.ctrlKey && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      setLines([]);
      return;
    }

    if (e.ctrlKey && e.key.toLowerCase() === 'c') {
      e.preventDefault();
      const currentPrompt = formatPrompt(cwd, mode);
      setLines((prev) => [
        ...prev,
        {
          id: `cancel-${Date.now()}`,
          kind: 'cmd',
          promptPrefix: currentPrompt,
          text: `${input}^C`,
        },
      ]);
      setInput('');
    }
  };

  if (!open) return null;

  const isCustomTheme = theme.code !== 'default';
  const activePrompt = formatPrompt(cwd, mode);
  const ghostSuffix = getInlineGhostSuffix(input, cwd);
  const winRel =
    cwd === VIRTUAL_HOME
      ? ''
      : `\\${cwd.slice(VIRTUAL_HOME.length + 1).replace(/\//g, '\\')}`;
  const defaultTitlePath =
    mode === 'pwsh'
      ? `PowerShell — C:\\Users\\Siddhant${winRel}`
      : mode === 'cmd'
        ? `CMD.exe — C:\\Users\\Siddhant${winRel}`
        : `siddhant@cyber: ${shortCwd(cwd)}`;
  const titlePath = windowTitle ?? defaultTitlePath;

  const promptColor = isCustomTheme
    ? theme.prompt
    : mode === 'pwsh'
      ? '#00e5ff'
      : mode === 'cmd'
        ? '#f3f6f8'
        : '#10b981';

  const getLineColor = (kind: TerminalLine['kind']): string => {
    switch (kind) {
      case 'accent':
        return isCustomTheme ? theme.accent : '#00e5ff';
      case 'success':
        return isCustomTheme ? theme.accent : '#10b981';
      case 'error':
        return '#f87171';
      case 'muted':
        return theme.muted;
      case 'cmd':
        return theme.fg;
      default:
        return theme.fg;
    }
  };

  const modeButtonStyle = (target: ShellMode) => {
    if (mode !== target) return undefined;
    const color = isCustomTheme
      ? theme.accent
      : target === 'pwsh'
        ? '#00e5ff'
        : target === 'cmd'
          ? '#eab308'
          : '#c4f82a';
    return {
      backgroundColor: hexToRgba(color, 0.16),
      color,
    };
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Help Terminal"
      onClick={onClose}
      className="fixed inset-0 z-[115] flex items-center justify-center bg-black/86 p-3 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: theme.bg,
          borderColor: theme.border,
          color: theme.fg,
        }}
        className="csume-stdout-in flex h-[82vh] max-h-[660px] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border shadow-[0_32px_90px_rgba(0,0,0,0.92)] transition-colors duration-200"
      >
        {/* Title bar with bash / pwsh / cmd shell toggle */}
        <div
          style={{ backgroundColor: theme.surface }}
          className="flex items-center justify-between gap-2 border-b border-white/[0.1] px-3.5 py-3 transition-colors duration-200 sm:gap-3 sm:px-5"
        >
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <div className="hidden items-center gap-2 sm:flex">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
            </div>
            <span className="csume-terminal-font flex min-w-0 items-center gap-1.5 truncate text-[11px] text-[#9aa4b2] sm:text-[12px]">
              <Terminal
                className="h-3.5 w-3.5 shrink-0"
                style={{ color: theme.accent }}
              />
              <span className="truncate">{titlePath}</span>
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div
              role="group"
              aria-label="Shell mode"
              className="flex items-center rounded-lg border border-white/[0.1] bg-black/50 p-0.5 csume-terminal-font text-[10px] sm:text-[10.5px]"
            >
              {(['bash', 'pwsh', 'cmd'] as ShellMode[]).map((shell) => (
                <button
                  key={shell}
                  type="button"
                  onClick={() => {
                    setMode(shell);
                    inputRef.current?.focus();
                  }}
                  style={modeButtonStyle(shell)}
                  className={`cursor-pointer rounded-md px-2 py-1 transition-colors sm:px-2.5 ${
                    mode === shell ? '' : 'text-[#8b95a5] hover:text-white'
                  }`}
                >
                  {shell}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close terminal modal"
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#8b95a5] transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Quick-command starter bar (horizontally scrollable on narrow phones to prevent crowding) */}
        <div
          style={{ backgroundColor: theme.surface }}
          className="flex items-center gap-1.5 overflow-x-auto border-b border-white/[0.08] px-3.5 py-2 transition-colors duration-200 sm:flex-wrap sm:overflow-x-visible sm:px-5"
        >
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              disabled={executing}
              onClick={() => {
                if (executing) return;
                setInput('');
                runCommand(cmd);
              }}
              className="shrink-0 whitespace-nowrap cursor-pointer rounded-md border border-white/[0.12] bg-black/40 px-2.5 py-1 csume-terminal-font text-[10.5px] text-[#9aa4b2] transition-colors hover:border-[#c4f82a]/60 hover:text-white disabled:cursor-not-allowed disabled:opacity-45"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Live terminal transcript with inline prompt */}
        <div
          ref={scrollAreaRef}
          onClick={focusInput}
          className="csume-terminal-font flex-1 cursor-text overflow-y-auto px-5 py-4 text-[12.5px] leading-[1.65]"
        >
          <div className="space-y-0.5">
            {lines.map((line) => (
              <pre
                key={line.id}
                style={{ color: getLineColor(line.kind) }}
                className={`whitespace-pre-wrap break-words font-inherit ${
                  line.kind === 'cmd' ? 'csume-cmd-exec mt-2.5' : 'csume-stdout-in'
                }`}
              >
                {line.kind === 'cmd' && line.promptPrefix ? (
                  <>
                    <span
                      style={{
                        color: isCustomTheme
                          ? theme.prompt
                          : line.promptPrefix.startsWith('PS ')
                            ? '#00e5ff'
                            : line.promptPrefix.startsWith('C:\\')
                              ? '#f3f6f8'
                              : '#10b981',
                      }}
                      className="select-none"
                    >
                      {line.promptPrefix}{' '}
                    </span>
                    <span style={{ color: theme.accent }}>{line.text}</span>
                  </>
                ) : (
                  line.text
                )}
              </pre>
            ))}

            {/* Inline execution indicator */}
            {executing && (
              <div
                style={{ color: isCustomTheme ? theme.accent : '#00e5ff' }}
                className="mt-1 flex items-center gap-2 text-[12px]"
              >
                <span className="inline-block w-3" style={{ color: theme.accent }}>
                  {spinnerText}
                </span>
                <span>
                  {mode === 'pwsh'
                    ? 'executing cmdlet...'
                    : mode === 'cmd'
                      ? 'running command...'
                      : 'executing...'}
                </span>
              </div>
            )}

            {/* Inline live prompt directly inside the terminal flow */}
            {!executing && (
              <form
                onSubmit={handleSubmit}
                className="mt-2.5 flex items-center gap-2 text-[12.5px]"
              >
                <span
                  style={{ color: promptColor }}
                  className="shrink-0 select-none"
                >
                  {activePrompt}
                </span>
                <div className="relative flex min-w-[120px] flex-1 items-center">
                  {/* Mirror for ghost autocomplete suffix */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center overflow-hidden whitespace-pre"
                  >
                    <span className="invisible">{input}</span>
                    {ghostSuffix ? (
                      <span style={{ color: theme.muted }}>{ghostSuffix}</span>
                    ) : !input ? (
                      <span style={{ color: theme.muted }}>
                        try &apos;cat skills.txt&apos;, &apos;grep linux&apos;, or &apos;help&apos;...
                      </span>
                    ) : null}
                  </div>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    autoCapitalize="none"
                    autoComplete="off"
                    autoCorrect="off"
                    spellCheck={false}
                    aria-label="Interactive terminal command input"
                    style={{ color: theme.accent, caretColor: theme.accent }}
                    className="relative z-10 w-full bg-transparent focus:outline-none"
                  />
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Status, theme code, package count & keyboard hint footer */}
        <div
          style={{ backgroundColor: theme.surface, color: theme.muted }}
          className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] px-5 py-2 csume-terminal-font text-[10px] tracking-[0.06em] transition-colors duration-200"
        >
          <span>Tab complete · ↑↓ history · Ctrl+C cancel · Ctrl+L clear · Esc close</span>
          <span className="flex items-center gap-2 text-[#9aa4b2]">
            {installedPackages.length > 0 && (
              <span>{installedPackages.length} PKG</span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                style={{ backgroundColor: theme.accent }}
                className="h-2 w-2 rounded-full"
              />
              COLOR: {theme.code.toUpperCase()}
            </span>
            <span>· {mode.toUpperCase()} · v6.9</span>
          </span>
        </div>
      </div>
    </div>
  );
}
