import { useId } from 'react';

/** Notched cherry petal, tip at origin pointing down, notch at y=-12. */
export const PETAL = 'M0 0 C-5 -4 -6.5 -10.5 -3.2 -12.8 C-1.7 -13.8 -0.6 -12.9 0 -11.8 C0.6 -12.9 1.7 -13.8 3.2 -12.8 C6.5 -10.5 5 -4 0 0 Z';
/** Loose single petal (ellipse-ish, slightly pointed) for fallen petals. */
export const LOOSE = 'M0 -6 C3.4 -5.2 5 -1.6 3 2.2 C1.8 4.4 0.6 6 0 6.6 C-0.8 5.6 -2.4 4.2 -3.2 2 C-4.6 -1.8 -3.2 -5.2 0 -6 Z';

export const PINK_TOP = '#FFF4F7';
export const PINK_BOT = '#F7B9CB';
export const PINK_EDGE = 'rgba(214,112,146,0.55)';
export const CORE = '#D96C8F';

/** Shared gradient defs. Reference as url(#<id>-p). */
export function PetalDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-p`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={PINK_TOP} />
        <stop offset="1" stopColor={PINK_BOT} />
      </linearGradient>
    </defs>
  );
}

/** Five-petal blossom centred at (x,y), radius ~13*s. */
export function Blossom({ id, x, y, s = 1, rot = 0, open = 1 }: { id: string; x: number; y: number; s?: number; rot?: number; open?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <path key={a} d={PETAL} transform={`rotate(${a}) scale(${open})`} fill={`url(#${id}-p)`} stroke={PINK_EDGE} strokeWidth="0.6" />
      ))}
      <circle r="2.2" fill={CORE} />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 4} cy={Math.sin((a * Math.PI) / 180) * 4} r="0.7" fill="#B84C70" />
      ))}
    </g>
  );
}

export function Loose({ id, x, y, s = 1, rot = 0, o = 1 }: { id: string; x: number; y: number; s?: number; rot?: number; o?: number }) {
  return <path d={LOOSE} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} fill={`url(#${id}-p)`} stroke={PINK_EDGE} strokeWidth="0.6" opacity={o} />;
}

export function useSvgId(): string {
  return 'sp' + useId().replace(/:/g, '');
}
