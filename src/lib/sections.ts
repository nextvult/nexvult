export const SECTION_IDS = ['home', 'services', 'portfolio', 'about', 'process', 'faq', 'contact'] as const;
export const SECTION_HASH_EVENT = 'nexvult:sectionhashchange';

export type SectionId = (typeof SECTION_IDS)[number];

export function isSectionId(value: string): value is SectionId {
  return (SECTION_IDS as readonly string[]).includes(value);
}

export function parseSectionHash(hash: string): SectionId | null {
  if (!hash.startsWith('#')) return null;
  const id = hash.slice(1);
  return isSectionId(id) ? id : null;
}

export function sectionHash(id: SectionId): string {
  return `#${id}`;
}

export function sectionScrollTop(id: SectionId): number {
  const el = document.getElementById(id);
  if (!el || id === 'home') return 0;
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  return Math.max(0, window.scrollY + el.getBoundingClientRect().top - margin);
}

export function focusSection(id: SectionId): void {
  const el = document.getElementById(id);
  if (!el) return;
  if (el.tabIndex < 0 && !el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
}

export function writeSectionHash(id: SectionId, mode: 'push' | 'replace' = 'push'): void {
  const url = `${window.location.pathname}${window.location.search}${sectionHash(id)}`;
  if (mode === 'replace') window.history.replaceState(null, '', url);
  else window.history.pushState(null, '', url);
  window.dispatchEvent(new CustomEvent<SectionId>(SECTION_HASH_EVENT, { detail: id }));
}

export function getVisibleSection(anchorRatio = 0.32): SectionId {
  const anchorY = window.innerHeight * anchorRatio;
  let current: SectionId = 'home';
  for (const id of SECTION_IDS) {
    const el = document.getElementById(id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.top > anchorY) break;
    current = id;
  }
  return current;
}
