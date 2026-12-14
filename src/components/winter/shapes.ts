/**
 * Shared geometry for the winter layer (plain data, no imports, so it can be
 * reused by components and by offline preview scripts).
 */

/* ---------------- SnowCap ---------------- */
/** Height of the SnowCap viewBox. Flat bottom edge sits at y = CAP_BASE. */
export const CAP_H = 36;
export const CAP_BASE = 26;
export const CAP_END_W = 30;

/** Middle (stretchy) piece, viewBox `0 0 400 36`. Top profile starts and ends at y=12. Lumps rise to y=3. */
export const CAP_MID_TOP =
  'M0 12 C20 12 32 6 60 5 C86 4 98 11 124 10 C150 9 160 3 192 3 C222 3 232 10 262 9.5 C290 9 302 4.5 330 5 C356 5.5 370 11 400 12';
export const CAP_MID_FILL =
  `${CAP_MID_TOP} L400 ${CAP_BASE} L322 ${CAP_BASE} ` +
  // drip 1
  'C321 29 319.6 31 317 31.2 C314.4 31 313 29 312 26 ' +
  `L142 ${CAP_BASE} ` +
  // drip 2 (tiny)
  'C141 28 140 29.2 138 29.3 C136 29.2 135 28 134 26 ' +
  `L0 ${CAP_BASE} Z`;
/** Soft inner shade: lumpy darker band at the base of the pile (clipped by nothing, fills to the base). */
export const CAP_MID_SHADE =
  `M0 ${CAP_BASE} L0 20 C30 17 50 21 84 19 C112 17.5 130 20.5 160 19 C192 17.4 214 14.5 250 17 C282 19.2 300 17 330 18.5 C362 20 382 17.5 400 19 L400 ${CAP_BASE} Z`;
/** Highlight ridge just under the top profile, gives volume. */
export const CAP_MID_RIDGE =
  'M26 9.5 C50 7.5 76 8.5 110 9 C140 9.4 160 6.5 196 6.6 C230 6.7 250 10.5 290 9.4 C316 8.7 340 7.8 372 10.2';

/** Left end blob, viewBox `0 0 30 36`: rounded and drooping below the base to wrap over a rounded pill end. Mirrored on the right. */
export const CAP_END_TOP = 'M0 30.5 C-1 23 3 16.5 11 13.5 C16 11.8 23 12 30 12';
export const CAP_END_FILL = `${CAP_END_TOP} L30 ${CAP_BASE} L13 ${CAP_BASE} C10 29.5 5 32.5 0 30.5 Z`;
export const CAP_END_SHADE = `M30 ${CAP_BASE} L30 21 C24 19.5 17 20.5 11 23 C8 24.5 5 28 1 30 C5 32 10 29.5 13 ${CAP_BASE} Z`;

/* ---------------- SnowDrift ---------------- */
/** viewBox `0 0 1200 80`; back layer (cooler) and front layer (brighter). */
export const DRIFT_BACK =
  'M0 80 L0 46 C60 34 110 28 180 32 C260 37 300 52 380 48 C470 43 520 22 620 20 C720 18 760 40 850 44 C940 48 1000 30 1080 26 C1130 24 1170 30 1200 36 L1200 80 Z';
export const DRIFT_FRONT =
  'M0 80 L0 58 C50 52 100 46 170 50 C240 54 290 66 370 63 C450 60 500 44 590 42 C680 40 730 56 820 60 C910 64 980 52 1060 48 C1120 45 1165 50 1200 56 L1200 80 Z';
export const DRIFT_RIDGE =
  'M0 58 C50 52 100 46 170 50 C240 54 290 66 370 63 C450 60 500 44 590 42 C680 40 730 56 820 60 C910 64 980 52 1060 48 C1120 45 1165 50 1200 56';

/* ---------------- Icicles ---------------- */
/** Deterministic PRNG so SSR and client agree. */
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface IcicleSpec {
  /** 0..100 (% of container width) */
  left: number;
  /** px */
  width: number;
  /** px */
  height: number;
  /** whether this one carries the rare drip */
  drip: boolean;
  /** drip delay in seconds */
  delay: number;
}

export function makeIcicles(count: number, maxLength: number, seed: number, positions?: number[]): IcicleSpec[] {
  const rnd = mulberry32(seed);
  const out: IcicleSpec[] = [];
  if (positions) count = positions.length;
  const slot = 100 / count;
  for (let i = 0; i < count; i++) {
    const long = rnd() > 0.65;
    const h = Math.round(maxLength * (long ? 0.8 + rnd() * 0.2 : 0.35 + rnd() * 0.3));
    out.push({
      left: positions ? positions[i] : +(slot * i + slot * (0.2 + rnd() * 0.6)).toFixed(2),
      width: Math.round(3.5 + (h / maxLength) * 3.5),
      height: h,
      drip: false,
      delay: 0,
    });
  }
  // pick the longest one to carry the drip
  let li = 0;
  out.forEach((o, i) => { if (o.height > out[li].height) li = i; });
  out[li].drip = true;
  out[li].delay = 3 + rnd() * 5;
  return out;
}

