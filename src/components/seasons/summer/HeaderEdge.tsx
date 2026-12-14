import './summer.css';

interface HeaderEdgeProps { className?: string; }

/**
 * Sunlight catching the glass on the TOP edge of the header pill: two irregular,
 * hair-thin warm highlights with a faint specular spot. Not a glow.
 * Mount inside a `relative` rounded parent (pointer-events none).
 */
export function HeaderEdge({ className = '' }: HeaderEdgeProps) {
  const line = (extra: string) =>
    `absolute top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(240,176,80,0.55)_35%,rgba(235,160,60,0.8)_55%,transparent)] dark:bg-[linear-gradient(90deg,transparent,rgba(255,214,150,0.55)_35%,rgba(255,236,200,0.8)_55%,transparent)] ${extra}`;
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 z-10 h-3 ${className}`}>
      <span className={`${line('summer-sheen left-[17%] w-[19%]')}`} />
      <span className="summer-sheen absolute left-[27%] top-0 h-[3px] w-[3px] rounded-full bg-[rgba(235,165,70,0.9)] dark:bg-[rgba(255,226,170,0.8)]" />
      <span className={`${line('summer-sheen summer-sheen-b left-[66%] w-[9%]')}`} />
      <span className="summer-sheen summer-sheen-b absolute left-[70.5%] top-0 h-[2px] w-[2px] rounded-full bg-[rgba(235,165,70,0.85)] dark:bg-[rgba(255,226,170,0.8)]" />
    </div>
  );
}
