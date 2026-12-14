import { LOGO_CAP_ARCH } from './shapes';

/** Snow cap on the hero arch (winter only; loaded lazily via the seasons slot). */
export function HeroSnow({ isDark }: { isDark: boolean }) {
  return (
    <g transform="translate(30 14) scale(2.15 2.2) translate(-12 -7)" aria-hidden="true">
      <defs>
        <linearGradient id="heroSnow" x1="0" y1="0" x2="0" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.6" stopColor="#e6eef6" />
          <stop offset="1" stopColor="#bccde2" />
        </linearGradient>
      </defs>
      <path d={LOGO_CAP_ARCH} fill="url(#heroSnow)" stroke={isDark ? 'rgba(200,225,255,0.5)' : 'rgba(105,135,172,0.8)'} strokeWidth="0.7" />
    </g>
  );
}
