# Performance audit: nexvult landing page

Scope: production build in `.next` served with `next start -p 3145`. No source files were changed. Lighthouse runs used headless Chrome with `--no-sandbox`. Raw reports: `/tmp/claude-1000/s/717803979323/scratchpad/lh-mobile.json` and `/tmp/claude-1000/s/717803979323/scratchpad/lh-desktop.json`.

## 1. Lighthouse

| Category | Mobile | Desktop |
|---|---|---|
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |

Note: the accessibility audit still lists one failing check, `label-content-name-mismatch`, which the score does not reflect (see fix 1).

| Metric | Mobile | Desktop |
|---|---|---|
| LCP | 1.1 s (score 1.00) | 0.3 s |
| CLS | 0 | 0 |
| TBT | 60 ms | 0 ms |
| FCP | 1.1 s (0.99) | 0.3 s |
| Speed Index | 1.1 s | 0.4 s |
| TTI | 4.1 s (0.87) | 0.3 s |
| Total transfer weight | 478 KiB | 444 KiB |
| Main-thread work | 1.5 s (script evaluation 734 ms) | 0.3 s |

Opportunities and diagnostics:
- **Unused JavaScript**: about 53 KiB wasted (score 0.50 on both). Largest offenders: chunk `1gyf99v0xm-hn.js` (72 KB transferred, 28.5 KB unused) and `2xroc19hs7aqp.js` (46 KB transferred, 26 KB unused).
- **Render-blocking resources**: the insight estimates 240 ms savings on mobile and 60 ms on desktop. The main cause is the script chain loaded at page start.
- **Fonts**: six woff2 files (about 165 KB total transferred) load on every page.
- **Images**: the portfolio images are served as AVIF/WebP at 13–15 KB on mobile (750 w) and 5–6 KB on desktop (384 w). No image-size or modern-format audit fails.
- **LCP element**: Lighthouse did not expose a named LCP node in the JSON. The hero is text plus a decorative SVG sculpture, so it is probably text, not an image. The LCP is already 1.1 s on mobile, so no LCP-specific fix is needed.
- **Not failing**: CLS is 0, and there are no long-cache-TTL or text-compression failures.

## 2. Bundle

Chunks in `.next/static/chunks` (raw / gzip):

| Rank | File | Raw | Gzip |
|---|---|---|---|
| 1 | `1gyf99v0xm-hn.js` | 229,321 B | 72,170 B |
| 2 | `1nne7broxjty_.js` | 193,992 B | 61,027 B |
| 3 | `2xroc19hs7aqp.js` | 165,913 B | 46,015 B |
| 4 | `0cz1d0mv5g_q7.js` | 112,594 B | 39,496 B |
| 5 | `0xlkrf7yk6vmb.js` | 52,713 B | 21,266 B |
| 6 | `03pc9pq7ufh6n.js` | 37,378 B | 11,943 B |
| 7 | `01or748ltm8f9.js` | 33,723 B | 9,105 B |
| 8 | `2i5u2s0pf2vfg.js` | 18,096 B | 6,574 B |
| 9 | `3kd0gwfm-w7nu.js` | 13,756 B | 3,538 B |
| 10 | `turbopack-27u243h3tbor7.js` | 11,776 B | 4,636 B |

- Total: 14 JS chunks, 892,711 B raw (about 300 KB gzip in the top 10 alone). Lighthouse's transfer for the page is about 478 KiB including fonts and images.
- **motion**: present in `03pc9pq7ufh6n.js`, `0xlkrf7yk6vmb.js` and `1nne7broxjty_.js`. The full `motion` component is used (`import { motion } from 'motion/react'` in 10 components), not the lighter `m` + `LazyMotion` setup.
- **lenis**: present in `1nne7broxjty_.js`. It is imported by `src/components/SmoothScroll.tsx` (mounted from `src/App.tsx:142`) and runs on desktop only.
- **lucide-react**: tree-shaking works. Only 17 icons are used (ArrowUpRight, X, Sun, Moon, Mail, Layers, Send, Plus, Play, Phone, Menu, MapPin, Loader2, Copy, Clock, CheckCircle2, Check, ArrowRight), and the icon path data for those (checked for ArrowUpRight, Loader2, Check) sits in one chunk. No whole-library bundle is present, so there is no fix needed here.

