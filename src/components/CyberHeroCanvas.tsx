import { useEffect, useRef } from 'react';

type Layer = 'back' | 'front';

interface StreamPair {
  lane: number; // distance index from vertical center axis (0 = innermost)
  layer: Layer;
  y: number; // head y in px
  speed: number; // px/sec
  length: number; // number of stacked 0/1 digits
  leftBits: (0 | 1)[];
  rightBits: (0 | 1)[];
  alpha: number;
  cooldown: number; // seconds remaining before spawning next drop
  flipAcc: number;
  flipEvery: number;
  isLimeAccent: boolean;
  paletteShift: number; // subtle per-drop trail variation
}

interface SpriteSet {
  head: [HTMLCanvasElement, HTMLCanvasElement];
  bright: [HTMLCanvasElement, HTMLCanvasElement];
  mid: [HTMLCanvasElement, HTMLCanvasElement];
  dim: [HTMLCanvasElement, HTMLCanvasElement];
  tail: [HTMLCanvasElement, HTMLCanvasElement];
}

const COL_PITCH = 20;
const CELL_H_FRONT = 15;
const CELL_H_BACK = 14;

function randomBit(): 0 | 1 {
  return Math.random() > 0.5 ? 1 : 0;
}

/**
 * Generates an authentic random binary sequence (e.g. 01101010) while preventing
 * monotonous streaks of 3+ identical bits in a row.
 */
function generateBinaryChain(length: number): (0 | 1)[] {
  const bits: (0 | 1)[] = new Array(length);
  for (let i = 0; i < length; i++) {
    if (i >= 2 && bits[i - 1] === bits[i - 2]) {
      bits[i] = bits[i - 1] === 1 ? 0 : 1;
    } else {
      bits[i] = randomBit();
    }
  }
  return bits;
}

