import { Clumps } from './Clumps';
import type { ClumpSpec } from './shapes';

const DESKTOP: ClumpSpec[] = [
  { l: 0, w: 300, h: 32, p: 0.5 },
  { l: 27, w: 130, h: 16, p: 0.4, flip: true },
  { l: 46, w: 260, h: 26, p: 0.45, flip: true },
  { l: 74, w: 90, h: 14, p: 0.5 },
  { r: 0, w: 320, h: 28, p: 0.5, flip: true },
];
const MOBILE: ClumpSpec[] = [
  { l: 0, w: 130, h: 26, p: 0.5 },
  { l: 44, w: 90, h: 14, p: 0.45, flip: true },
  { r: 0, w: 140, h: 24, p: 0.5, flip: true },
];

/**
 * A few uneven snow mounds along the BOTTOM edge of a card (flat bases are
 * pinned 6px below the edge, so the card should be rounded + overflow-hidden).
 */
export function SnowDrift({ className = '' }: { className?: string; height?: number }) {
  return (
    <div aria-hidden="true" className={`winter-snow winter-snow-shadow pointer-events-none absolute inset-x-0 z-10 ${className}`} style={{ bottom: -6, height: 0 }}>
      <div className="hidden sm:block"><Clumps specs={DESKTOP} dust={false} /></div>
      <div className="sm:hidden"><Clumps specs={MOBILE} dust={false} /></div>
    </div>
  );
}
