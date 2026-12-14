import './summer.css';

interface LogoAccentProps { className?: string; size?: 'sm' | 'md' | 'lg'; }

const PX = { sm: 9, md: 12, lg: 16 } as const;

/**
 * Tiny sun-glint on the logo blade tip. One-shot shimmer on mount (CSS,
 * disabled under prefers-reduced-motion, where it just rests static).
 * Mount inside a `relative inline-flex` logo wrapper; override position via className.
 */
export function LogoAccent({ className = '', size = 'md' }: LogoAccentProps) {
  const s = PX[size];
  return (
    <span
      aria-hidden="true"
      className={`summer-glint pointer-events-none absolute -right-1 -top-1 z-10 block ${className}`}
      style={{ width: s, height: s }}
    >
      <svg viewBox="0 0 20 20" width={s} height={s} className="block">
        <path stroke="#E8A94A" strokeWidth="0.8" strokeOpacity="0.7" d="M10 0 C10.6 6.4 13.6 9.4 20 10 C13.6 10.6 10.6 13.6 10 20 C9.4 13.6 6.4 10.6 0 10 C6.4 9.4 9.4 6.4 10 0Z" fill="#FFF6E0" />
        <circle cx="10" cy="10" r="1.6" fill="#fff" />
      </svg>
    </span>
  );
}
