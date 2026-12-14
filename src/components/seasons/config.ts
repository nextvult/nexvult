'use client';

import { useEffect, useState } from 'react';

export type Season = 'winter' | 'spring' | 'summer' | 'autumn';
export const SEASONS: readonly Season[] = ['winter', 'spring', 'summer', 'autumn'];

/** Dec–Feb winter, Mar–May spring, Jun–Aug summer, Sep–Nov autumn (local time). */
export function getSeason(date: Date = new Date()): Season {
  const m = date.getMonth();
  if (m === 11 || m <= 1) return 'winter';
  if (m <= 4) return 'spring';
  if (m <= 7) return 'summer';
  return 'autumn';
}

/** Seasons whose HeaderEdge sits ABOVE the header pill and needs vertical room. */
export function seasonNeedsHeaderRoom(season: Season | null): boolean {
  return season === 'winter' || season === 'spring' || season === 'autumn';
}

/**
 * SSR-safe: null until mounted (no hydration mismatch). Owner preview override:
 * `?season=spring|summer|autumn|winter` in the URL.
 */
export function useSeason(): Season | null {
  const [season, setSeason] = useState<Season | null>(null);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('season');
    setSeason(SEASONS.includes(q as Season) ? (q as Season) : getSeason());
  }, []);
  return season;
}
