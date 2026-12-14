import { Clumps } from './Clumps';
import type { ClumpSpec } from './shapes';

interface SnowCapProps {
  className?: string;
  /** Horizontal inset (px) from each side of the parent. Default 16. */
  inset?: number;
  /** Scales every heap. Default 1. */
  scale?: number;
  /** 'desktop' (5 heaps) or 'mobile' (3 smaller heaps). */
  variant?: 'desktop' | 'mobile';
  /** Corner radius (px) of the element the heaps sit on, so end heaps follow its curve. Default 32. */
  radius?: number;
}

const DESKTOP: ClumpSpec[] = [
  { l: 0, w: 150, h: 21, p: 0.42 },
  { l: 20, w: 64, h: 11, p: 0.5 },
  { l: 40, w: 200, h: 22, p: 0.45, flip: true },
  { l: 68, w: 84, h: 14, p: 0.35 },
  { r: 0, w: 130, h: 19, p: 0.5, flip: true },
];
const MOBILE: ClumpSpec[] = [
  { l: 0, w: 96, h: 15, p: 0.4 },
  { l: 44, w: 70, h: 10, p: 0.5, flip: true },
  { r: 0, w: 76, h: 13, p: 0.4, flip: true },
];

/**
 * A few irregular snow heaps on the TOP edge of a rounded element (not a
 * continuous band): bare edge, a thin dusting and 3-5 soft heaps of different
 * sizes; the end heaps droop over the rounded corners.
 * Mount inside a `relative` parent without overflow-hidden.
 */
export function SnowCap({ className = '', inset = 16, scale = 1, variant = 'desktop', radius = 32 }: SnowCapProps) {
  return (
    <div
      aria-hidden="true"
      className={`winter-snow winter-snow-shadow pointer-events-none absolute z-10 ${className}`}
      style={{ left: inset, right: inset, bottom: '100%', height: 0 }}
    >
      <Clumps specs={variant === 'desktop' ? DESKTOP : MOBILE} scale={scale} sink={1.5} radius={radius} inset={inset} />
    </div>
  );
}
