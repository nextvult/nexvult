import { Blossom, Loose, PetalDefs, useSvgId } from './shapes';

interface HeaderEdgeProps {
  className?: string;
}

/**
 * A few blossom sprigs and petals resting on the TOP edge of a rounded
 * element, in three irregular clumps (not a band). Mount inside a `relative`
 * parent without overflow-hidden (same mount point as SnowCap).
 */
export function HeaderEdge({ className = '' }: HeaderEdgeProps) {
  const id = useSvgId();
  const stem = { stroke: '#6B4A3A', strokeWidth: 1.4, strokeLinecap: 'round' as const, fill: 'none' };
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-4 bottom-full z-10 h-0 ${className}`}>
      {/* clump A: left sprig */}
      <svg className="absolute overflow-visible" style={{ left: '7%', bottom: -1 }} width="74" height="34" viewBox="0 0 74 34">
        <PetalDefs id={id} />
        <path d="M2 32 C14 28 24 24 38 20 C46 17.5 54 15 62 10" {...stem} />
        <path d="M30 22 C32 17 35 14 38 12" {...stem} strokeWidth={1} />
        <Blossom id={id} x={40} y={11} s={0.72} rot={14} />
        <Blossom id={id} x={63} y={9} s={0.52} rot={-20} open={0.9} />
        <Blossom id={id} x={20} y={23} s={0.42} rot={40} />
        <Loose id={id} x={9} y={28} s={0.55} rot={70} />
      </svg>
      {/* clump B: a few petals, centre-right */}
      <svg className="absolute overflow-visible" style={{ left: '52%', bottom: -3 }} width="46" height="14" viewBox="0 0 46 14">
        <PetalDefs id={id} />
        <Loose id={id} x={8} y={8} s={0.6} rot={-65} />
        <Loose id={id} x={21} y={9} s={0.5} rot={20} />
        <Loose id={id} x={34} y={7} s={0.7} rot={100} />
      </svg>
      {/* clump C: right corner sprig */}
      <svg className="absolute overflow-visible" style={{ right: '3%', bottom: -1 }} width="58" height="30" viewBox="0 0 58 30">
        <PetalDefs id={id} />
        <path d="M56 28 C46 26 38 22 28 16 C24 14 20 11 16 8" {...stem} />
        <Blossom id={id} x={18} y={9} s={0.62} rot={-8} />
        <Blossom id={id} x={36} y={19} s={0.44} rot={32} />
        <Loose id={id} x={48} y={26} s={0.5} rot={-40} />
      </svg>
    </div>
  );
}
