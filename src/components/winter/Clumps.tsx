import { useId } from 'react';
import { clumpPath, type ClumpSpec } from './shapes';

/**
 * Absolutely positioned snow heaps along a baseline. Parent must be `relative`
 * and have `height: 0` (SnowCap) or be the card (SnowDrift, via `bottom`).
 * Gaps between heaps get a very thin dusting. Colors come from .winter-snow vars.
 */
export function Clumps({ specs, scale = 1, sparkle = true, sink = 0, radius = 0, inset = 0 }: { specs: ClumpSpec[]; scale?: number; sparkle?: boolean; dust?: boolean; sink?: number; radius?: number; inset?: number }) {
  const id = useId().replace(/:/g, '');
  const g = `wcl-${id}`;
  // Bottom of a heap at distance x from the heap's foot: follows the pill's rounded end when
  // the heap is anchored at the very end (l:0 / r:0), flat (sink only) everywhere else.
  const drop = (c: ClumpSpec, x: number) => {
    if (!radius || (c.l !== 0 && c.r !== 0) || (c.l === undefined && c.r === undefined)) return 0;
    const xa = inset + x;
    return xa >= radius ? 0 : radius - Math.sqrt(Math.max(0, radius * radius - (radius - xa) ** 2));
  };
  return (
    <>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--winter-snow-top)' }} />
            <stop offset="0.55" style={{ stopColor: 'var(--winter-snow-mid)' }} />
            <stop offset="1" style={{ stopColor: 'var(--winter-snow-bot)' }} />
          </linearGradient>
        </defs>
      </svg>
      {specs.map((c, i) => {
        const w = c.w * scale;
        const h = c.h * scale;
        const d0 = drop(c, 0);
        const pos = c.r !== undefined ? { right: `${c.r}%` } : { left: `${c.l ?? 0}%` };
        return (
          <svg
            key={i}
            width={w}
            height={h + sink + d0}
            viewBox={`0 0 ${w} ${h + sink + d0}`}
            className="absolute overflow-visible"
            style={{ ...pos, bottom: -(sink + d0), transform: c.flip ? 'scaleX(-1)' : undefined }}
          >
            <path d={clumpPath(w, h, c.p, sink, (x) => drop(c, x))} fill={`url(#${g})`} />
          </svg>
        );
      })}
      {sparkle && specs.filter((c) => c.h >= 18).slice(0, 2).map((c, i) => (
        <span
          key={`s${i}`}
          className="winter-glint absolute h-[3px] w-[3px] rounded-full bg-white"
          style={{
            ...(c.r !== undefined ? { right: `${c.r}%`, marginRight: c.w * scale * 0.45 } : { left: `${c.l ?? 0}%`, marginLeft: c.w * scale * (c.flip ? 0.4 : c.p) }),
            bottom: c.h * scale * 0.6,
            animationDelay: `${i * 1.6}s`,
            boxShadow: '0 0 4px 1px rgba(255,255,255,0.9)',
          }}
        />
      ))}
    </>
  );
}
