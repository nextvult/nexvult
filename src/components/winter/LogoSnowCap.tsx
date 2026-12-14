import { useId } from 'react';
import { LOGO_CAP_ARCH, LOGO_CAP_BLADE } from './shapes';

interface LogoSnowCapProps {
  /** Must match the NexvultLogo `size` prop. Default 'md'. */
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const DIMS = { sm: 'h-6 w-7', md: 'h-7 w-8', lg: 'h-9 w-10' } as const;

/**
 * Snow pile on the logo mark's arch plus a dollop on the lime blade tip.
 * Uses the logo's own viewBox (0 0 112 96) with the same box size as the mark,
 * so it scales exactly. Mount as a sibling of <NexvultLogo/> inside a
 * `relative inline-flex` wrapper; it sits at left:0, top:0 of that wrapper
 * (the mark is the first child, so no extra offsets are needed).
 */
export function LogoSnowCap({ size = 'md', className = '' }: LogoSnowCapProps) {
  const id = useId().replace(/:/g, '');
  return (
    <span aria-hidden="true" className={`winter-snow pointer-events-none absolute left-0 top-0 z-10 ${DIMS[size]} ${className}`}>
      <svg viewBox="0 0 112 96" className="h-full w-full overflow-visible" style={{ filter: 'var(--winter-snow-shadow)' }}>
        <defs>
          <linearGradient id={`wlc-${id}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="30">
            <stop offset="0" style={{ stopColor: 'var(--winter-snow-top)' }} />
            <stop offset="1" style={{ stopColor: 'var(--winter-snow-bot)' }} />
          </linearGradient>
        </defs>
        <path d={LOGO_CAP_ARCH} fill={`url(#wlc-${id})`} stroke="var(--winter-snow-edge)" strokeWidth="1.8" />
        <path d={LOGO_CAP_BLADE} fill={`url(#wlc-${id})`} stroke="var(--winter-snow-edge)" strokeWidth="1.8" />
      </svg>
    </span>
  );
}
