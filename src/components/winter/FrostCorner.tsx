import { FROST_ARCS, FROST_PATH } from './shapes';

type Corner = 'tl' | 'tr' | 'bl' | 'br';

interface FrostCornerProps {
  corner?: Corner;
  /** px size. Default 96. */
  size?: number;
  className?: string;
}

const FLIP: Record<Corner, string> = {
  tl: 'scale(1,1)', tr: 'scale(-1,1)', bl: 'scale(1,-1)', br: 'scale(-1,-1)',
};
const POS: Record<Corner, string> = {
  tl: 'left-0 top-0', tr: 'right-0 top-0', bl: 'left-0 bottom-0', br: 'right-0 bottom-0',
};

/**
 * Very faint frost-crystal pattern in a corner of a glass card/button.
 * Mount inside a `relative overflow-hidden rounded-*` parent (it is clipped by the radius).
 */
export function FrostCorner({ corner = 'tr', size = 96, className = '' }: FrostCornerProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={`winter-frost pointer-events-none absolute ${POS[corner]} ${className}`}
    >
      <g
        transform={FLIP[corner]}
        style={{ transformOrigin: '60px 60px' }}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
      >
        <path d={FROST_PATH} strokeWidth="1.2" />
        <path d={FROST_ARCS} strokeWidth="0.6" strokeDasharray="2 5" opacity="0.7" />
      </g>
    </svg>
  );
}
