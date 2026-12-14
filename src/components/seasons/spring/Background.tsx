'use client';

import { useEffect, useRef, useState } from 'react';

interface BackgroundProps {
  /** z-index of the fixed canvas. Default 1. */
  zIndex?: number;
}

interface Petal { x: number; y: number; s: number; a: number; vy: number; ph: number; sw: number; rot: number; vr: number; flip: number; v: 0 | 1; }

function sprite(kind: 0 | 1): HTMLCanvasElement {
  const S = 48;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const x = c.getContext('2d')!;
  x.translate(S / 2, S / 2);
  const g = x.createLinearGradient(0, -14, 0, 14);
  g.addColorStop(0, kind ? '#FFFFFF' : '#FFF1F5');
  g.addColorStop(1, kind ? '#FBD3DF' : '#F5B0C6');
  x.fillStyle = g;
  x.strokeStyle = 'rgba(214,112,146,0.45)';
  x.lineWidth = 1;
  x.beginPath();
  x.moveTo(0, 15);
  x.bezierCurveTo(10, 9, 13, -6, 6, -13);
  x.bezierCurveTo(3, -16, 1, -14, 0, -11);
  x.bezierCurveTo(-1, -14, -3, -16, -6, -13);
  x.bezierCurveTo(-13, -6, -10, 9, 0, 15);
  x.closePath();
  x.fill();
  x.stroke();
  return c;
}

/**
 * Fixed full-viewport canvas of gently tumbling blossom petals (~20 desktop,
 * ~10 mobile). Renders nothing under prefers-reduced-motion. pointer-events none.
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
    const sprites = [sprite(0), sprite(1)];

    let w = 0, h = 0, dpr = 1;
    const petals: Petal[] = [];
    const make = (initial: boolean): Petal => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : -24,
      s: 9 + Math.random() * 9,
      a: 0.5 + Math.random() * 0.4,
      vy: 20 + Math.random() * 26,
      ph: Math.random() * Math.PI * 2,
      sw: 16 + Math.random() * 30,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 1.6,
      flip: 0.6 + Math.random() * 1.2,
      v: Math.random() < 0.35 ? 1 : 0,
    });
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      const n = w < 768 ? 10 : 20;
      if (petals.length > n) petals.length = n;
      while (petals.length < n) petals.push(make(true));
    };
    resize();
    window.addEventListener('resize', resize);

    let raf = 0, last = 0, t = 0;
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000 || 0.016, 0.05);
      last = now; t += dt;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const base = dark ? 0.85 : 0.95;
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        if (p.y > h + 24) { petals[i] = make(false); continue; }
        const px = p.x + Math.sin(t * 0.5 + p.ph) * p.sw;
        ctx.globalAlpha = p.a * base;
        ctx.setTransform(dpr, 0, 0, dpr, px * dpr, p.y * dpr);
        ctx.rotate(p.rot);
        // tumble: squash one axis to fake 3D flipping
        ctx.scale(Math.max(0.25, Math.abs(Math.cos(t * p.flip + p.ph))), 1);
        ctx.drawImage(sprites[p.v], -p.s / 2, -p.s / 2, p.s, p.s);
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
  }, [reduced]);

  if (reduced) return null;
  return (
    <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0" style={{ zIndex }} />
  );
}
