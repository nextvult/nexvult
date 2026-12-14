# Code audit: NEXVULT landing page

Scope: `src/` (App Router, components, data, lib, API route), `next.config.ts`, `package.json`, plus the existing `.next` build output (head tags, routes). The audit was read-only. No source files were edited.

Checks run:
- `npx tsc --noEmit`: passes with no errors. `strict` is on.
- grep for render-time `window`, `localStorage`, `Date` and `Math.random`: none found in render paths. All of them sit inside effects or handlers, so the page has **no hydration mismatches**.
- Lenis 1.3.30 internals were read to confirm `stop()` and `scrollTo` behaviour.

Totals: **0 critical, 1 high, 5 medium, 14 low**.

---

## High

### H1. Inquiry modal shows a stale "Request received" screen after Escape
- **Where:** `src/components/Modals.tsx:85-92` (the Escape handler calls `onClose`), compared with `handleResetAndClose` at `:134-142`.
- **What breaks:** Escape calls the bare `onClose()`, so `submitted`, `sendError` and the field values are never reset. The backdrop, X, Cancel and Done buttons all go through `handleResetAndClose`; Escape is the only path that skips it.
- **Scenario 1:** The user submits successfully, presses Escape, then clicks any "Start project" CTA later. The modal opens on the success screen, and they cannot send a second request without first clicking "Back to site".
- **Scenario 2:** The user presses Escape while the request is still in flight (`sending`). The fetch then resolves and sets `submitted=true` (or `sendError=true`) on the hidden modal. The next open shows the success screen, or a stale error.
- **Fix:** Make Escape call the same reset path, or reset state in an effect when `open` turns true. Better still, mount the form body with `key={openCount}` so each open starts clean.

## Medium

### M1. The preselected service is not applied consistently
- **Where:** `src/components/Modals.tsx:65` and `:75-79`, `src/App.tsx:135-138`.
- **What breaks:** The `useEffect` only runs when `initialServiceId` changes, and only when it is truthy.
- **Scenario A:** The user clicks "Request" on CRM and the modal opens with CRM. They close it, then click the hero "Start project", which passes `undefined`. CRM is still selected.
- **Scenario B:** The user clicks CRM, switches the chip to Web, and closes the modal. They click "Request" on CRM again. Web is still selected, because `initialServiceId` did not change and the effect does not re-run.
- **Fix:** On every open, set `setServiceId(initialServiceId ?? services[0].id)`. Do this in an effect keyed on `[open, initialServiceId]`, or remount the form per open.

### M2. LegalModal has no Escape handler
- **Where:** `src/components/Modals.tsx:675-733`.
- **What breaks:** Every other dialog closes on Escape (Inquiry `:85`, Project `:396`, Showcase `:551`). The Privacy and Terms dialogs ignore it. A keyboard user is focus-trapped by `useDialogFocus` and must Tab to the X button to get out.
- **Fix:** Add the same `keydown` Escape effect, gated on `!!type`. Better, move Escape handling into `useDialogFocus` so all four dialogs share it.

### M3. A backdrop tap wipes the inquiry form
- **Where:** `src/components/Modals.tsx:153` (backdrop `onClick={handleResetAndClose}`).
- **What breaks:** The behaviour is the opposite of Escape. One accidental tap outside the sheet on mobile closes the modal and clears name, contact and a long brief. On mobile the sheet is `items-end` with only a small strip of backdrop above it, so this is easy to hit while scrolling the form.
- **Fix:** Close on the backdrop without clearing the drafted fields. Reset only after a successful submit or an explicit Cancel. Alternatively, ignore backdrop clicks while the form is dirty.

### M4. Opening a modal shifts the page sideways on desktop
- **Where:** `src/App.tsx:88-98` together with `src/components/SmoothScroll.tsx:68-73`.
- **What breaks:** `SmoothScroll` is a child of `App`, so its `[paused]` effect runs first. `lenis.stop()` synchronously adds `html.lenis-stopped`, and `lenis.css` gives that class `overflow: clip`. This removes the root scrollbar before App's effect measures `window.innerWidth - clientWidth`. The measurement returns 0 and no `padding-right` is applied.
- **Scenario:** On Windows or Linux with classic scrollbars, which includes Chromium with the custom 8px `::-webkit-scrollbar`, every modal open and close shifts the header, hero and dock sideways.
- **Fix:** Measure the scrollbar width before stopping Lenis. One way is to do the scroll lock in a `useLayoutEffect` in App, which runs before child passive effects. Another is to let SmoothScroll own both the stop and the padding compensation. Alternatively, use `scrollbar-gutter: stable` on `html`.

