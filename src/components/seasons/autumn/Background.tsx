'use client';

import { useEffect, useRef, useState } from 'react';
import { COLORS, LEAF_PATH, LEAF_VEIN, type LeafColor, type LeafKind } from './shapes';

interface BackgroundProps {
  /** z-index of the fixed canvas. Default 1 (below header/modals). */
  zIndex?: number;
}

interface Piece {
  x: number; y: number; size: number; a: number; vy: number;
  sw: number; ph: number; rot: number; spin: number; flip: number; d: number; sprite: number;
}

const KINDS: LeafKind[] = ['maple', 'plane', 'elm', 'maple', 'plane'];
const TONES: LeafColor[] = ['amber', 'rust', 'ochre', 'brown', 'wine', 'amber', 'rust', 'olive'];

function sprite(kind: LeafKind, color: LeafColor, size = 64): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const x = c.getContext('2d')!;
  x.scale(size / 100, size / 100);
  const p = new Path2D(LEAF_PATH[kind]);
  x.fillStyle = COLORS[color];
  x.strokeStyle = COLORS[color];
  x.lineWidth = 3; x.lineJoin = 'round';
  x.fill(p); x.stroke(p);
  x.strokeStyle = 'rgba(30,15,5,0.34)';
  x.lineWidth = 2; x.lineCap = 'round';
  x.stroke(new Path2D(LEAF_VEIN[kind]));
  return c;
}

/**
 * Fixed full-viewport canvas of sparse tumbling autumn leaves. Renders nothing
 * under prefers-reduced-motion. Mount once, only when autumn is active.
 */
export function Background({ zIndex = 1 }: BackgroundProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [reduced, setReduced] = useState(true); // SSR-safe

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const root = document.documentElement;
    let dark = root.classList.contains('dark');
    const mo = new MutationObserver(() => { dark = root.classList.contains('dark'); });
    mo.observe(root, { attributes: true, attributeFilter: ['class'] });

    const sprites: HTMLCanvasElement[] = [];
    KINDS.forEach((k) => TONES.forEach((t) => sprites.push(sprite(k, t))));

    let w = 0, h = 0, dpr = 1;
    const pieces: Piece[] = [];
    const make = (initial: boolean): Piece => {
      const d = Math.random();
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : -40,
        size: 13 + d * 15,
        a: 0.5 + d * 0.35,
        vy: 24 + d * 30,
        sw: 18 + Math.random() * 34,
        ph: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 1.6,
        flip: 0.8 + Math.random() * 1.4,
        d,
        sprite: Math.floor(Math.random() * sprites.length),
      };
    };
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      const n = w < 768 ? 8 : 16;
      if (pieces.length > n) pieces.length = n;
      while (pieces.length < n) pieces.push(make(true));
    };
    resize();
    window.addEventListener('resize', resize);

    let raf = 0, last = 0, t = 0;
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000 || 0.016, 0.05);
      last = now; t += dt;
      // Clear in CSS units under the DPR transform (the previous frame ended with identity).
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const scroll = window.scrollY;
      const base = dark ? 0.85 : 1;
      for (let i = 0; i < pieces.length; i++) {
        const p = pieces[i];
        p.y += p.vy * dt;
        p.rot += p.spin * dt;
        if (p.y > h + 40) { pieces[i] = make(false); continue; }
        const px = p.x + Math.sin(t * 0.55 + p.ph) * p.sw;
        let py = (p.y - scroll * 0.1 * p.d) % (h + 80);
        if (py < -40) py += h + 80;
        const fl = Math.cos(t * p.flip + p.ph); // tumble: squash across one axis
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.translate(px, py);
        ctx.rotate(p.rot + Math.sin(t * 0.8 + p.ph) * 0.5);
        ctx.scale(0.25 + 0.75 * Math.abs(fl), 1);
        ctx.globalAlpha = p.a * base * (0.7 + 0.3 * Math.abs(fl));
        const s = p.size;
        ctx.drawImage(sprites[p.sprite], -s / 2, -s / 2, s, s);
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const vis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', vis);
    if (!document.hidden) start();

    return () => {
      stop();
      mo.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', vis);
    };
  }, [reduced]);

  if (reduced) return null;
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0"
      style={{ zIndex }}
    />
  );
}
