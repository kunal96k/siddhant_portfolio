export interface TypingCharEvent {
  char: string;
  atMs: number;
  textSoFar: string;
}

export interface TypingSchedule {
  events: TypingCharEvent[];
  totalDurationMs: number;
}

export type BootPhase =
  | 'CONNECTING'
  | 'AUTHENTICATING'
  | 'LOADING ARSENAL'
  | 'ACCESS GRANTED';

const BRAILLE_SPINNER = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];

function deterministicJitter(index: number, seed: number): number {
  const x = Math.sin((index + 1) * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Returns a realistic human inter-keystroke delay in ms for a character.
 * Uses deterministic pseudo-random jitter so animations feel organic
 * yet remain reproducible and unit-testable.
 */
export function getKeystrokeDelay(
  char: string,
  prevChar: string,
  index: number,
  options?: { baseMs?: number; seed?: number; speedMultiplier?: number }
): number {
  const baseMs = options?.baseMs ?? 68;
  const seed = options?.seed ?? 1;
  const speed = options?.speedMultiplier ?? 1;
  const jitter = (deterministicJitter(index, seed) - 0.5) * 28;

  let delay = baseMs + jitter;

  // Slightly faster inside familiar lowercase/digit runs
  if (/[a-z0-9]/.test(char) && /[a-z0-9]/.test(prevChar)) {
    delay -= 9;
  }

  // Slight reach pause on symbols, paths, flags, and uppercase shift keys
  if (/[@./\-_$"'\\:]/.test(char)) {
    delay += 38;
  } else if (/[A-Z]/.test(char) && !/[A-Z]/.test(prevChar)) {
    delay += 24;
  }

  // Subtle rhythm break after spaces (new token)
  if (prevChar === ' ' && char !== ' ') {
    delay += 28;
  } else if (char === ' ') {
    delay += 8;
  }

  return Math.max(22, Math.round(delay * speed));
}

/**
 * Builds a monotonically increasing timeline of character typing events
 * for a command string. Never drops or reorders characters.
 */
export function buildTypingSchedule(
  text: string,
  options?: {
    startDelayMs?: number;
    baseMs?: number;
    seed?: number;
    speedMultiplier?: number;
  }
): TypingSchedule {
  const startDelayMs = options?.startDelayMs ?? 0;
  const events: TypingCharEvent[] = [];
  let cursorMs = startDelayMs;
  let textSoFar = '';

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const prevChar = i > 0 ? text[i - 1] : '';
    const delay =
      i === 0
        ? startDelayMs
        : getKeystrokeDelay(char, prevChar, i, options);
    cursorMs = i === 0 ? delay : cursorMs + delay;
    textSoFar += char;
    events.push({ char, atMs: cursorMs, textSoFar });
  }

  return {
    events,
    totalDurationMs: cursorMs,
  };
}

/**
 * Splits a shell command line into its static prompt prefix (e.g. "$ ")
 * and the typed command body. If no prompt is present, returns an empty prompt.
 */
export function splitShellPrompt(line: string): { prompt: string; body: string } {
  const match = line.match(/^(\$ |# )(.*)$/);
  if (!match) {
    return { prompt: '', body: line };
  }
  return { prompt: match[1], body: match[2] };
}

/**
 * Returns a crisp Unicode Braille spinner character for CLI command execution states.
 */
export function getSpinnerFrame(step: number): string {
  const idx = ((Math.floor(step) % BRAILLE_SPINNER.length) + BRAILLE_SPINNER.length) % BRAILLE_SPINNER.length;
  return BRAILLE_SPINNER[idx];
}

/**
 * Maps normalized preloader progress (0..1) to its authentic shell status label.
 */
export function getBootPhaseLabel(progress: number, granted = false): BootPhase {
  if (granted || progress >= 0.96) return 'ACCESS GRANTED';
  if (progress >= 0.52) return 'LOADING ARSENAL';
  if (progress >= 0.24) return 'AUTHENTICATING';
  return 'CONNECTING';
}
