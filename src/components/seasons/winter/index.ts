import { createElement, Fragment, type ReactElement } from 'react';
import { Snowfall } from '../../winter/Snowfall';
import { SnowCap } from '../../winter/SnowCap';
import { Icicles } from '../../winter/Icicles';
import { SnowDrift } from '../../winter/SnowDrift';
import { LogoSnowCap } from '../../winter/LogoSnowCap';
import { HeroSnow } from '../../winter/HeroSnow';
import { FrostCorner } from '../../winter/FrostCorner';

export { HeroSnow, FrostCorner };

export const Background = Snowfall;
export const LogoAccent = LogoSnowCap;

/** Header edge: snow heaps + icicles. `scrolled` shrinks them slightly. */
export function HeaderEdge({ scrolled = false }: { className?: string; scrolled?: boolean }): ReactElement {
  return createElement(
    Fragment,
    null,
    createElement('div', { className: 'hidden sm:block lg:hidden', 'aria-hidden': true }, createElement(SnowCap, { inset: scrolled ? 20 : 16, scale: scrolled ? 0.8 : 1, radius: 22 })),
    createElement('div', { className: 'hidden lg:block', 'aria-hidden': true }, createElement(SnowCap, { inset: scrolled ? 20 : 16, scale: scrolled ? 0.8 : 1, radius: 31 })),
    createElement('div', { className: 'sm:hidden', 'aria-hidden': true }, createElement(SnowCap, { variant: 'mobile', inset: 12, radius: 22 })),
    createElement(
      'div',
      { className: 'hidden lg:block', 'aria-hidden': true },
      createElement(Icicles, { positions: [8, 10.4, 12.2, 44, 46.5, 49.5, 52, 86, 88.4], maxLength: scrolled ? 8 : 11 }),
    ),
  );
}

/** Footer card: icicles along the top, snow mounds along the bottom. */
export function FooterAccent(): ReactElement {
  return createElement(
    Fragment,
    null,
    createElement(Icicles, { className: '!top-0', positions: [7, 9, 11.2, 47, 49.6, 78, 80.2, 82.6], maxLength: 16 }),
    createElement(SnowDrift),
  );
}
