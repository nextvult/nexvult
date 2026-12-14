# Final code review (read-only)

Scope: uncommitted changes since the Vite commit. Seasons layer, winter, Navbar, App, SmoothScroll, Modals, `/api/inquiry`, layout, CSS, data files.
Method: reading the code, grep, `npx tsc --noEmit` (passes, exit 0), and checking the existing `.next` production build output (built 18:55, newer than every source file) to see which chunks load.

Counts: **High 2 · Medium 4 · Low 8 · Info 2**

---

## High

### H1. Autumn canvas only clears a quarter of the screen on HiDPI displays, so leaves leave smeared trails
`src/components/seasons/autumn/Background.tsx:103` and `:123`
- Each frame ends with `ctx.setTransform(1,0,0,1,0,0)` (line 123). The next frame calls `ctx.clearRect(0, 0, w, h)` (line 103) **before** it sets the DPR transform again. `w`/`h` are CSS pixels, but the backing store is `w*dpr × h*dpr`.
- What happens: on any screen with DPR 2 (phones, retina Macs), only the top-left quarter (CSS `[0,w/2]×[0,h/2]`) is cleared. Leaves drawn anywhere else are never erased, so they smear across about 75% of the viewport. This happens every September to November, or with `?season=autumn`. Spring, summer and winter call `setTransform(dpr…)` before `clearRect`, so they are fine.
- Fix: call `ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,canvas.width,canvas.height);` at the top of `frame`, or call `ctx.setTransform(dpr,0,0,dpr,0,0)` before `clearRect`, the same way as the other three seasons.

### H2. One client can lock the contact form for every visitor (the global rate limit counts all requests, including rejected ones)
`src/app/api/inquiry/route.ts:39-45` and `:128`
- `limited()` pushes to `globalHits` on **every** call, before the per-IP decision. It runs before the origin, content-type, body and honeypot checks. Requests that are already per-IP-limited (429), forbidden (403) or junk (415/400) still use up the global budget of 60 per 10 minutes.
- What happens: `while true; do curl -X POST https://nexvult.uz/api/inquiry; sleep 9; done` from one IP keeps `globalHits` above 60 forever. Every real visitor gets `rate_limited` and the "could not send" error. The only lead channel is down for as long as the loop runs.
- Fix: count global hits only for requests that passed the per-IP limit **and** validation, or only for actual Telegram sends. Run the cheap rejections (origin, content-type, size) before counting. For example: `if (perIpLimited) return 429;` → validate → `if (globalLimited()) return 429;` → push the global timestamp just before `fetch(telegram)`.

---

## Medium

### M1. The header jumps 16–20 px after hydration in 9 months of the year (CLS)
`src/components/Navbar.tsx:90-91, 137`, and `src/components/seasons/config.ts:26-33`
- `useSeason()` returns `null` during SSR and on the first client render, so `needsRoom` is false. The header is server-rendered with `top-2 mt-2`. After the effect runs (winter, spring and autumn, which is today), it switches to `top-7 mt-6 sm:mt-8`. The whole page then shifts down by 16 px (mobile) or 20 px (sm and up) after first paint, and the hero text moves while the user is reading it.
- Fix: decide the season before paint. Have the inline `themeScript` in `layout.tsx` set `document.documentElement.dataset.season` (same month logic plus the `?season=` override), and drive the header spacing from CSS (`html[data-season=winter] .nv-header{…}`), not from React state. Another option is to always reserve the larger top room.

### M2. Winter components are bundled eagerly in every season
`src/components/FaqSection.tsx:8` (`import { FrostCorner } from './winter'`)
- The barrel `components/winter/index.ts` re-exports Snowfall, SnowCap, Icicles, SnowDrift, LogoSnowCap and `useWinter`. The current production build confirms the effect: chunk `static/chunks/02x-xec50q8h5.js` (17 KB) contains the Snowfall canvas code (`rgba(200,225,255,1)` sprite, rAF loop), Icicles (`winter-drip-drop`) and FrostCorner. It is loaded by a `<script async>` in `server/app/index.html`. Spring, summer and autumn are correctly split (their chunks `0ooaehp…`, `1ojbhad…`, `0zxxolg…` are not in the HTML). The lazy `import('./winter')` in `seasons/index.tsx` gains nothing because the code is already loaded.
- Fix: `import { FrostCorner } from './winter/FrostCorner'`. Better still, render it through a lazy season slot (for example a `SectionAccent` piece). Delete the barrel (see L7).

