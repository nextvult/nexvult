import { useId, useMemo } from 'react';
import { iciclePath, makeIcicles } from './shapes';

interface IciclesProps {
  className?: string;
  /** Number of icicles. Default 7 (use ~4 on mobile). */
  count?: number;
  /** Longest icicle in px. Default 22. */
  maxLength?: number;
  /** Explicit left positions in % (clustered arrangement); overrides count. */
  positions?: number[];
  /** Change for a different arrangement. */
  seed?: number;
  /** Rare single drip from the longest icicle (hidden under reduced motion). Default true. */
  drip?: boolean;
}

/**
 * Icicles hanging from a BOTTOM edge. Mount inside a `relative` parent:
 * they start at the parent's bottom edge (top:100%) and hang down.
 * Place along a card's top edge instead by wrapping in `top-0` + pass className="!top-0".
 */
export function Icicles({ className = '', count = 7, maxLength = 22, seed = 7, drip = true, positions }: IciclesProps) {
  const id = useId().replace(/:/g, '');
  const items = useMemo(() => makeIcicles(count, maxLength, seed, positions), [count, maxLength, seed, positions]);
  const g = `wic-${id}`;
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 z-10 ${className}`} style={{ top: '100%', height: maxLength }}>
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="winter-ice-top" />
            <stop offset="1" className="winter-ice-bot" />
          </linearGradient>
        </defs>
      </svg>
      {items.map((it, i) => (
        <svg
          key={i}
          width={it.width}
          height={it.height + (it.drip && drip ? 18 : 0)}
          viewBox={`0 0 ${it.width} ${it.height + (it.drip && drip ? 18 : 0)}`}
          className="absolute overflow-visible"
          style={{ left: `${it.left}%`, top: -1 }}
        >
          <path d={iciclePath(it.width, it.height)} fill={`url(#${g})`} />
          <path d={`M${it.width * 0.3} 1 L${it.width * 0.38} ${it.height * 0.55}`} stroke="#fff" strokeOpacity="0.7" strokeWidth="0.8" strokeLinecap="round" />
          {it.drip && drip && (
            <ellipse
              className="winter-drip-drop"
              cx={it.width / 2}
              cy={it.height + 1.5}
              rx="1.3"
              ry="1.9"
              fill="#bfe0fa"
              style={{ animationDelay: `${it.delay}s` }}
            />
          )}
        </svg>
      ))}
    </div>
  );
}