## 3. Images

Source files in `public/images` (all four are project screenshots):

| File | Size |
|---|---|
| `project_ecommerce_platform_1797249825782.jpg` | 647,947 B |
| `project_enterprise_erp_1797249828525.jpg` | 611,895 B |
| `project_fintech_crm_1797249825403.jpg` | 506,370 B |
| `project_mobile_app_1797249825112.jpg` | 615,686 B |

Total about 2.38 MB of source JPEG. The source files are never sent to the browser, because they are served through `/_next/image`.

Format negotiation (`curl` to `/_next/image?url=%2Fimages%2Fproject_fintech_crm_1797249825403.jpg&w=750&q=75`):
- `Accept: image/avif` returns `Content-Type: image/avif`, 12,518 B, with `Vary: Accept`.
- `Accept: image/webp` returns `image/webp`, 20,142 B.
- `Accept: image/jpeg` returns `image/jpeg`, 26,199 B.

`next.config.ts` sets `images.formats: ['image/avif', 'image/webp']`. AVIF and WebP are served correctly. Lighthouse reports 13–15 KB per image on mobile (w=750) and 5–6 KB on desktop (w=384).

## Prioritized fixes

1. **Fix the accessible name of the language toggle** (`src/App.tsx:317`). The visible text is "EN", but `aria-label` says "Switch to English" (and the Uzbek label is similarly out of step). The accessible name should contain the visible label, e.g. `aria-label` "EN, switch to English", or drop `aria-label`. This is the only failing accessibility check on either preset.

2. **Reduce motion bundle with LazyMotion** (`src/App.tsx`, `src/components/Navbar.tsx`, `CtaAndFooter.tsx`, `ContactSection.tsx`, `MetricsAndPartner.tsx`, `HeroSculpture.tsx`, `ServicesSection.tsx`, `FaqSection.tsx`, `PortfolioSection.tsx`, `Modals.tsx`). Wrap the tree in `<LazyMotion features={domAnimation} strict>` (from `motion/react`) and switch `motion.div` etc. to `m.div`. This targets the 28 KB and 26 KB of unused JS in the two largest chunks. Expected savings are roughly 20–30 KB gzip; re-measure to confirm.

3. **Lazy-load Lenis for desktop only** (`src/App.tsx:142`, `src/components/SmoothScroll.tsx`). Load it with `next/dynamic` (`ssr: false`) or a dynamic `import('lenis')` inside the existing `useEffect`, and skip the import on touch or reduced-motion devices. Lenis lives in the 194 KB chunk, so the mobile benefit depends on whether that chunk is on the critical path. The mobile score is 100 already, so this is a size and TTI improvement, not a score fix.

4. **Defer or split the render-blocking script chain** (mobile insight: 240 ms). Check which chunks are loaded in `<head>` by the root layout (`src/app/layout.tsx`). Move non-critical client components to `dynamic()` imports, and keep hero-only code in the initial chunk.

5. **Shrink the font payload** (six woff2 files, about 165 KB transferred). Remove weights or styles that are not used, and set `display: 'swap'` and `preload: false` on secondary fonts in the `next/font` calls (`src/app/layout.tsx`).

6. **Recompress the source project images** (optional, build and repo hygiene). The four originals are 500–650 KB each. The optimizer already serves 13–15 KB per variant, so this has no runtime effect, but smaller originals speed up builds and reduce repo size. Resize them to about 1600 px wide at quality 80 in `public/images`.

No changes are needed to: LCP (1.1 s mobile), CLS (0), TBT (60 ms), image formats (AVIF/WebP already served), or lucide-react tree-shaking.
