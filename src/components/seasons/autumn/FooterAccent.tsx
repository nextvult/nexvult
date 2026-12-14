import { Leaf, LEAF_SHADOW, type LeafSpec } from './shapes';

/* Pile in the bottom-right corner (lying leaves) + stray leaves to its left/above. */
const PILE: LeafSpec[] = [
  { k: 'plane', c: 'brown', x: 250, y: 96, s: 54, r: -8, v: 0.42 },
  { k: 'maple', c: 'wine', x: 296, y: 98, s: 50, r: 14, v: 0.42, f: true },
  { k: 'maple', c: 'rust', x: 214, y: 100, s: 40, r: 30, v: 0.45 },
  { k: 'elm', c: 'olive', x: 270, y: 90, s: 36, r: -64, v: 0.5 },
  { k: 'plane', c: 'amber', x: 236, y: 88, s: 44, r: 20, v: 0.45 },
  { k: 'maple', c: 'ochre', x: 282, y: 82, s: 40, r: -18, v: 0.48 },
  { k: 'elm', c: 'rust', x: 252, y: 78, s: 30, r: 52, v: 0.5 },
  { k: 'maple', c: 'amber', x: 218, y: 82, s: 30, r: -40, v: 0.5, f: true },
  { k: 'plane', c: 'ochre', x: 266, y: 70, s: 32, r: 8, v: 0.55 },
];
const STRAYS: LeafSpec[] = [
  { k: 'maple', c: 'amber', x: 176, y: 100, s: 28, r: -26, v: 0.6 },
  { k: 'elm', c: 'rust', x: 146, y: 62, s: 22, r: 70, v: 0.7 },
  { k: 'plane', c: 'olive', x: 190, y: 60, s: 20, r: 36, v: 0.9 },
];

/**
 * Small pile of leaves resting on the divider at the right of the nav-links row (desktop only, nothing interactive underneath), plus a
 * couple of stray leaves. Parent: `relative`, rounded + overflow-hidden.
 */
export function FooterAccent({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute right-6 bottom-[92px] z-0 hidden lg:block ${className}`}>
      <svg
        viewBox="110 44 210 66"
        className="h-auto w-[170px]"
        style={{ filter: LEAF_SHADOW }}
      >
        {STRAYS.map((l, i) => <Leaf key={`s${i}`} {...l} />)}
        {PILE.map((l, i) => <Leaf key={`p${i}`} {...l} />)}
      </svg>
    </div>
  );
}
