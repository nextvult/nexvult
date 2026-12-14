import type { ReactElement } from 'react';

/** Leaf silhouettes in a 100x100 box, stem at the bottom centre. */
export type LeafKind = 'maple' | 'plane' | 'elm';

export const LEAF_PATH: Record<LeafKind, string> = {
  maple:
    'M50 5 L58 24 L72 17 L68 38 L91 33 L80 50 L95 58 L67 62 L69 75 L54 70 L54 97 L46 97 L46 70 L31 75 L33 62 L5 58 L20 50 L9 33 L32 38 L28 17 L42 24 Z',
  plane:
    'M50 7 L61 26 L79 19 L75 42 L95 50 L74 62 L70 81 L54 72 L54 97 L46 97 L46 72 L30 81 L26 62 L5 50 L25 42 L21 19 L39 26 Z',
  elm: 'M50 4 C70 18 82 44 70 66 C64 78 57 85 54 90 L54 97 L46 97 L46 90 C43 85 36 78 30 66 C18 44 30 18 50 4 Z',
};

export const LEAF_VEIN: Record<LeafKind, string> = {
  maple: 'M50 96 L50 12 M50 66 L22 46 M50 66 L78 46 M50 74 L32 68 M50 74 L68 68',
  plane: 'M50 96 L50 14 M50 70 L24 48 M50 70 L76 48 M50 76 L34 76 M50 76 L66 76',
  elm: 'M50 96 L50 10 M50 70 L36 52 M50 70 L64 52 M50 50 L40 36 M50 50 L60 36',
};

/** Muted autumn palette: amber, rust, ochre, brown, a little desaturated olive. */
export const COLORS = {
  amber: '#C98A2E',
  rust: '#A5502A',
  ochre: '#B58A34',
  brown: '#7E4A2A',
  wine: '#85402F',
  olive: '#7A7840',
} as const;
export type LeafColor = keyof typeof COLORS;

export interface LeafSpec {
  k: LeafKind;
  c: LeafColor;
  x: number;
  y: number;
  /** Rendered size (box edge). */
  s: number;
  /** Rotation, degrees. */
  r: number;
  /** Vertical squash (lying leaves are foreshortened). Default 1. */
  v?: number;
  /** Mirror horizontally. */
  f?: boolean;
}

/** One leaf: flat fill, a faint darker rim and vein lines. No glow. */
export function Leaf({ k, c, x, y, s, r, v = 1, f }: LeafSpec): ReactElement {
  const sc = s / 100;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${f ? -sc : sc} ${sc * v}) translate(-50 -50)`}>
      <path d={LEAF_PATH[k]} fill={COLORS[c]} stroke={COLORS[c]} strokeWidth="3" strokeLinejoin="round" />
      <path d={LEAF_PATH[k]} fill="none" stroke="rgba(30,15,5,0.28)" strokeWidth="1.6" strokeLinejoin="round" />
      <path d={LEAF_VEIN[k]} fill="none" stroke="rgba(30,15,5,0.34)" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

export const LEAF_SHADOW = 'drop-shadow(0 1px 1.2px rgba(0,0,0,0.32))';
