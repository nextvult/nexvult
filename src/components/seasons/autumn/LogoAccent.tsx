import { Leaf, LEAF_SHADOW } from './shapes';

interface LogoAccentProps {
  className?: string;
  /** Must match the NexvultLogo `size` prop. Default 'md'. */
  size?: 'sm' | 'md' | 'lg';
}

const DIMS = { sm: 'h-6 w-7', md: 'h-7 w-8', lg: 'h-9 w-10' } as const;

/**
 * One small leaf caught on the logo arch. Uses the logo's viewBox (0 0 112 96),
 * so it scales with the mark. Mount as a sibling of <NexvultLogo/> inside a
 * `relative inline-flex` wrapper.
 */
export function LogoAccent({ className = '', size = 'md' }: LogoAccentProps) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute left-0 top-0 z-10 ${DIMS[size]} ${className}`}>
      <svg viewBox="0 0 112 96" className="h-full w-full overflow-visible" style={{ filter: LEAF_SHADOW }}>
        <Leaf k="maple" c="rust" x={30} y={5} s={38} r={-38} v={0.8} />
      </svg>
    </span>
  );
}
