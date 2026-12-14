import { Leaf, LEAF_SHADOW, type LeafSpec } from './shapes';

interface Clump { left: string; w: number; leaves: LeafSpec[]; }

/* Leaves lie on the edge: squashed vertically (v), bottoms near y = H. */
const H = 30;
const DESKTOP: Clump[] = [
  {
    left: '3%', w: 120,
    leaves: [
      { k: 'maple', c: 'rust', x: 30, y: 17.3, s: 30, r: -14, v: 0.55 },
      { k: 'plane', c: 'amber', x: 58, y: 16.5, s: 36, r: 12, v: 0.5 },
      { k: 'elm', c: 'ochre', x: 84, y: 15.9, s: 24, r: 78, v: 0.55 },
      { k: 'maple', c: 'brown', x: 46, y: 17.9, s: 20, r: 40, v: 0.6, f: true },
    ],
  },
  {
    left: '33%', w: 70,
    leaves: [
      { k: 'elm', c: 'olive', x: 24, y: 16.5, s: 22, r: -62, v: 0.55 },
      { k: 'maple', c: 'amber', x: 46, y: 17.1, s: 26, r: 24, v: 0.55 },
    ],
  },
  {
    left: '58%', w: 150,
    leaves: [
      { k: 'plane', c: 'wine', x: 36, y: 19.2, s: 30, r: 8, v: 0.5 },
      { k: 'maple', c: 'ochre', x: 68, y: 13.3, s: 38, r: -22, v: 0.5 },
      { k: 'maple', c: 'rust', x: 98, y: 17.2, s: 24, r: 30, v: 0.55, f: true },
      { k: 'elm', c: 'amber', x: 118, y: 19.0, s: 18, r: -80, v: 0.6 },
      { k: 'plane', c: 'brown', x: 80, y: 18.5, s: 18, r: -50, v: 0.6 },
    ],
  },
  {
    left: '90%', w: 56,
    leaves: [
      { k: 'maple', c: 'rust', x: 20, y: 18.8, s: 24, r: 18, v: 0.55 },
      { k: 'elm', c: 'ochre', x: 38, y: 18.5, s: 18, r: -70, v: 0.6 },
    ],
  },
];
const MOBILE: Clump[] = [
  {
    left: '5%', w: 90,
    leaves: [
      { k: 'maple', c: 'rust', x: 26, y: 19.4, s: 24, r: -14, v: 0.55 },
      { k: 'plane', c: 'amber', x: 50, y: 18.6, s: 28, r: 14, v: 0.5 },
      { k: 'elm', c: 'ochre', x: 70, y: 19.1, s: 18, r: 80, v: 0.55 },
    ],
  },
  {
    left: '66%', w: 80,
    leaves: [
      { k: 'maple', c: 'wine', x: 28, y: 18.3, s: 26, r: 20, v: 0.5, f: true },
      { k: 'elm', c: 'olive', x: 52, y: 18.4, s: 18, r: -64, v: 0.6 },
    ],
  },
];

function Clumps({ clumps }: { clumps: Clump[] }) {
  return (
    <>
      {clumps.map((c, i) => (
        <svg
          key={i}
          width={c.w}
          height={H}
          viewBox={`0 0 ${c.w} ${H}`}
          className="absolute overflow-visible"
          style={{ left: c.left, bottom: -3, filter: LEAF_SHADOW }}
        >
          {c.leaves.map((l, j) => <Leaf key={j} {...l} />)}
        </svg>
      ))}
    </>
  );
}

/**
 * A few leaves resting on the TOP edge of the header pill, in 2-4 irregular
 * clumps. Mount inside a `relative` parent without overflow-hidden.
 */
export function HeaderEdge({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute z-10 ${className}`}
      style={{ left: 16, right: 16, bottom: '100%', height: 0 }}
    >
      <div className="hidden sm:block"><Clumps clumps={DESKTOP} /></div>
      <div className="sm:hidden"><Clumps clumps={MOBILE} /></div>
    </div>
  );
}
