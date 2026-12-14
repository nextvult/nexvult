import { Blossom, Loose, PetalDefs, useSvgId } from './shapes';

interface LogoAccentProps {
  /** Must match the NexvultLogo `size` prop. Default 'md'. */
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const DIMS = { sm: 'h-6 w-7', md: 'h-7 w-8', lg: 'h-9 w-10' } as const;

/**
 * Tiny blossom resting on the logo arch (uses the logo viewBox 0 0 112 96),
 * plus one petal on the blade. Mount inside a `relative inline-flex` wrapper
 * next to the logo, like LogoSnowCap.
 */
export function LogoAccent({ size = 'md', className = '' }: LogoAccentProps) {
  const id = useSvgId();
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute left-0 top-0 z-10 ${DIMS[size]} ${className}`}>
      <svg viewBox="0 0 112 96" className="h-full w-full overflow-visible">
        <PetalDefs id={id} />
        <Blossom id={id} x={30} y={10} s={1.05} rot={12} />
        <Loose id={id} x={50} y={2} s={0.8} rot={55} o={0.95} />
        <Loose id={id} x={96} y={4} s={0.75} rot={-30} />
      </svg>
    </span>
  );
}
