# Accessibility audit (WCAG 2.2 AA)

Method: axe-core 4.x (wcag2a/aa, 21a/aa, 22aa, best-practice) via puppeteer on the production build. Run in dark and light themes, with each modal open (Inquiry, Showcase, Portfolio case, Privacy) and with the 390px mobile menu open. Keyboard, language, form and reduced-motion checks were scripted. No source files were edited. Paths are relative to `src/`.

## Findings

| # | Sev | WCAG | Selector / location | Issue | Fix |
|---|-----|------|---------------------|-------|-----|
| 1 | High | 1.4.3 | Light theme: `text-[#5CA300]` (App.tsx:~192 hero h1 accent, 53px, 2.91:1; ServicesSection h2 accent, 42px, 2.91:1; MetricsAndPartner.tsx stat labels, 12px, 2.91:1) | Green on #F6F7F4 is under 3:1 even for large text. | Use a darker green in light mode, at least #3F7A00 (about 5:1) for small text and #4E8F00 or darker (3:1 or more) for large text. Keep #B5FF1D for dark mode only. |
| 2 | High | 1.4.3 | Light theme: `text-[#5B9D00]` eyebrow labels, 12px semibold (3.11:1). Same hex repeated in section headers, around 11 nodes. Also `#69B500` and `#54990` variants (84,153,0) used as text. | Below 4.5:1. | Replace the light-mode text greens with #3F7A00 or darker. Grep `#5B9D00`, `#5CA300`, `#69B500` and `rgb(84,153,0)` used as text colour. |
| 3 | High | 2.1.1 / 2.1.2 (Esc is best practice, APG dialog) | `components/Modals.tsx:677` `LegalModal` | No Escape handler. The other three modals have one (lines 88, 400, 554). Escape does not close the Privacy/Terms dialog (verified). | Add the same `keydown` Escape effect to LegalModal. |
| 4 | Medium | 4.1.2 | `Modals.tsx:570-571` (Showcase), `:416` (Portfolio case), `:688` (Legal) | `role="dialog"` has no accessible name (axe `aria-dialog-name`, serious). Only the Inquiry dialog has `aria-labelledby`. | Add ids to each modal's h3 and `aria-labelledby` on the dialog. |
| 5 | Medium | 2.5.3 Label in Name | `App.tsx:317` mobile language button | `aria-label="Switch to English"` while the visible text is "EN" or "UZ". The label ignores the visible text. The label is also English-only when the page is in Uzbek. | Use a visible text of "EN"/"UZ" in the accessible name, for example `aria-label="EN – English"`, or drop the aria-label and add `lang`. |
| 6 | Medium | 3.1.2 / 4.1.2 | Hardcoded English aria-labels: "NEXVULT Home", "Primary Navigation", "Open/Close menu", "Project categories", "Footer Navigation", "Theme", "Language", "Close modal/case study/showcase/Close" (Navbar.tsx:73,81,117; PortfolioSection.tsx:67; CtaAndFooter.tsx:68,93,132,155; Modals.tsx:185,447,595,713). The same strings are announced in Uzbek mode. `Web Development` and the FAQ/service labels come from data. | Screen readers read Uzbek UI with English labels. Language switching works (`html lang` updates uz to en, verified), but the labels do not follow it. | Move the labels into the `SiteCopy` dictionaries. |
| 7 | Medium | 4.1.2 / 2.1.1 | `PortfolioSection.tsx:134-135` `<article role="button" tabIndex=0>` | An `article` may not take `role=button` (axe `aria-allowed-role`). Enter and Space work, but the heading and meta text are flattened into one button name ("CRM va SaaS·Konsept ish..."). | Put a real `<button>` (or a link) around the title and use `::after` to stretch its hit area. Keep the article as a plain article. |
| 8 | Medium | 4.1.2 | `PortfolioSection.tsx:66-76` `role="tablist"/"tab"` | Tabs have no `tabpanel`, no `aria-controls`, and no arrow-key roving. All four tabs sit in the Tab order. The control is really a filter. | Use `aria-pressed` buttons in a group (like the footer toggles), or implement the full tab pattern. |
| 9 | Medium | 3.3.1 / 3.3.3 | `Modals.tsx:~345-365` invalid submit | Errors are `role=alert` with `aria-describedby` and `aria-invalid` (good). However after a failed submit focus stays on the submit button instead of moving to the first invalid field. | `focus()` the first errored input on submit. |
| 10 | Low | 1.3.1 / 3.3.2 | `Modals.tsx:228-340` | Labels are associated (verified: "Your name", "Phone, Telegram or email", "Project brief"). Required fields lack `required`/`aria-required` and any visible marker. The honeypot `name=website` is hidden with `aria-hidden` and tabindex -1 (fine). | Add `aria-required="true"` and a visible "required" marker. |
| 11 | Low | 1.4.3 | `Modals.tsx:456,469,484,492` `text-[#646B62]` on white and `placeholder:text-[#8E958C]` | #646B62 on white is about 5.6:1 (passes). The placeholder #8E958C on #F7F8F5 is about 3:1 (placeholder only, not required text). Axe did not flag it. | Darken the placeholder to #6E756C or darker. |
| 12 | Low | 2.4.3 / 1.3.2 | `Modals.tsx` / `App.tsx:169` | Dialogs trap focus in JS, but the page behind has no `inert`/`aria-hidden`. Screen-reader virtual cursor can still reach the page behind. | Set `inert` on `<main>`, header and footer while any modal is open. |
| 13 | Low | 1.3.1 | Modals: `h3` for the dialog titles (Modals.tsx:170,463,585,701) and `h4` in the case study | Dialog headings do not follow the page hierarchy (they are fine in isolation). | Use h2 for dialog titles, or leave as is, since dialogs are separate contexts. |
| 14 | Low | 2.5.8 Target Size | Mobile `icon-btn-glass` 32px (Modals close `w-8 h-8`, :713) | Still passes 2.5.8 (24px minimum), but is below the 44px touch comfort. | Make close buttons 40px. |
| 15 | Info | 2.4.7 | Skip link then body | After the last element Tab wraps through `BODY` (browser chrome), which is normal. | None. |