function createGlyphSprite(
  char: '0' | '1',
  color: string,
  fontSize: number,
  weight: number
): HTMLCanvasElement {
  const size = Math.ceil(fontSize * 1.45);
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (!ctx) return c;
  ctx.font = `${weight} ${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(char, size / 2, size / 2 + 0.5);
  return c;
}

function buildSpriteSet(fontSize: number, colors: [string, string, string, string, string]): SpriteSet {
  const pair = (color: string, weight: number): [HTMLCanvasElement, HTMLCanvasElement] => [
    createGlyphSprite('0', color, fontSize, weight),
    createGlyphSprite('1', color, fontSize, weight),
  ];
  return {
    head: pair(colors[0], 700),
    bright: pair(colors[1], 700),
    mid: pair(colors[2], 600),
    dim: pair(colors[3], 500),
    tail: pair(colors[4], 500),
  };
}

export function CyberHeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let centerX = 0;
    let halfCols = 0;
    let dpr = 1;
    let streams: StreamPair[] = [];
    let rafId = 0;
    let inView = true;
    let lastTime = performance.now();

    // Crisp offscreen 0/1 glyph sprites — zero shadowBlur, zero glow blobs, zero fillText per frame
    const sprites: Record<'front' | 'frontLime' | 'back', SpriteSet> = {
      // Classic Matrix emerald stream with crisp white-lime leading tip
      front: buildSpriteSet(13, [
        'rgb(244, 255, 232)', // head: sharp near-white lime
        'rgb(186, 250, 82)',  // upper trail: vivid acid-lime
        'rgb(34, 210, 102)',  // mid trail: bright matrix emerald
        'rgb(18, 134, 70)',   // lower trail: deep green
        'rgb(10, 62, 34)',    // tail fade: dark cyber green
      ]),
      // Acid-lime accent columns matching site brand color
      frontLime: buildSpriteSet(13, [
        'rgb(248, 255, 224)', // head: near-white lime
        'rgb(196, 248, 42)',  // site signature #c4f82a
        'rgb(122, 224, 62)',  // lime-emerald bridge
        'rgb(42, 148, 62)',   // deep lime-green
        'rgb(16, 66, 32)',    // tail fade
      ]),
      // Background depth plane (smaller, darker, tighter cadence)
      back: buildSpriteSet(11, [
        'rgb(200, 240, 180)',
        'rgb(118, 210, 84)',
        'rgb(28, 162, 84)',
        'rgb(15, 98, 52)',
        'rgb(10, 52, 28)',
      ]),
    };

    const resetStream = (
      stream: StreamPair,
      initial: boolean,
      totalHalfCols: number
    ): void => {
      const { layer, lane } = stream;
      const isFront = layer === 'front';
      const norm = totalHalfCols > 1 ? lane / (totalHalfCols - 1) : 0; // 0 = center, 1 = outer edge

      const length = isFront
        ? 18 + Math.floor(Math.random() * 18) // 18..35 stacked 0/1 digits
        : 14 + Math.floor(Math.random() * 14); // 14..27 stacked 0/1 digits

      // Staggered speeds create cascading V-wave curtains across mirrored lanes
      const waveFactor = 0.85 + 0.35 * Math.abs(Math.sin(norm * Math.PI * 2.2));
      const baseSpeed = isFront ? 124 + Math.random() * 105 : 74 + Math.random() * 64;
      stream.speed = baseSpeed * waveFactor;
      stream.length = length;
      stream.leftBits = generateBinaryChain(length);
      stream.rightBits = generateBinaryChain(length);
      stream.isLimeAccent = isFront && Math.random() < 0.45;
      stream.paletteShift = Math.random() * 0.16;
      stream.alpha = isFront
        ? 0.78 + Math.random() * 0.22
        : 0.46 + Math.random() * 0.24;
      stream.flipAcc = Math.random() * 0.08;
      stream.flipEvery = 0.045 + Math.random() * 0.075;

      if (initial) {
        // Opening frame mirrors the video's lush cascading curtain across the entire hero
        const curtainShape = Math.sin(norm * Math.PI * 3.0) * 0.5 + 0.5;
        const startRatio = prefersReduced
          ? 0.24 + Math.random() * 0.9
          : 0.26 + curtainShape * 0.72 + Math.random() * 0.24;
        stream.y = Math.floor(startRatio * height);
        stream.cooldown = 0;
      } else {
        // Short gap bursts keep mirrored wave motion lively with zero empty stretches
        const isGapBurst = Math.random() < 0.18;
        stream.cooldown = isGapBurst
          ? 0.22 + Math.random() * 0.45
          : 0.01 + Math.random() * 0.18;
        stream.y = -Math.random() * 48 - 10;
      }
    };

    const init = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(400, Math.floor(rect.height));
      centerX = Math.floor(width / 2);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      halfCols = Math.max(8, Math.ceil(centerX / COL_PITCH));
      streams = [];

      // Dense mirrored background & foreground planes echoing the reference Matrix video
      for (let lane = 0; lane < halfCols; lane++) {
        if (Math.random() < 0.18) continue;
        const backStream: StreamPair = {
          lane,
          layer: 'back',
          y: 0,
          speed: 0,
          length: 0,
          leftBits: [],
          rightBits: [],
          alpha: 0.52,
          cooldown: 0,
          flipAcc: 0,
          flipEvery: 0.08,
          isLimeAccent: false,
          paletteShift: 0,
        };
        resetStream(backStream, true, halfCols);
        streams.push(backStream);
      }

      for (let lane = 0; lane < halfCols; lane++) {
        // ~92% active foreground lanes give lush symmetrical density with crisp dark seams
        if (Math.random() < 0.08 && lane > 0 && lane < halfCols - 1) continue;
        const frontStream: StreamPair = {
          lane,
          layer: 'front',
          y: 0,
          speed: 0,
          length: 0,
          leftBits: [],
          rightBits: [],
          alpha: 0.92,
          cooldown: 0,
          flipAcc: 0,
          flipEvery: 0.055,
          isLimeAccent: false,
          paletteShift: 0,
        };
        resetStream(frontStream, true, halfCols);
        streams.push(frontStream);
      }
    };

    const drawColumnBits = (
      set: SpriteSet,
      x: number,
      headY: number,
      bits: (0 | 1)[],
      cellH: number,
      baseAlpha: number,
      paletteShift: number,
      halfSprite: number
    ) => {
      const len = bits.length;
      const drawX = Math.round(x - halfSprite);

      for (let g = 0; g < len; g++) {
        const gy = Math.round(headY - g * cellH);
        if (gy < -cellH || gy > height + cellH) continue;

        const progress = g / len;
        let imgs: [HTMLCanvasElement, HTMLCanvasElement];
        let alpha: number;

        if (g === 0) {
          imgs = set.head;
          alpha = Math.min(1, baseAlpha * 1.12);
        } else if (g <= 2) {
          imgs = set.bright;
          alpha = Math.min(1, baseAlpha * (0.98 - g * 0.04));
        } else if (progress < 0.58 + paletteShift) {
          imgs = set.mid;
          alpha = baseAlpha * (0.88 - progress * 0.28);
        } else if (progress < 0.84) {
          imgs = set.dim;
          alpha = baseAlpha * Math.pow(1 - progress, 0.82) * 0.92;
        } else {
          imgs = set.tail;
          alpha = baseAlpha * Math.pow(1 - progress, 1.1) * 0.82;
        }

        if (alpha < 0.07) continue;
        ctx.globalAlpha = alpha;
        ctx.drawImage(imgs[bits[g]], drawX, Math.round(gy - halfSprite));
      }
    };

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < streams.length; i++) {
        const s = streams[i];
        const cellH = s.layer === 'front' ? CELL_H_FRONT : CELL_H_BACK;

        if (!prefersReduced) {
          if (s.cooldown > 0) {
            s.cooldown -= dt;
            continue;
          }

          s.y += s.speed * dt;
          s.flipAcc += dt;
          if (s.flipAcc >= s.flipEvery) {
            s.flipAcc = 0;
            // Rapid in-place binary mutation on both mirrored sides independently
            const idxL = Math.floor(Math.random() * s.length);
            const idxR = Math.floor(Math.random() * s.length);
            s.leftBits[idxL] = s.leftBits[idxL] === 1 ? 0 : 1;
            s.rightBits[idxR] = s.rightBits[idxR] === 1 ? 0 : 1;
            // Occasionally flip the leading digit too for crisp digital sparkle
            if (Math.random() < 0.28) {
              s.leftBits[0] = s.leftBits[0] === 1 ? 0 : 1;
              s.rightBits[0] = s.rightBits[0] === 1 ? 0 : 1;
            }
          }

          if (s.y - s.length * cellH > height + cellH) {
            resetStream(s, false, halfCols);
            continue;
          }
        }

        const offset = (s.lane + 0.5) * COL_PITCH;
        const leftX = centerX - offset;
        const rightX = centerX + offset;
        if (leftX < -COL_PITCH && rightX > width + COL_PITCH) continue;

        const set =
          s.layer === 'back'
            ? sprites.back
            : s.isLimeAccent
              ? sprites.frontLime
              : sprites.front;
        const halfSprite = set.head[0].width / 2;

        // Draw mirrored left & right waterfall columns with unique random 0/1 sequences
        drawColumnBits(
          set,
          leftX,
          s.y,
          s.leftBits,
          cellH,
          s.alpha,
          s.paletteShift,
          halfSprite
        );
        drawColumnBits(
          set,
          rightX,
          s.y,
          s.rightBits,
          cellH,
          s.alpha,
          s.paletteShift,
          halfSprite
        );
      }

      ctx.globalAlpha = 1;

      if (!prefersReduced && inView) {
        rafId = requestAnimationFrame(drawFrame);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!prefersReduced && inView && rafId === 0) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = Boolean(entries[0]?.isIntersecting);
        if (inView) {
          startLoop();
        } else if (rafId !== 0) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0 }
    );

    init();
    drawFrame(performance.now());
    observer.observe(canvas);

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        init();
        if (prefersReduced || !inView) drawFrame(performance.now());
      }, 150);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      observer.disconnect();
      window.clearTimeout(resizeTimer);
      if (rafId !== 0) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
    />
  );
}