### M5. Inquiries are silently dropped when Telegram is not configured
- **Where:** `src/app/api/inquiry/route.ts:54-59`.
- **What breaks:** If `TELEGRAM_BOT_TOKEN` or `TELEGRAM_CHAT_ID` is missing, the route logs to stdout and returns `{ ok: true }`. The client shows "Request received", but nobody is notified, so leads are lost on any deploy that forgot the env vars.
- **Fix:** In production (`process.env.NODE_ENV === 'production'`), return 503 when the variables are missing so the user sees the error and the "contact us directly" path. Alternatively, fail the build or boot when they are unset.

## Low

### L1. Rate limiter keys on a spoofable header and its map never shrinks
- **Where:** `src/app/api/inquiry/route.ts:19-26` and `:29`.
- **What breaks:**
  - The limiter keys on the first `x-forwarded-for` value. Unless the host overwrites that header, a client can rotate it to bypass the 5 per 10 minutes limit.
  - The `hits` map never deletes keys, so memory grows with the number of unique IPs until the instance restarts.
- **Fix:** Use the platform's trusted IP (for example the last proxy hop, or `x-real-ip` set by the host). Delete a key once its filtered array is empty.

### L2. Escape listeners stack across the mobile menu and modals
- **Where:** `src/components/Navbar.tsx:43-54`, together with the window-level Escape listeners in `Modals.tsx`.
- **What breaks:** The mobile menu does not close when an inquiry is opened from page content (for example the hero CTA below the open menu). One Escape then closes both the modal and the menu. While the menu stays open, `SmoothScroll` also delays every anchor scroll by 280ms, because `#mobile-nav` still exists.
- **Fix:** Close the menu on outside click or scroll, or when `anyModalOpen` becomes true. Stop the event from propagating once a dialog has handled Escape.

### L3. ProjectModal effect resets `imgError` whenever `onClose` changes
- **Where:** `src/components/Modals.tsx:396-404`.
- **What breaks:** `onClose` is an inline arrow in `App.tsx:335`, so it is a new function on every App render. The effect then runs again and calls `setImgError(false)`. If App re-renders while a broken image is shown, the fallback flips back to `<Image>`, which fails again. This is a latent retry loop.
- **Fix:** Reset `imgError` in a separate effect keyed on `project?.id`, or wrap the App handlers in `useCallback`.

### L4. InquiryModal guesses the language from a UI string
- **Where:** `src/components/Modals.tsx:73` (`isUz = copy.cancel !== 'Cancel'`).
- **What breaks:** Changing the English Cancel label (for example to "Close") makes English users get the Uzbek error text and `lang: 'uz'` in the Telegram message.
- **Fix:** Pass `lang` as a prop, as `LegalModal` already does.

### L5. Copy-email timer is not cleaned up and overlaps on repeat clicks
- **Where:** `src/components/ContactSection.tsx:31`.
- **What breaks:** A second click within 1.5s is hidden early by the first timer. The timeout is also never cleared on unmount.
- **Fix:** Keep the timer id in a ref, clear it before setting a new one, and clear it on unmount.

### L6. Theme-dependent visuals use the JS `isDark` value instead of the `dark:` variant
- **Where:** `src/components/HeroSculpture.tsx:126` (fill), `src/components/MetricsAndPartner.tsx:112-114`.
- **What breaks:** The server always renders `isDark=true`. Light-theme visitors see the dark arch gradient and dark glass plates until hydration and the prefs effect have run, which is a flash of the wrong theme on a static page.
- **Fix:** Use `dark:` classes, or CSS variables keyed on `.dark`, instead of the prop.

### L7. English visitors see Uzbek content until hydration
- **Where:** `src/App.tsx:21` and `:35-43`.
- **What breaks:** The inline script sets `<html lang="en">`, but the static HTML is Uzbek until hydration and the effect switch to English. Screen readers announce Uzbek text with `lang="en"` during that window.
- **Fix:** This is an accepted trade-off for a single static page. If it matters, either hide the language-dependent text until prefs load, or serve `/en` as its own route. Serving `/en` would also fix M-SEO below.

### L8. Several dialogs lack an accessible name, and close labels are English-only
- **Where:** `src/components/Modals.tsx:416`, `:570` and `:688`.
- **What breaks:** Project, Showcase and Legal dialogs have no `aria-labelledby`. The close buttons say "Close modal", "Close case study" and "Close showcase" in English even in Uzbek mode (`:185`, `:447`, `:595`, `:713`).
- **Fix:** Add ids to their `h3` elements and reference them. Localise the close labels.

