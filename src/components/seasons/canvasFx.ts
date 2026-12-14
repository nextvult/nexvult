/**
 * Shared plumbing for the fixed full-viewport season canvases (snow, petals, leaves, motes),
 * tuned so they stay cheap on phones:
 *  - "lite" mode on touch / small screens: lower DPR cap, fewer particles, ~30fps.
 *  - The canvas buffer is NOT reallocated when only the height shrinks/grows a little
 *    (mobile address bar showing/hiding during scroll fires `resize` constantly).
 *  - The loop pauses while the tab is hidden.
 */

export function isLiteDevice(): boolean {
  return (
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(max-width: 767px)').matches
  );
}

export interface CanvasSize { w: number; h: number; dpr: number; lite: boolean }

/**
 * Keeps the canvas sized to the viewport. `onSize` runs after every real reallocation.
 * Height-only changes on lite devices only reallocate when the viewport grows taller than
 * the current buffer, so URL-bar toggles while scrolling cost nothing.
 */
export function trackCanvasSize(
  canvas: HTMLCanvasElement,
  opts: { liteDpr?: number },
  onSize: (s: CanvasSize) => void,
): () => void {
  const s: CanvasSize = { w: 0, h: 0, dpr: 1, lite: false };
  const apply = () => {
    const lite = isLiteDevice();
    const dpr = Math.min(window.devicePixelRatio || 1, lite ? (opts.liteDpr ?? 1.5) : 2);
    const w = window.innerWidth;
    const vh = window.innerHeight;
    // Lite: keep the tallest height seen for this width (covers the collapsed-URL-bar viewport).
    const h = lite && w === s.w && dpr === s.dpr ? Math.max(vh, s.h) : vh;
    if (w === s.w && h === s.h && dpr === s.dpr && lite === s.lite) return;
    s.w = w; s.h = h; s.dpr = dpr; s.lite = lite;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    onSize(s);
  };
  apply();
  window.addEventListener('resize', apply);
  return () => window.removeEventListener('resize', apply);
}

/**
 * rAF loop with dt (seconds, clamped). Throttled to ~30fps when `lite()` is true.
 * Stops while the document is hidden. Returns a cleanup function.
 */
export function runLoop(frame: (dt: number) => void, lite: () => boolean): () => void {
  let raf = 0;
  let last = 0;
  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    const elapsed = now - last;
    // ~30fps on phones (small tolerance so 60Hz screens draw every other frame)
    if (lite() && elapsed < 30) return;
    last = now;
    frame(Math.min(elapsed / 1000 || 0.016, 0.05));
  };
  const start = () => {
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
  };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  const vis = () => (document.hidden ? stop() : start());
  document.addEventListener('visibilitychange', vis);
  if (!document.hidden) start();
  return () => {
    stop();
    document.removeEventListener('visibilitychange', vis);
  };
}
