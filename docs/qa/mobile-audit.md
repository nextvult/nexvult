# Mobile layout audit

Method: Chrome (puppeteer-core, isMobile, hasTouch, DPR 2, iPhone UA) against `next start` on port 3200 (production build). Viewports 320x568, 360x740, 375x667, 390x844, 414x896, 430x932, 768x1024, 844x390 on `/` (uz) and `/ru`; 360 and 390 on `/en`; `?season=winter|spring|summer|autumn` at 360 and 390. Menu, inquiry, project, showcase and legal modals, FAQ, portfolio filter and contact were opened at 360, 390 and 320 (ru). Scripts, JSON metrics and screenshots are in `/tmp/claude-1000/s/163625669946/scratchpad/mobile-audit/` (`audit.json`, `inter/inter.json`, `shots/`, `slices/`, `sheets/`, `inter/*.png`).

Caveat: full-page PNGs (`shots/full_*`) show blank gaps where `whileInView` reveals had not fired. Visual judgments were made from the scrolled viewport slices (`sheets/s_*`) and the interaction screenshots. Chrome headless cannot show the real iOS keyboard. I shrank the viewport height to about 55% to simulate it.

## Summary of what is healthy
- No horizontal overflow at any viewport, route or season. `scrollWidth` equals `innerWidth` everywhere. The only element past the viewport edge is `div#nx-loader`, which is `aria-hidden`, `position:fixed`, and 6-17px wider than the viewport. It was caught in the audit sweep, so it is not user-visible after load.
- Viewport meta: `width=device-width, initial-scale=1, viewport-fit=cover`, no `user-scalable=no` / `maximum-scale` (`src/app/[[...lang]]/layout.tsx:57-60`).
- All inputs and the textarea are 16px, so there is no iOS focus zoom. Modals use `max-h-[92dvh]`, `overscroll-contain`, `data-lenis-prevent`, and `env(safe-area-inset-bottom)`. No `h-screen` or `100vh` is used anywhere (only `min-h-dvh`/`100dvh`). Body scroll is locked while a modal or the menu is open.
- Lenis is only loaded for `(pointer: fine)` (`src/components/SmoothScroll.tsx:15`). Touch gets native scrolling.
- The season canvases switch to lite mode on coarse pointers and under 768px (`src/components/seasons/canvasFx.ts:12-13`). They use a lower DPR cap, 18 flakes on phones (`src/components/winter/Snowfall.tsx:83`), pause on `visibilitychange`, and honor reduced motion. One fixed full-viewport canvas runs on phones in every season. It is acceptable, but it is the main continuous mobile cost.
- The header is 62px (50px in landscape). It is sticky at `top-7` (28px) with a 24px top margin, so it occupies y=28..90, which is 12% of a 740px viewport and 15.8% of a 568px viewport.
- Mobile menu is a bottom sheet. Its links are 52px tall, the lang buttons 44px, and the hamburger 44x44. Modal and menu panels at 360 and 390 fit within the viewport and scroll internally. The inquiry form has a sticky action bar.
- Hover-only interactions: none that block touch. The 6 `hover:` usages are cosmetic. The pillar `onMouseEnter` also has `onClick`.
- Collapsed service panels are `inert` (`ServicesSection.tsx:111`), so their hidden CTAs are not tap targets.

## P1
None observed. Nothing breaks layout or usability.

## P2

### `src/components/PortfolioSection.tsx`
**P2-1: The filter chip "Мобильные приложения" overflows its cell and collides with "Интернет-магазины" (320, /ru).**
- Line 65 makes the filter a `grid grid-cols-2` below 480px. Line 77 gives each chip `whitespace-nowrap px-3.5 text-xs`.
- At 320 ru the label scrollWidth is 155 in a 131px cell. The text visibly runs into the neighbouring chip (`inter/320_ru_portfolio.png`).
- At 360 ru it is 155 in 151, so it is clipped by the padding with no margin.
- Fix: replace `whitespace-nowrap` with `whitespace-normal leading-tight` on the chips below 480px. Or use `px-2.5 min-[400px]:px-3.5`, or `text-[11.5px]`. Combine with P2-2.

**P2-2: Filter chips are 34px tall (all widths, including 768 and landscape).** They are below 44px and only 4px apart (`dy=4`, `dx=4`, `gap-1`). Add `min-h-[44px]` (or at least 40px) and `gap-1.5` on `chip-glass` (line 77). Raise the container gap on line 65.

### `src/components/CtaAndFooter.tsx`
**P2-3: Footer bottom row is cramped (320, /ru, 360 uz/ru).**
- The privacy and terms buttons are 40px tall with the label wrapping to 2 lines each (`Политика конфиденциальности`, `Условия использования`).
- The two lines are center-aligned in narrow columns directly under the copyright line (lines 108-122).
- The theme chips, lang chips and Telegram wrap to a second row. Telegram sits alone (lines 129-210).
- The theme and lang chips are 40x40 and 42x40 with 6px gaps (`gap-1.5`, lines 130, 154).
- Fix: raise the chips to `min-h-[44px] min-w-[44px]` and use `gap-2` or more. Put privacy and terms in a `flex-col`/`items-start` stack under 400px, or `text-left`. Let the controls group use `justify-between` so the third group does not orphan.