### L9. The contact field opens the email keyboard for phone numbers
- **Where:** `src/components/Modals.tsx:257-258`.
- **What breaks:** The field accepts a phone number, an @telegram handle or an email, but it sets `autoComplete="email"` and `inputMode="email"`. Mobile users entering a phone number get the email keyboard, which has no number row on some keyboards.
- **Fix:** Use `inputMode="text"` and drop the email-only autocomplete, or split the field.

### L10. Portfolio filter uses tab roles without a matching tab panel
- **Where:** `src/components/PortfolioSection.tsx:64-84`.
- **What breaks:** The filter uses `role="tablist"` and `role="tab"`, but there is no `tabpanel` and no arrow-key handling. Screen-reader users are told it is a tab widget that does not behave like one.
- **Fix:** Use plain toggle buttons with `aria-pressed`, as the inquiry chips already do.

### L11. Footer social links break if the config holds a handle instead of a URL
- **Where:** `src/components/CtaAndFooter.tsx:177-189`.
- **What breaks:** If someone fills `SITE_CONTACT.telegram` with a handle (`'@nexvult'` or `'nexvult'`), the footer emits `href="@nexvult"`, a broken relative link. `ContactSection` normalises the same value (`ContactSection.tsx:21-22`), but the footer does not. This is latent: all values are currently empty.
- **Fix:** Share one `telegramHref()` helper between the two components.

### L12. Dead code and unused CSS
- `src/lib/spotlight.ts` (`spotlightMove`) is not imported anywhere.
- `.hover-spotlight` rules are unused: `globals.css:238-259`, `:289` and `:301`.
- `.pb-safe` (`globals.css:101`) and the `.is-active` selectors (`globals.css:208`, `:216`, `:223`) are unused.
- `globals.css:19-21` (`section[id] { scroll-margin-top: 76px }`) is always overridden by the unlayered `liquid.css:2` (96px). Its comment about a "68px header" is stale.
- `ServiceItem.num` (`content.ts:5`) is defined and filled in both languages but never rendered.
- **Fix:** Delete these.

### L13. Long-lived cache header on unhashed image paths
- **Where:** `next.config.ts` (`/images/:path*` gets `max-age=31536000, immutable`).
- **What breaks:** Filenames are not content-hashed, so replacing an image under the same name will not reach returning visitors for a year. Images served through `next/image` are re-cached by the optimiser, so the main risk is the direct `/images/*` URLs.
- **Fix:** Rename files whenever their content changes, or drop `immutable`.

### L14. SEO metadata and structured data
- **Where:** `src/app/layout.tsx:31-38`.
- **What breaks:**
  - `openGraph.alternateLocale: ['en_US']` and the bilingual UI suggest an English version, but no English URL or hreflang exists. English content is client-only and cannot be indexed.
  - Structured data is only `FAQPage` (`FaqSection.tsx:14-23`, valid and `<`-escaped). There is no `Organization` or `WebSite` JSON-LD for brand or knowledge-panel signals.
  - Google limits FAQ rich results to authoritative government and health sites, so the FAQPage markup is unlikely to produce rich results.
- **Fix:** Add `Organization` JSON-LD in the layout. Drop `alternateLocale` until `/en` exists.

---

## Checked and found OK

- **Hydration:** No render-time `window`, `localStorage`, `Date` or `Math.random`. The theme and language script sits in `<head>` with `suppressHydrationWarning` on `<html>`.
- **Listener, timer and observer cleanup:**
  - Lenis: the rAF loop is cancelled and `destroy()` is called.
  - IntersectionObservers are disconnected.
  - Scroll, keydown and matchMedia listeners are removed.
  - The focus-trap timeout is cleared.
  - All of this is safe under `reactStrictMode`.
- **Lenis and CSS:** Lenis 1.3 scrolls with `behavior: "instant"`, so `html { scroll-behavior: smooth }` does not conflict. All modal panels and the mobile nav carry `data-lenis-prevent`.
- **next/image:** Every `fill` image has a `relative` sized parent and a `sizes` attribute.
- **Focus hand-off from ProjectModal "Build similar" to InquiryModal:** React runs cleanups before new effects, so focus restore still lands on the original card.
- **Copy parity:** `Record<Lang, …>` types enforce identical keys in uz and en. FAQ has 7 items per language. Service and project ids match across languages.
- **Dependencies:** Every package in `dependencies` (`lenis`, `lucide-react`, `motion`, `next`, `react`, `react-dom`) is used.
- **Routes and head:** Icon, apple-icon, OG and Twitter image, manifest, robots and sitemap routes are all present in the build. Title, description, canonical and OG tags render correctly.
- **Telegram message:** The HTML is escaped (`esc`), and the 3000-character brief cap keeps the message under Telegram's 4096 limit.