### M3. Rate limiting falls back to one shared bucket (`'local'`) when there is no proxy IP header
`src/app/api/inquiry/route.ts:52-61`
- With a plain `next start` deployment, or an nginx proxy that does not set `X-Real-IP` or `X-Forwarded-For` (nginx sets neither by default), every visitor maps to `'local'`. The whole site then allows **5 inquiries per 10 minutes**, and the 6th real customer gets an error. The opposite case is also a problem: if the app is reachable without a trusted proxy, a client can rotate `X-Real-IP` to get around the per-IP limit, and only the (broken, see H2) global limit remains.
- Fix: document and enforce the proxy contract (`proxy_set_header X-Real-IP $remote_addr;`). Log a warning once when neither header is present in production. Fix H2 so the global backstop is safe.

### M4. Origin check rejects real submissions behind a proxy that rewrites Host, or on the www/apex host the env var does not name
`src/app/api/inquiry/route.ts:72-83`
- The allowed set is `{Host header, host of NEXT_PUBLIC_SITE_URL}`. Behind a reverse proxy that forwards `Host: 127.0.0.1:3000` (the nginx default `$proxy_host`), the only usable entry is the env var:
  - Visitor on `https://www.nexvult.uz` with `NEXT_PUBLIC_SITE_URL=https://nexvult.uz`: `Origin` host is `www.nexvult.uz`, the request gets **403**, and the visitor sees "could not send".
  - `NEXT_PUBLIC_SITE_URL` unset at **build** time (it is inlined into the server bundle): `layout.tsx` falls back to `https://nexvult.uz`, but the route has no fallback, so **every** browser submission returns 403.
  - `X-Forwarded-Host` is ignored.
- Fix: also accept `x-forwarded-host`. Normalise both sides by removing a leading `www.` and the default port. Use the same `|| 'https://nexvult.uz'` fallback as the layout. Optionally add an `ALLOWED_ORIGINS` env list.

---

## Low

### L1. Focus escapes the inquiry dialog after submit
`src/components/Modals.tsx:44-59` with `:412` and `:244`
- During sending, the focused submit button becomes `disabled`, so focus drops to `<body>`. On success the form is replaced by the success view. The Tab handler only wraps when `activeElement` is the first or last item, so Tab from `<body>` goes to the skip link and the page behind the `aria-modal` dialog.
- Fix: in `onKey`, if `!ref.current.contains(document.activeElement)`, call `preventDefault()` and focus `first`. After `setSubmitted(true)`, focus the Done button or the title.

### L2. Two quick clicks on the theme button do not toggle back
`src/App.tsx:51-66` and `Navbar.tsx:224`
- With View Transitions, `apply` runs asynchronously (after the old-state snapshot), so `isDark` has not changed when the second click arrives. Both clicks call `toggleTheme(false)`. The second `startViewTransition` skips the first, but its update callback still runs. The result is light, while the user expected dark.
- Fix: read the current value from `document.documentElement.classList.contains('dark')` inside `toggleTheme` (`next = !current`), or ignore clicks while a transition is pending (use a ref).

### L3. `data-vt="lang"` leaks into a theme transition that starts during a language transition
`src/App.tsx:82-88` and `transitions.css:5-10`
- If the theme is toggled during the roughly 260 ms of a language VT, the new theme VT is captured while `html[data-vt=lang]` is still set. It runs the blur animation instead of the crossfade, and the attribute is then removed partway through by the first VT's `finished`.
- Fix: in `toggleTheme`, `delete root.dataset.vt` before `startViewTransition`, and in `changeLang` only delete the attribute if this VT is still the active one (keep a token in a ref).

### L4. Users with a saved light theme or saved ru/en language see the wrong state briefly after first paint
`src/App.tsx:23-24, 40-48` (with `HeroSculpture isDark`, `MetricsAndPartner isDark`, `CtaAndFooter isDark`)
- The inline script fixes the `<html>` class, but `isDark` state starts as `true`, so SVG gradients and the theme icon render dark-on-light until the effect runs. Language state starts as `uz`, so ru/en users see Uzbek text and then a swap (with no transition). This is not a hydration error, but it is visible.
- Fix: drive the gradients and icons with CSS `dark:` or `:where(.dark)` and not a prop. For the language, accept the swap or render per-language routes.