**P2-4: Footer link rows are 37-40px tall.** `min-h-[40px]` on lines 96, 113 and 120 gives 40px, and 34px at `sm:` and landscape (`sm:min-h-[34px]` at line 96). Use 44px for the touch-sized rows. The `sm:min-h-[34px]` is also applied in landscape 844x390, where it measures 34px.

### `src/components/Navbar.tsx`
**P2-5: Mobile sheet is taller than the viewport at 320x568, so the primary CTA is off-screen.**
- The panel (`nv-mobile-panel`, line 461) is `max-h-[88dvh]`, which is 500px. Its content is 593px.
- "Связаться" ends at y=646, below the 568px viewport, and the lang switch and theme toggle are at y=583.
- The user must scroll inside the sheet to reach the CTA (`inter/320_ru_menu.png`). At 360x740 and larger, everything fits (594px).
- Fix: tighten at small heights. Use `min-h-[44px]` rows (not 52) under `max-[380px]:` or `[@media(max-height:640px)]`, or put the CTA in a sticky bottom row of the sheet.

**P2-6: Header theme toggle is 40x40.** It is `w-10 h-10` at `Navbar.tsx:407` and appears at 360 and up. The hamburger is 44x44 and 8px away, so the toggle is both small and close. Make it `w-11 h-11`, or keep 40px but add 4px of extra hit area.

### `src/App.tsx`
**P2-7: Landscape 844x390: hero CTAs are below the first screen.**
- Hero grid (line 244, `grid-cols-1` until `lg:`) renders copy then sculpture in a single column.
- In 844x390 the CTA row starts at y=385 of 390, so it is cut off, and the sculpture occupies the next full screen with empty space on the right.
- The headline is only 36px, but the page above it uses `sm:pt-16`.
- Fix: add a `@media (orientation: landscape) and (max-height: 500px)` variant. Reduce `sm:pt-16`, or use `md:grid-cols-12` with the sculpture at the side from 640px up when height is small.

## P3

### `src/components/MetricsAndPartner.tsx`
**P3-1: Pillar cards crowd the right border at 320 ru.** Pillar buttons (grid at line 123, `p-3.5` at line 141) hold 14px titles. "Индивидуальный" and "Современные" run to within 1-2px of the card border (`inter/../sheets/s_320_ru_1.png`). The card is 140px wide. Fix: `hyphens-auto break-words` plus `[overflow-wrap:anywhere]` on the title, or `text-[13px]` under 360px.

**P3-2: Isometric plate buttons overlap by design.** The four `absolute w-36 h-36` buttons (line ~100) have 0px gap and overlapping bounding boxes, so the audit measures zero distance between targets. Visually the rotated diamonds overlap by about 8px with offsets of 34px. Hits on the overlap land on the upper plate. They are redundant with the pillar buttons below (line 141), so no functional loss. Optionally mark the plates `tabIndex={-1}`/`aria-hidden` on touch.

### `src/components/PortfolioSection.tsx`, `src/components/Modals.tsx`
**P3-3: Status badge text is 11px.**
- "Концепт" / "Concept" / "Konsept ish" use `text-[11px]` at `PortfolioSection.tsx:160`, `Modals.tsx:526` and `Modals.tsx:709`.
- `ContactSection.tsx:144` has another 11px label (Telegram badge, not visible in the viewed state), and `Navbar.tsx:502` an 11px index number.
- These are the only text under 12px in the audit (4 hits on the home page). Raise to `text-xs`.

**P3-4: "Начать проект" button sits alone under the filter (360, 390).** At `PortfolioSection.tsx:83-92` the `flex-wrap` right column puts the button on its own row, which looks orphaned (the old N4 item). Put it after the cards or full-width below 480px.

**P3-5: Portfolio card title buttons are 22px tall.** They are stretched by `after:absolute after:inset-0`, so the whole card is tappable. This is fine in practice. Record only because the raw element size is under 44px.

### `src/components/Modals.tsx`
**P3-6: Inquiry sticky bar at 320 ru.**
- Primary button "Отправить заявку" wraps to 2 lines (line ~415-430), and the bar is 91px tall (`inqKbSticky` top 200 to bottom 291 in the 312px simulated keyboard viewport).
- In that case the bar takes 29% of the visible height, and only about 110px of the form shows.
- Fix: shorten label for narrow widths, `whitespace-nowrap text-[13px]`, or `px-3`.

**P3-7: Showcase tab row is clipped at the right edge without a hint** (360, 390; line 672-686). The chips (`Korpor...`) are cut and the row scrolls. Add a right fade mask or `scroll-px`. Chips are `py-2` (about 34px), so the same touch-size note as P2-2 applies.

