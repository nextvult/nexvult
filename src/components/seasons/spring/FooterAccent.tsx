import { Loose, PetalDefs, Blossom, useSvgId } from './shapes';

interface FooterAccentProps {
  className?: string;
}

/**
 * A few fallen petals in four small clumps near the bottom of the footer card.
 * Every clump is a fixed-pixel SVG anchored by a percentage offset, so petals
 * never scale or crop on very wide cards. Mount inside the card (relative,
 * rounded, overflow-hidden).
 */
export function FooterAccent({ className = '' }: FooterAccentProps) {
  const id = useSvgId();
  const base = 'absolute bottom-0 overflow-visible';
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 ${className}`}>
      <svg className={base} style={{ left: '4%' }} width="80" height="40" viewBox="45 0 80 40">
        <PetalDefs id={id} />
        <g opacity="0.92">
          <Loose id={id} x={70} y={30} s={0.9} rot={-50} />
          <Loose id={id} x={92} y={34} s={0.7} rot={30} />
          <Loose id={id} x={58} y={35} s={0.55} rot={110} o={0.8} />
          <Blossom id={id} x={118} y={33} s={0.5} rot={20} />
        </g>
      </svg>
      <svg className={base} style={{ left: '40%' }} width="50" height="40" viewBox="420 0 50 40">
        <PetalDefs id={id} />
        <g opacity="0.92">
          <Loose id={id} x={430} y={35} s={0.8} rot={75} />
          <Loose id={id} x={452} y={31} s={0.55} rot={-20} o={0.85} />
        </g>
      </svg>
      <svg className={base} style={{ left: '68%' }} width="70" height="40" viewBox="710 0 70 40">
        <PetalDefs id={id} />
        <g opacity="0.92">
          <Loose id={id} x={720} y={33} s={1} rot={-80} />
          <Loose id={id} x={748} y={36} s={0.7} rot={40} />
          <Loose id={id} x={770} y={31} s={0.55} rot={140} o={0.8} />
        </g>
      </svg>
      <svg className={base} style={{ right: '3%' }} width="50" height="40" viewBox="920 0 50 40">
        <PetalDefs id={id} />
        <g opacity="0.92">
          <Loose id={id} x={935} y={34} s={0.85} rot={15} />
          <Blossom id={id} x={958} y={32} s={0.46} rot={-30} />
        </g>
      </svg>
    </div>
  );
}