### L5. Canvas resolution is not updated when DPR changes without a resize
`seasons/spring/Background.tsx:79-91`, `summer/Background.tsx:198-208`, `autumn/Background.tsx:85-97`, `winter/Snowfall.tsx:326-338`
- Moving the window from a 1x to a 2x monitor (same CSS size) does not fire `resize`, so the canvas stays at 1x and looks blurry.
- Fix: also listen to `matchMedia(\`(resolution: ${dpr}dppx)\`)` `change`, and re-subscribe after each resize.

### L6. Duplicate SVG `id`s in spring decorations
`seasons/spring/FooterAccent.tsx:19,28,35,43` and `spring/HeaderEdge.tsx:19,29,36`
- `<PetalDefs id={id}/>` is emitted 3–4 times with the same gradient id in one document. It renders today because the defs are identical, but the HTML is invalid, and if any copy is in a `display:none` subtree, some browsers fail the `url(#…)` lookup.
- Fix: emit `PetalDefs` once (in a zero-size `<svg>`) per component, or give each SVG its own suffix.

### L7. Dead code
- `src/components/winter/config.ts` (`useWinter`, `isWinterSeason`): unused. The comment in `Snowfall.tsx:33` still refers to `useWinter().enabled`.
- `src/components/winter/index.ts`: a barrel used only by FaqSection, and it causes M2.
- `src/components/winter/shapes.ts:8-41` (`CAP_*`, `DRIFT_*`): unused.
- No `WinterToggle` remnants found. All classes in `liquid.css`, `globals.css`, `winter.css`, `transitions.css` and `summer.css` are referenced.

### L8. Footer theme buttons start a View Transition even when the theme is already set
`src/components/CtaAndFooter.tsx:133,143`
- `onToggleTheme(true)` while already dark still runs `startViewTransition` (a 450 ms full-page snapshot and crossfade that changes nothing, and it blocks input during capture).
- Fix: early return in `toggleTheme` when `next === root.classList.contains('dark')`.

---

## Info / needs device check

- **I1. Season is based on the visitor's time zone.** `seasons/config.ts:9-15` uses local `getMonth()`. Around the boundaries (for example Nov 30 evening in the Americas, when Tashkent is already Dec 1), visitors see different seasons. This is acceptable. If the owner wants Tashkent time, use `Intl.DateTimeFormat('en', {timeZone:'Asia/Tashkent', month:'numeric'})`.
- **I2. (Unverified, needs a real phone) Mobile-menu anchor links on touch devices.** Lenis is skipped for `pointer: coarse`, so the 280 ms "wait for the menu to collapse" path in `SmoothScroll.tsx:134` never runs on phones. Native `scroll-behavior: smooth` computes the target while the expanded sticky header still pushes content down. The scroll may overshoot by the menu height, unless scroll anchoring compensates. Test on iOS Safari and Android Chrome.

## Checked and found OK
- `useSeason` is SSR-safe (null, then the effect runs): no hydration mismatch. Lazy slots return `null` on the server, so no SSR of the lazy chunks. Spring, summer and autumn are split into separate chunks (confirmed in the build).
- Every canvas cleans up its rAF, `resize`, `visibilitychange` and MutationObserver. There is only one Background mounted (App), and the season never changes after mount, so there are no leaks on a season switch. Strict-mode double effects are handled.
- `flushSync` is only called inside View Transition update callbacks or event handlers, never during render or effects, so no warning.
- SmoothScroll: the dynamic import has a `cancelled` guard, `paused` is synced through a ref before Lenis loads, and cleanup destroys Lenis and the rAF. Lenis uses `behavior:'instant'`, so the global `scroll-behavior: smooth` does not conflict.
- Inquiry submit and abort: the stale-controller guard (`abortRef.current === ctrl`) is correct, and reopening resets the state in a layout effect. There is no race that leaves `sending` stuck.
- Data: `SITE_COPY`, `FAQ_COPY` and `CONTACT_COPY` have identical key sets and array lengths in uz, ru and en, and the ids match (checked with a script). The only ru values without Cyrillic are brand or tech terms ("Design Tokens", "Payme / Click") and image paths.
- The inline theme script does not trigger React's client "script tag" warning (that warning only fires on client-side creation, not on hydration).
