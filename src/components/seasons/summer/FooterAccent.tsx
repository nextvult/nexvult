import './summer.css';

interface FooterAccentProps { className?: string; }

const RAYS =
  'conic-gradient(from 188deg at 94% -4%, transparent 0deg, rgba(255,214,150,.9) 3deg, transparent 9deg, transparent 15deg, rgba(255,226,175,.7) 17deg, transparent 22deg, transparent 31deg, rgba(255,205,135,.8) 34deg, transparent 38deg, transparent 49deg, rgba(255,222,165,.6) 52deg, transparent 56deg, transparent 90deg)';
const FADE = 'radial-gradient(ellipse 34% 60% at 94% 0%, #000 0%, transparent 72%)';

/**
 * Faint warm god rays from the footer card's top-right corner (clear of the wordmark). Very low opacity,
 * irregular widths. Place inside the `relative overflow-hidden rounded-*` card.
 */
export function FooterAccent({ className = '' }: FooterAccentProps) {
  return (
    <div
      aria-hidden="true"
      className={`summer-rays pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] opacity-[0.08] dark:opacity-[0.07] ${className}`}
      style={{ backgroundImage: RAYS, WebkitMaskImage: FADE, maskImage: FADE, mixBlendMode: 'screen' }}
    />
  );
}
