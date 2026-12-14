'use client';

import { useEffect, useRef, useState } from 'react';

interface SnowfallProps {
  /** Flake count override. Default ~60 desktop / ~25 mobile (<768px). */
  count?: number;
  /**
   * z-index of the fixed canvas. Default 1: above page/section backgrounds,
   * below positioned content that has z-index >= 2 (header, modals). pointer-events: none.
   */
  zIndex?: number;
  className?: string;
}

interface Flake { x: number; y: number; r: number; a: number; vy: number; ph: number; sw: number; d: number; kind: 0 | 1; }

function sprite(color: string, size = 32): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const x = c.getContext('2d')!;
  const g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, color);
  g.addColorStop(0.45, color.replace(/[\d.]+\)$/, '0.55)'));
  g.addColorStop(1, color.replace(/[\d.]+\)$/, '0)'));
  x.fillStyle = g;
  x.fillRect(0, 0, size, size);
  return c;
}

/**
 * Fixed full-viewport canvas snowfall. Render nothing under prefers-reduced-motion.
 * Mount once (e.g. in layout/page) only when useWinter().enabled.
 */
export function Snowfall({ count, zIndex = 1, className = '' }: SnowfallProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [reduced, setReduced] = useState(true); // assume reduced until checked (SSR-safe)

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
    const sprites = {
      dark: [sprite('rgba(255,255,255,1)'), sprite('rgba(200,225,255,1)')],
      light: [sprite('rgba(110,140,178,1)'), sprite('rgba(150,175,205,1)')],
    };
    const mo = new MutationObserver(() => { dark = root.classList.contains('dark'); });
    mo.observe(root, { attributes: true, attributeFilter: ['class'] });

    let w = 0, h = 0, dpr = 1;
    let flakes: Flake[] = [];
    const make = (initial: boolean): Flake => {
      const d = Math.random(); // depth 0 far .. 1 near
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : -20,
        r: 1.2 + d * d * 3.4,
        a: 0.25 + d * 0.55,
        vy: 14 + d * 34,
        ph: Math.random() * Math.PI * 2,
        sw: 6 + Math.random() * 14,
        d,
        kind: Math.random() < 0.08 ? 1 : 0,
      };
    };
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      const n = count ?? (w < 768 ? 25 : 60);
      if (flakes.length > n) flakes.length = n;
      while (flakes.length < n) flakes.push(make(true));
    };
    resize();
    window.addEventListener('resize', resize);

    let raf = 0, last = 0, t = 0;
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000 || 0.016, 0.05);
      last = now; t += dt;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const scroll = window.scrollY;
      const set = dark ? sprites.dark : sprites.light;
      const base = dark ? 1 : 0.8;
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy * dt;
        if (f.y > h + 20) { flakes[i] = make(false); continue; }
        const px = f.x + Math.sin(t * 0.6 + f.ph) * f.sw;
        // parallax: near flakes drift upward a bit faster as the page scrolls down
        let py = (f.y - scroll * 0.12 * f.d) % (h + 40);
        if (py < -20) py += h + 40;
        let a = f.a * base;
        if (f.kind === 1) a = Math.min(1, a * (0.8 + 0.5 * Math.sin(t * 2 + f.ph)));
        ctx.globalAlpha = a;
        const s = f.r * (f.kind ? 3.4 : 2.6);
        ctx.drawImage(set[f.kind], px - s / 2, py - s / 2, s, s);
      }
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
  }, [reduced, count]);

  if (reduced) return null;
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 ${className}`}
      style={{ zIndex }}
    />
  );
}
