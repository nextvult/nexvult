'use client';

import { useEffect, useRef } from 'react';
import type Lenis from 'lenis';
import 'lenis/dist/lenis.css';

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
      if (hash.length < 2) return;
      let target: Element | null = null;
      try {
        target = document.querySelector(decodeURIComponent(hash));
      } catch {
        return;
      }
      if (!target) return;
      e.preventDefault();
      // Lenis honours the sections' CSS scroll-margin-top (--header-offset), so no extra offset
      // is needed. If the mobile menu is open, wait for it to collapse
      // (it shifts the layout) before measuring the target.
      const go = () => {
        const opts = { offset: 0, duration: 1.05, easing: (t: number) => 1 - Math.pow(1 - t, 3) };
        if (hash === '#home') lenis.scrollTo(0, opts);
        else lenis.scrollTo(target as HTMLElement, opts);
      };
      if (document.getElementById('mobile-nav')) setTimeout(go, 280);
      else go();
      history.pushState(null, '', hash);
      if (target instanceof HTMLElement && target.tabIndex < 0 && !target.hasAttribute('tabindex')) {
        target.setAttribute('tabindex', '-1');
      }
      (target as HTMLElement).focus?.({ preventScroll: true });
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