## Passed

- Skip link is the first Tab stop ("Asosiy kontentga o‘tis"), lands on `main#main`, and is visible when focused.
- Focus ring: global `:focus-visible` 2px #A8F518 outline. No element in the first 70 Tab stops lacked a focus style. The lime ring on white is weak (about 1.5:1), which fails 1.4.11 in light theme. See Finding 16 below.
- Inquiry, Showcase, Portfolio and Legal dialogs: focus moves in, Tab and Shift+Tab stay inside (14 tabs tested), and Escape returns focus to the trigger (except Legal, which does not close; see Finding 3).
- Mobile menu (390px): the toggle has `aria-expanded` and `aria-controls`, focus moves to Close, Escape closes it, and focus returns to the toggle. There is no horizontal scroll.
- FAQ and services accordions: buttons, Enter and Space toggle `aria-expanded`, panels labelled.
- Headings: one h1 and h2s, then h3s, with no skipped levels. Landmarks: header, nav (labelled), main, footer, nav (labelled), sections with headings.
- `html lang` is `uz` by default, becomes `en` on switching, and persists (`nexvult-lang`).
- Reduced motion: CSS `prefers-reduced-motion` block, `MotionConfig reducedMotion="user"`, and SmoothScroll (Lenis) disabled. Emulated: no running CSS animations, `scroll-behavior: auto`, theme switch skips View Transitions.
- Dark theme: axe reports no contrast violations. The only other axe items are Findings 5 and 7 (and 4 in modals).

16. Medium, 1.4.11 Non-text Contrast, `globals.css:25-27` (`:focus-visible` outline #A8F518 on light #F6F7F4/white about 1.5:1): add a light-mode ring colour of at least 3:1, for example `html:not(.dark) :focus-visible { outline-color: #3F7A00 }`. The Tailwind `ring-[#A8F518]` classes (Navbar.tsx:72,90; PortfolioSection.tsx:136) need the same change.

## Counts

High 3, Medium 7 (incl. #16), Low 5, Info 1.
