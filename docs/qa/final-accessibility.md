# Final accessibility re-check (WCAG 2.2 AA)

Method: production build on :3192, axe-core (wcag2a/aa, 21a/aa, 22aa, best-practice) via puppeteer. Matrix: dark and light, uz/ru/en (localStorage `nexvult-lang`), Inquiry, Showcase, Portfolio case and Privacy modals (dark and light), 390px mobile menu (dark and light), `?season=winter` and `?season=autumn` (dark and light). Keyboard, focus-ring and reduced-motion checks were scripted. No source files were edited.

## Re-test of docs/qa/accessibility.md

| # | Sev | Item | Status | Evidence |
|---|-----|------|--------|----------|
| 1 | High | Light green text 2.91:1 (hero/services/metrics) | FIXED | axe: zero color-contrast violations in light in uz/ru/en, winter, autumn and all modals |
| 2 | High | Light eyebrow greens 3.11:1 | FIXED | same as #1 |
| 3 | High | LegalModal has no Escape | FIXED | Escape closes Privacy dialog; Modals.tsx:741 |
| 4 | Med | Dialogs have no accessible name | FIXED | all four dialogs carry `aria-labelledby` (Modals.tsx:208,471,629,757); axe clean |
| 5 | Med | Language button label ignores visible text (2.5.3) | STILL OPEN (new form) | the old mobile button is gone, but the new segmented control has the same defect, see N1 |
| 6 | Med | Hardcoded English aria-labels | FIXED | labels now come from `t()` / copy dictionaries (Navbar.tsx:157,169,252; CtaAndFooter; Modals L.*). Residual: lang button labels, see N1 |
| 7 | Med | `article role=button` | FIXED | article is plain; real `<button>` with `after:inset-0` (PortfolioSection.tsx:169); axe clean |
| 8 | Med | Fake tablist in portfolio filter | FIXED | now `role=group` plus `aria-pressed` buttons (PortfolioSection.tsx:64-76) |
| 9 | Med | Focus not moved to first invalid field | STILL OPEN | after an empty submit the focus stays on the submit button (`BUTTON#`). Alerts and `aria-invalid` (3) are correct |
| 10 | Low | Required fields not marked | STILL OPEN | no `required`/`aria-required`, no visible marker |
| 11 | Low | Placeholder #8E958C on #F7F8F5 (about 3:1) | STILL OPEN | Modals.tsx:292,319,389 unchanged |
| 12 | Low | Page behind modal not inert | STILL OPEN | header/main/footer have neither `inert` nor `aria-hidden` while a dialog is open |
| 13 | Low | h3/h4 dialog headings | STILL OPEN (accepted) | Modals.tsx:222,517,643,769. Cosmetic; acceptable |
| 14 | Low | 32px close buttons | FIXED | Inquiry/Case/Showcase close buttons are now 36px. The Legal close (Modals.tsx:776) is still w-8 h-8 (32px), but it passes 2.5.8 |
| 15 | Info | Tab wraps via BODY | n/a | normal |
| 16 | Med | Light focus ring about 1.5:1 | FIXED | globals.css:21-27,108-115 use #3A7000 in light (about 5.3:1 on #F6F7F4) and #A8F518 in dark. Measured computed outlines: rgb(58,112,0) light, rgb(168,245,24) dark. The portfolio card uses a `focus-within` ring-[#3A7000] (verified in a screenshot) |

Counts: FIXED 9 (1,2,3,4,6,7,8,14,16), STILL OPEN 6 (5, 9, 10, 11, 12, 13 which is accepted), 1 n/a (#15).

## Other checks (all pass unless noted)

- Axe, all matrix cells: the only violation anywhere is N1 (`label-content-name-mismatch`, 3 nodes per page). Zero contrast, name, role or landmark violations. Mobile menu at 390px: no horizontal scroll, `aria-expanded` toggles, focus moves to "Close menu", Escape closes it and focus returns to "Open menu".
- Seasons (winter, autumn): the decorative canvas is `aria-hidden` (inside an `aria-hidden` wrapper, `pointer-events-none`). No focusable element sits inside an `aria-hidden` subtree. No unlabelled canvas or SVG is exposed.
- Keyboard: skip link is the first stop ("Skip to content"), then NEXVULT > Services > Portfolio > FAQ > Contact > theme > UZ > RU > EN > Let's talk > ... in a logical order. Every one of 40 stops has a visible indicator (outline, or ring on the card wrapper).
- Language control: Enter and Space on UZ/RU/EN switch the language, `html lang` updates and `aria-pressed` follows the selection. Focus stays on the pressed button. It is a group with a label. Each button has `lang` set.
- Modals: focus moves inside, the dialog name is correct, Escape closes all four and focus returns to the trigger (verified in dark and light).
- Reduced motion (emulated): 0 canvases in winter and autumn (1 canvas in autumn without the preference), 0 running animations, transition durations 0.00001s.

## New findings

| # | Sev | WCAG | Location | Issue | Fix |
|---|-----|------|----------|-------|-----|
| N1 | Medium (axe: serious) | 2.5.3 Label in Name | `components/Navbar.tsx:43-44` (`aria-label={opt.native}` on buttons showing "UZ"/"RU"/"EN"); also the mobile menu instance (`.w-12.text-[13px]`); present in every language, theme and season | The accessible name ("English") does not contain the visible text ("EN"), so voice-control users saying "click EN" fail. This is the same defect as #5. | Remove `aria-label` and use `<span class="sr-only">` or `aria-label="EN, English"` (visible text first). Keep `lang` and `title`. |
| N2 | Low | 1.4.3 | `app/not-found.tsx:12` `text-[#5CA300]` 14px "404" in light theme (about 2.9:1); `NexvultLogo.tsx:73` `#69B500` (logo text, exempt) | The 404 page does not pass contrast. axe was not run on it. | Use `text-[#3F7A00]` in light. |
| N3 | Low | 3.3.7 / 3.3.2 | `Modals.tsx` inquiry fields | The first (hidden) input has an empty `id`. Fine, because it is the honeypot. Visible inputs have no `autocomplete` (`name`, `email`/`tel`). | Add `autocomplete="name"` and `autocomplete="email"` or `"tel"`. See WCAG 1.3.5 (identify input purpose). |

Counts: High 0, Medium 1, Low 2 (new). Open from before: 6 (1 Medium, 4 Low, 1 accepted).