/** Icicle path in a (w x h) box: wide at top, tapering with slight curve. */
export function iciclePath(w: number, h: number): string {
  const c = w / 2;
  return (
    `M0 0 L${w} 0 C${w} ${h * 0.35} ${c + w * 0.18} ${h * 0.7} ${c + 0.3} ${h} ` +
    `C${c - w * 0.12} ${h * 0.72} 0 ${h * 0.3} 0 0 Z`
  );
}

/* ---------------- FrostCorner ---------------- */
function branch(
  x: number, y: number, ang: number, len: number, depth: number, out: string[],
): void {
  const ex = x + Math.cos(ang) * len;
  const ey = y + Math.sin(ang) * len;
  out.push(`M${x.toFixed(1)} ${y.toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}`);
  if (depth <= 0) return;
  for (const t of [0.38, 0.68]) {
    const bx = x + (ex - x) * t;
    const by = y + (ey - y) * t;
    const bl = len * (0.42 - t * 0.2);
    branch(bx, by, ang + 0.95, bl, depth - 1, out);
    branch(bx, by, ang - 0.95, bl, depth - 1, out);
  }
}

/** Frost crystal fan from the (0,0) corner, fits viewBox `0 0 120 120`. */
export const FROST_PATH = (() => {
  const out: string[] = [];
  branch(0, 0, Math.PI / 4, 112, 2, out);
  branch(0, 0, Math.PI / 4 - 0.55, 74, 1, out);
  branch(0, 0, Math.PI / 4 + 0.55, 74, 1, out);
  branch(0, 0, 0.06, 50, 1, out);
  branch(0, 0, Math.PI / 2 - 0.06, 50, 1, out);
  return out.join('');
})();
/** Fine concentric frosted arcs. */
export const FROST_ARCS = 'M34 0 A34 34 0 0 1 0 34 M64 0 A64 64 0 0 1 0 64 M92 0 A92 92 0 0 1 0 92';

/* ---------------- LogoSnowCap ---------------- */
/** In the logo's own coordinate system (viewBox `0 0 112 96`). */
export const LOGO_CAP_ARCH =
  'M12 33 C10.5 30 11.5 26 14 21.5 C19 11 31 0 47 -1 C63 -2 76 8 81 21 C83 26 83.5 30 81.5 33 C79.5 35 77 32 75.5 29 C74 26 71 25 68 24 C64.5 23 62 26 59 24 C56 22 53 17.5 49 17.5 C44 17.5 41.5 22.5 38 24.5 C34.5 26.5 32 23 29 25 C26 27 25 32 22 32 C19.5 32 19 28.5 17 29.5 C15 30.5 14.5 34 12 33 Z';
export const LOGO_CAP_BLADE =
  'M82 10 C81 4 86 0.5 93 0 C100 -0.5 107 2.5 108 8.5 C108.3 11 106.5 12 105 10.5 C103.5 9 102 11.5 99.5 11 C97 10.5 96.5 8 94 8.8 C91.5 9.6 91 13 88.5 12.5 C86.5 12 86 9 84.5 10 C83.5 10.8 82.8 11.6 82 10 Z';

/* ---------------- Clumps (irregular snow heaps) ---------------- */
/**
 * One soft asymmetric heap in a (w x (h + droop)) box. The flat base sits at y = h;
 * `droop` makes the left foot hang below the base (to wrap over a rounded corner).
 * `p` (0.3..0.55) is the x position of the main peak as a fraction of w.
 */
export function clumpPath(w: number, h: number, p: number, sink = 0, drop: (x: number) => number = () => 0): string {
  const f = (n: number) => n.toFixed(1);
  const H = h;
  const B = H + sink; // base line (sunk slightly into the surface it sits on)
  const d0 = drop(0);
  // bottom edge from the right end back to the foot, following the surface curve
  const steps = 8;
  const foot: string[] = [];
  const xEnd = w * 0.3;
  for (let i = 0; i <= steps; i++) {
    const x = xEnd * (1 - i / steps);
    foot.push(`L${f(x)} ${f(B + drop(x))}`);
  }
  return (
    `M0 ${f(B + d0)} C0 ${f(H - H * 0.1)} ${f(w * 0.06)} ${f(H * 0.5)} ${f(w * 0.2)} ${f(H * 0.42)} ` +
    `C${f(w * (p - 0.12) + w * 0.02)} ${f(H * 0.38)} ${f(w * (p - 0.1))} ${f(H * 0.02)} ${f(w * p)} 0 ` +
    `C${f(w * (p + 0.13))} ${f(H * 0.01)} ${f(w * (p + 0.17))} ${f(H * 0.4)} ${f(w * (p + 0.3))} ${f(H * 0.46)} ` +
    `C${f(w * (p + 0.4))} ${f(H * 0.5)} ${f(w * 0.9)} ${f(H * 0.62)} ${f(w * 0.96)} ${f(H * 0.84)} ` +
    `C${f(w * 0.99)} ${f(H * 0.93)} ${f(w)} ${f(H)} ${f(w)} ${f(B)} ` +
    `L${f(xEnd + 0)} ${f(B)} ${foot.join(' ')} Z`
  );
}

export interface ClumpSpec {
  /** left offset in % (use r for right anchoring instead) */
  l?: number;
  r?: number;
  w: number;
  h: number;
  p: number;
  flip?: boolean;
  droop?: number;
}
