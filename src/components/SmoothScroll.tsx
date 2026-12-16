'use client';

import { useEffect, useRef } from 'react';
import type Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { focusSection, parseSectionHash, sectionScrollTop, writeSectionHash } from '../lib/sections';

/** Slow, buttery wheel scrolling (desktop). Touch keeps native scrolling. Skipped for reduced motion. */
export function SmoothScroll({ paused = false }: { paused?: boolean }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Only load Lenis for desktop pointers; touch devices keep native scrolling
    if (!window.matchMedia('(pointer: fine)').matches) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    import('lenis').then(({ default: Lenis }) => {
    if (cancelled) return;
    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 0.9,
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;
    if (pausedRef.current) lenis.stop();

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const hash = a.getAttribute('href') || '';
      const id = parseSectionHash(hash);
      if (!id) return;
      e.preventDefault();
      writeSectionHash(id, 'push');
      const go = () => {
        const opts = { duration: 1.05, easing: (t: number) => 1 - Math.pow(1 - t, 3) };
        lenis.scrollTo(sectionScrollTop(id), opts);
        focusSection(id);
      };
      if (document.getElementById('mobile-nav')) setTimeout(go, 280);
      else go();
    };
    document.addEventListener('click', onClick);

    cleanup = () => {
      document.removeEventListener('click', onClick);
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (paused) lenis.stop();
    else lenis.start();
  }, [paused]);

  return null;
}
