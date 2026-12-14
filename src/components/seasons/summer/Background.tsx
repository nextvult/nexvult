'use client';

import { useEffect, useRef, useState } from 'react';
import './summer.css';

interface BackgroundProps {
  /** z-index of the fixed canvas. Default 1 (same as Snowfall). */
  zIndex?: number;
}

interface Mote { x: number; y: number; r: number; a: number; vx: number; vy: number; ph: number; sp: number; px: number; py: number; }

function sprite(rgb: string, size = 24): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const x = c.getContext('2d')!;
  const g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, `rgba(${rgb},1)`);
  g.addColorStop(0.3, `rgba(${rgb},0.45)`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  x.fillStyle = g;
  x.fillRect(0, 0, size, size);
  return c;
}

/**
 * Fixed canvas of sparse, slow warm light motes (fireflies in dark, sun dust in light).
 * Renders nothing under prefers-reduced-motion. Mount once, only in summer.
 */
export function Background({ zIndex = 1 }: BackgroundProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [reduced, setReduced] = useState(true);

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
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const root = document.documentElement;
    let dark = root.classList.contains('dark');
    const mo = new MutationObserver(() => { dark = root.classList.contains('dark'); });
    mo.observe(root, { attributes: true, attributeFilter: ['class'] });
    const sp = { dark: sprite('255,205,130'), light: sprite('232,176,92') };

    let w = 0, h = 0, dpr = 1;
    const motes: Mote[] = [];
    const make = (): Mote => ({
      x: Math.random() * w, y: Math.random() * h,
      r: 1 + Math.random() * 1.8,
      a: 0.35 + Math.random() * 0.5,
      vx: (Math.random() - 0.4) * 7, vy: -2 - Math.random() * 7,
      ph: Math.random() * 6.28, sp: 0.12 + Math.random() * 0.3,
      px: Math.random() * 6.28, py: Math.random() * 6.28,
    });
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
      const n = w < 768 ? 12 : 25;
      if (motes.length > n) motes.length = n;
      while (motes.length < n) motes.push(make());
    };
    resize();
    window.addEventListener('resize', resize);

    let raf = 0, last = 0, t = 0;
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000 || 0.016, 0.05);
      last = now; t += dt;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const s = dark ? sp.dark : sp.light;
      const base = dark ? 0.8 : 0.5;
      for (const m of motes) {
        m.x += (m.vx + Math.sin(t * 0.3 + m.px) * 4) * dt;
        m.y += (m.vy + Math.cos(t * 0.25 + m.py) * 3) * dt;
        if (m.x < -10) m.x = w + 10; else if (m.x > w + 10) m.x = -10;
        if (m.y < -10) m.y = h + 10; else if (m.y > h + 10) m.y = -10;
        // soft fade in/out; mostly dim with irregular breathing
        const b = Math.max(0, Math.sin(t * m.sp + m.ph));
        ctx.globalAlpha = m.a * base * b * b;
        const d = m.r * 5;
        ctx.drawImage(s, m.x - d / 2, m.y - d / 2, d, d);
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
      stop(); mo.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', vis);
    };
  }, [reduced]);

  if (reduced) return null;
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0" style={{ zIndex }} />;
}