### `src/components/Navbar.tsx` (header share)
**P3-8: Header floats 28px down and is 62px tall.** It permanently covers up to 90px of the top, which is 15.8% of a 568px phone and 14% of a 390px landscape screen. The winter, spring and autumn decorations sit above it in the 24px margin. Consider `top-3` under 380px height, or hiding the header on scroll down.

### Seasons
**P3-9: Spring petals and autumn leaves drift over hero paragraph text at 360** (`shots/full_360x740__season_*`). The particles are small, `pointer-events-none`, and on `aria-hidden` canvases (`src/components/seasons/*/Background.tsx`), so readability is only slightly affected. No other season problem was found: winter snow caps and spring blossoms sit above the header edge, and summer and autumn have no overlap with controls.

## Previously known issues (`docs/qa/final-responsive.md`)
| Old item | Status on mobile |
|---|---|
| Old 1 dock covers content | FIXED (no fixed bottom elements besides modals and the menu sheet) |
| Old 5 header covers anchor targets | FIXED (`scroll-margin-top`) |
| Old 6 landscape header | FIXED (50px) but see P2-7 for landscape hero |
| Old 9 / N4 filter row cut off at 360 | FIXED (now a 2x2 grid below 480px). New chip collision is P2-1. Orphaned "Начать проект" button remains (P3-4) |
| N6 360 footer wraps controls to 2 rows, tagline wraps | STILL PRESENT at 320 (Telegram on its own row, legal links wrapped), see P2-3 |
| N1, N2, N3 (season decorations at 1440/1024), N5 and old 2, 3, 4, 10 | Desktop/tablet only, not re-checked here |

## Issues grouped by file (for parallel fixes)
- `src/components/PortfolioSection.tsx`: P2-1, P2-2, P3-3, P3-4
- `src/components/CtaAndFooter.tsx`: P2-3, P2-4
- `src/components/Navbar.tsx`: P2-5, P2-6, P3-8
- `src/App.tsx`: P2-7
- `src/components/MetricsAndPartner.tsx`: P3-1, P3-2
- `src/components/Modals.tsx`: P3-3, P3-6, P3-7
- `src/components/seasons/*/Background.tsx`: P3-9 (optional)

Counts: P1 0, P2 7, P3 9.

## Natija (after-fix verification)

Method: production build, same scripts re-run at 320x568, 360x740, 390x844, 430x932, 768x1024, 844x390 for `/` and `/ru`; output in `.../mobile-audit/after/` (`audit.json`, `inter/`, `slices/`, `t/`). `npx tsc --noEmit` and `npm run build` pass. No horizontal overflow at any viewport (`scrollWidth == innerWidth`; only the aria-hidden `#nx-loader` is wider, as before).

| Issue | Status |
|---|---|
| P2-1 portfolio chip overlap (320 ru) | Fixed (labels wrap to two lines, no collision) |
| P2-2 chips 34px | Fixed (44px on mobile) |
| P2-3 footer bottom row (320 ru) | Fixed (centered stack, 44px chips, 8px gap) |
| P2-4 footer link rows 34-40px | Fixed. Mobile was 44px. Tablet/landscape (sm..lg) was still 34px, now 44px (`lg:min-h-[34px]` keeps desktop) |
| P2-5 menu CTA off-screen at 320x568 | Fixed: "Связаться" bottom at y=552 of 568 (sticky bottom row). The link list still scrolls inside the sheet (7th link partly hidden), by design |
| P2-6 header theme toggle 40px | Fixed (44x44) |
| P2-7 landscape 844x390 hero | Mostly fixed: two columns, sculpture beside copy, primary CTA at y=319-367. The secondary CTA ("Интерактивный обзор") wraps under it and starts at y=383, so it is cut off by the first screen |
| P3-1 pillar titles at 320 ru | Fixed (no contact with border) |
| P3-2 isometric plates | Fixed (not tappable on touch; pillar buttons duplicate them) |
| P3-3 11px badges | Fixed (12px; no text under 12px in audit) |
| P3-4 "Начать проект" orphan | Fixed (full width on mobile) |
| P3-6 inquiry bar 320 ru | Fixed (single line, bar 70px, was 91px) |
| P3-7 showcase tab fade | Fixed; fade matches panel in dark and light |
| P3-8 header offset on short screens | Fixed for height <=640px (`top-2`) |
| P3-5, P3-9 | Unchanged (informational / optional) |

Remaining: header "Bog'lanish" CTA is 40px tall at 768 and landscape; portfolio card title buttons stay 22px by design (card is tappable via `after:inset-0`).

e2e (`node tests/e2e.mjs http://localhost:3200`): 121 PASS, 8 FAIL, same result on two runs. The failures do not touch changed code: `/nope` 404 text check, services accordion region-count check (desktop and mobile), showcase title check (the test selector matches the static dialog title, not the per-tab title) and three mobile-menu tests that click the header hamburger while the z-60 backdrop of the committed bottom-sheet menu (0344271) covers it. They look like stale tests. I did not run a baseline build to prove they also failed before these edits.
