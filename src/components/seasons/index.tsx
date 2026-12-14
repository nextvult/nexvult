'use client';

import { lazy, Suspense, type ComponentType } from 'react';
import { useSeason, type Season } from './config';

export { useSeason, getSeason, seasonNeedsHeaderRoom, type Season } from './config';

type Piece = 'Background' | 'HeaderEdge' | 'LogoAccent' | 'FooterAccent';

/** One lazily loaded component per (season, piece): only the active season's code is fetched. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyComp = ComponentType<any>;
const loaders: Record<Season, Record<Piece, AnyComp>> = {
  winter: mk(() => import('./winter')),
  spring: mk(() => import('./spring')),
  summer: mk(() => import('./summer')),
  autumn: mk(() => import('./autumn')),
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mk(load: () => Promise<any>): Record<Piece, AnyComp> {
  const one = (k: Piece): AnyComp => lazy(() => load().then((m) => ({ default: m[k] as AnyComp })));
  return { Background: one('Background'), HeaderEdge: one('HeaderEdge'), LogoAccent: one('LogoAccent'), FooterAccent: one('FooterAccent') };
}

function useSlot(piece: Piece): AnyComp | null {
  const season = useSeason();
  return season ? loaders[season][piece] : null;
}

export function SeasonBackground() {
  const C = useSlot('Background');
  return C ? <Suspense fallback={null}><C /></Suspense> : null;
}
export function SeasonHeaderEdge({ scrolled }: { scrolled?: boolean }) {
  const C = useSlot('HeaderEdge');
  return C ? <Suspense fallback={null}><C scrolled={scrolled} /></Suspense> : null;
}
export function SeasonLogoAccent({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const C = useSlot('LogoAccent');
  return C ? <Suspense fallback={null}><C size={size} /></Suspense> : null;
}
const WinterHeroSnow = lazy(() => import('./winter').then((m) => ({ default: m.HeroSnow })));
const WinterFrostCorner = lazy(() => import('./winter').then((m) => ({ default: m.FrostCorner })));

/** Winter-only extras (hero arch snow, FAQ frost corner): nothing is fetched in other seasons. */
export function SeasonHeroSnow({ isDark }: { isDark: boolean }) {
  return useSeason() === 'winter' ? <Suspense fallback={null}><WinterHeroSnow isDark={isDark} /></Suspense> : null;
}
export function SeasonFrostCorner(props: { corner: 'tr' | 'tl' | 'br' | 'bl'; size?: number }) {
  return useSeason() === 'winter' ? <Suspense fallback={null}><WinterFrostCorner {...props} /></Suspense> : null;
}
export function SeasonFooterAccent() {
  const C = useSlot('FooterAccent');
  return C ? <Suspense fallback={null}><C /></Suspense> : null;
}
