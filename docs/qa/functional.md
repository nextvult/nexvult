# Functional E2E results

Run against production build (next start :3143), Chrome via puppeteer-core. Script: tests/e2e.mjs

**94 PASS / 4 FAIL** (98 checks)

## Failures

1. Contact channels not rendered (desktop + mobile): "contact: links" and "copy-email" checks.
   - Repro: open /, scroll to #contact. Only hours/location placeholder cards render; no Telegram, Email or Phone card, no copy-email button.
   - Likely file: src/data/content.ts (SITE_CONTACT email/telegram all empty strings) and src/data/contact.ts (CONTACT_EXTRA.phone empty). This is unset placeholder config, not a code bug; fill in before launch. The footer social links share the same config.

## Notes (not failures)

- Mobile drawer: opening it while the page is still mid-scroll shifts content down by the drawer height (about 451px) and the highlighted link can briefly show the previous section. Once scrolling settles, scroll anchoring keeps content in place and highlighting is correct. Low severity (src/components/Navbar.tsx, src/App.tsx IntersectionObserver).
- Inquiry rate limit (5/10min per IP) is in-memory; the test sends distinct x-forwarded-for values per viewport. TELEGRAM_* env not set in test, so API returns delivered:false (logged only).
- Deliberate 400/422 API probes are excluded from the console-error check.

## All checks

| check | viewport | result | notes |
|---|---|---|---|
| page loads (200, h1 present) | desktop 1440x900 | PASS | status 200, h1="Kelajakni bugunbirga quramiz." |
| no console errors / failed requests on load | desktop 1440x900 | PASS |  |
| no horizontal overflow | desktop 1440x900 | PASS | scrollWidth 1440 vs 1440 |
| desktop nav link -> #services scrolls + active | desktop 1440x900 | PASS | top=32, active=#services |
| desktop nav link -> #portfolio scrolls + active | desktop 1440x900 | PASS | top=32, active=#portfolio |
| desktop nav link -> #faq scrolls + active | desktop 1440x900 | PASS | top=32, active=#faq |
| desktop nav link -> #contact scrolls + active | desktop 1440x900 | PASS | top=32, active=#contact |
| logo link -> #home | desktop 1440x900 | PASS | scrollY=0 |
| desktop: mobile menu button hidden | desktop 1440x900 | PASS |  |
| theme toggle (dock) switches dark<->light | desktop 1440x900 | PASS | true->false->true |
| theme toggle (footer) switches + aria-pressed | desktop 1440x900 | PASS | group="Mavzu" {"dark":false,"ls":"light"} |
| theme persists after reload, no flash | desktop 1440x900 | PASS | ls=light dark=false samples=69 sawDark=false |
| language toggle switches headings in every section | desktop 1440x900 | PASS | unchanged=[] lang uz->en; sample EN: Complete IT Solutions for Your Business. |
| language toggle also translates nav, footer, hero CTA, form modal | desktop 1440x900 | PASS | cta="Start a project" modal="Start your project with NEXVULT" |
| language persists after reload (html[lang] + text) | desktop 1440x900 | PASS | {"l":"en","ls":"en","h":"Complete IT Solutions for Your Business."} |
| language toggle (footer) switches back to uz | desktop 1440x900 | PASS | {"l":"uz","ls":"uz"} |
| services accordion: open/close, one at a time | desktop 1440x900 | PASS | n=6 open1=false,true,false,false,false,false open2=false,false,true,false,false,false closed=false,false,false,false,false,false |
| "Shu xizmatni tanlash" opens inquiry with that service preselected | desktop 1440x900 | PASS | service="UI/UX dizayn" pressed=["UI/UX dizayn","Veb / mobil ilova ($5k–$15k)"] |
| body scroll locked while modal open | desktop 1440x900 | PASS | overflow=hidden |
| inquiry: empty submit shows 3 errors, no POST | desktop 1440x900 | PASS | ["Iltimos, ismingizni kiriting (kamida 2 ta harf).","Iltimos, aloqa uchun telefon, Telegram yoki email kiriting.","Iltimos, loyiha haqida qisqacha ma’lumot yozi |
| inquiry: invalid contact shows contact error | desktop 1440x900 | PASS | {"c":"Iltimos, aloqa uchun telefon, Telegram yoki email kiriting.","n":false,"b":false} |
| inquiry: error clears when corrected + valid submit POSTs /api/inquiry -> success | desktop 1440x900 | PASS | posts=200 title="So‘rovingiz qabul qilindi" |
| inquiry: close after success resets form + unlocks scroll | desktop 1440x900 | PASS | closed=true unlocked=true vals=["","",""] |
| inquiry: Escape / backdrop / X close modal | desktop 1440x900 | PASS | [["Escape",true],["X",true],["backdrop",true]] |
| inquiry: honeypot filled -> ignored (API ok, success shown, nothing created) | desktop 1440x900 | PASS | hp={"tab":-1,"w":1,"h":1,"aria":true} api=[200,{"ok":true}] |
| inquiry: API rejects invalid payload (422) and bad JSON (400) | desktop 1440x900 | PASS | [422,400] |
| scroll restored after modals closed | desktop 1440x900 | PASS |  |
| portfolio filters change cards | desktop 1440x900 | PASS | tabs=Barchasi,CRM va SaaS,Mobil ilovalar,Onlayn do‘kon counts=4,2,1,1 |
| portfolio: card click opens project modal; CTA opens inquiry | desktop 1440x900 | PASS | project="Synthesis Fintech va Moliya CRM" -> inquiry {"d":1,"t":true,"lock":"hidden"} |
| portfolio: card opens via keyboard Enter; project modal closes (X / Esc) | desktop 1440x900 | PASS | enter=true X=true Esc=true |
| showcase modal: opens, tabs switch content, CTA -> inquiry | desktop 1440x900 | PASS | tabs=4 titles=["Synthesis Fintech va Moliya CRM","Nova Jamoaviy Nazorat Mobil Ilovasi","Onyx Audio Onlayn Do‘kon Platformasi","LogiTrack Logistika va Buyurtma C |
| showcase modal: closes with X | desktop 1440x900 | PASS |  |
| FAQ accordion: open, one at a time, close | desktop 1440x900 | PASS | [[false,true,false,false,false,false,false],[false,false,true,false,false,false,false],[false,false,false,false,false,false,false]] |
| FAQ: CTA button opens inquiry | desktop 1440x900 | PASS |  |
| contact: button opens inquiry | desktop 1440x900 | PASS |  |
| contact: links (telegram/email/phone) have valid hrefs | desktop 1440x900 | FAIL | [] (no channel cards rendered; SITE_CONTACT / CONTACT_EXTRA are empty placeholders) |
| contact: copy-email button gives feedback | desktop 1440x900 | FAIL | no email card rendered (SITE_CONTACT.email empty) - cannot test |
| legal modal (privacy) opens, locks scroll, closes | desktop 1440x900 | PASS | {"d":1,"t":242,"lock":"hidden"} |
| legal modal (terms) opens, locks scroll, closes | desktop 1440x900 | PASS | {"d":1,"t":247,"lock":"hidden"} |
| body scroll lock restored: page scrolls after modal close | desktop 1440x900 | PASS |  |
| scroll progress bar moves | desktop 1440x900 | PASS | 0.00 -> 0.60 -> 1.00 |
| no console errors / failed requests over full session | desktop 1440x900 | PASS |  |
| 404 page renders in browser, home link works | desktop 1440x900 | PASS | 404 "Sahifa topilmadi · Page not found" -> http://localhost:3143/ |
| page loads (200, h1 present) | mobile 390x844 | PASS | status 304, h1="Kelajakni bugunbirga quramiz." |
| no console errors / failed requests on load | mobile 390x844 | PASS |  |
| no horizontal overflow | mobile 390x844 | PASS | scrollWidth 390 vs 390 |
| mobile menu link -> #home scrolls + active + menu closes | mobile 390x844 | PASS | top=70, closed=true, active=#home |
| mobile menu link -> #services scrolls + active + menu closes | mobile 390x844 | PASS | top=32, closed=true, active=#services |
| mobile menu link -> #portfolio scrolls + active + menu closes | mobile 390x844 | PASS | top=32, closed=true, active=#portfolio |
| mobile menu link -> #about scrolls + active + menu closes | mobile 390x844 | PASS | top=32, closed=true, active=#about |
| mobile menu link -> #process scrolls + active + menu closes | mobile 390x844 | PASS | top=32, closed=true, active=#process |
| mobile menu link -> #faq scrolls + active + menu closes | mobile 390x844 | PASS | top=32, closed=true, active=#faq |
| mobile menu link -> #contact scrolls + active + menu closes | mobile 390x844 | PASS | top=32, closed=true, active=#contact |
| mobile menu opens/closes via button | mobile 390x844 | PASS | open=true closed=true |
| mobile menu closes on Escape | mobile 390x844 | PASS |  |
| mobile menu CTA opens inquiry & closes menu | mobile 390x844 | PASS |  |
| theme toggle (dock) switches dark<->light | mobile 390x844 | PASS | true->false->true |
| theme toggle (footer) switches + aria-pressed | mobile 390x844 | PASS | group="Mavzu" {"dark":false,"ls":"light"} |
| theme persists after reload, no flash | mobile 390x844 | PASS | ls=light dark=false samples=70 sawDark=false |
| language toggle switches headings in every section | mobile 390x844 | PASS | unchanged=[] lang uz->en; sample EN: Complete IT Solutions for Your Business. |
| language toggle also translates nav, footer, hero CTA, form modal | mobile 390x844 | PASS | cta="Start a project" modal="Start your project with NEXVULT" |
| language persists after reload (html[lang] + text) | mobile 390x844 | PASS | {"l":"en","ls":"en","h":"Complete IT Solutions for Your Business."} |
| language toggle (footer) switches back to uz | mobile 390x844 | PASS | {"l":"uz","ls":"uz"} |
| services accordion: open/close, one at a time | mobile 390x844 | PASS | n=6 open1=false,true,false,false,false,false open2=false,false,true,false,false,false closed=false,false,false,false,false,false |
| "Shu xizmatni tanlash" opens inquiry with that service preselected | mobile 390x844 | PASS | service="UI/UX dizayn" pressed=["UI/UX dizayn","Veb / mobil ilova ($5k–$15k)"] |
| body scroll locked while modal open | mobile 390x844 | PASS | overflow=hidden |
| inquiry: empty submit shows 3 errors, no POST | mobile 390x844 | PASS | ["Iltimos, ismingizni kiriting (kamida 2 ta harf).","Iltimos, aloqa uchun telefon, Telegram yoki email kiriting.","Iltimos, loyiha haqida qisqacha ma’lumot yozi |
| inquiry: invalid contact shows contact error | mobile 390x844 | PASS | {"c":"Iltimos, aloqa uchun telefon, Telegram yoki email kiriting.","n":false,"b":false} |
| inquiry: error clears when corrected + valid submit POSTs /api/inquiry -> success | mobile 390x844 | PASS | posts=200 title="So‘rovingiz qabul qilindi" |
| inquiry: close after success resets form + unlocks scroll | mobile 390x844 | PASS | closed=true unlocked=true vals=["","",""] |
| inquiry: Escape / backdrop / X close modal | mobile 390x844 | PASS | [["Escape",true],["X",true],["backdrop",true]] |
| inquiry: honeypot filled -> ignored (API ok, success shown, nothing created) | mobile 390x844 | PASS | hp={"tab":-1,"w":1,"h":1,"aria":true} api=[200,{"ok":true}] |
| inquiry: API rejects invalid payload (422) and bad JSON (400) | mobile 390x844 | PASS | [422,400] |
| scroll restored after modals closed | mobile 390x844 | PASS |  |
| portfolio filters change cards | mobile 390x844 | PASS | tabs=Barchasi,CRM va SaaS,Mobil ilovalar,Onlayn do‘kon counts=4,2,1,1 |
| portfolio: card click opens project modal; CTA opens inquiry | mobile 390x844 | PASS | project="Synthesis Fintech va Moliya CRM" -> inquiry {"d":1,"t":true,"lock":"hidden"} |
| portfolio: card opens via keyboard Enter; project modal closes (X / Esc) | mobile 390x844 | PASS | enter=true X=true Esc=true |
| showcase modal: opens, tabs switch content, CTA -> inquiry | mobile 390x844 | PASS | tabs=4 titles=["Synthesis Fintech va Moliya CRM","Nova Jamoaviy Nazorat Mobil Ilovasi","Onyx Audio Onlayn Do‘kon Platformasi","LogiTrack Logistika va Buyurtma C |
| showcase modal: closes with X | mobile 390x844 | PASS |  |
| FAQ accordion: open, one at a time, close | mobile 390x844 | PASS | [[false,true,false,false,false,false,false],[false,false,true,false,false,false,false],[false,false,false,false,false,false,false]] |
| FAQ: CTA button opens inquiry | mobile 390x844 | PASS |  |
| contact: button opens inquiry | mobile 390x844 | PASS |  |
| contact: links (telegram/email/phone) have valid hrefs | mobile 390x844 | FAIL | [] (no channel cards rendered; SITE_CONTACT / CONTACT_EXTRA are empty placeholders) |
| contact: copy-email button gives feedback | mobile 390x844 | FAIL | no email card rendered (SITE_CONTACT.email empty) - cannot test |
| legal modal (privacy) opens, locks scroll, closes | mobile 390x844 | PASS | {"d":1,"t":242,"lock":"hidden"} |
| legal modal (terms) opens, locks scroll, closes | mobile 390x844 | PASS | {"d":1,"t":247,"lock":"hidden"} |
| body scroll lock restored: page scrolls after modal close | mobile 390x844 | PASS |  |
| scroll progress bar moves | mobile 390x844 | PASS | 0.00 -> 0.55 -> 1.00 |
| no console errors / failed requests over full session | mobile 390x844 | PASS |  |
| 404 page renders in browser, home link works | mobile 390x844 | PASS | 404 "Sahifa topilmadi · Page not found" -> http://localhost:3143/ |
| GET /robots.txt -> 200 /text\/plain/ | both | PASS | 200 text/plain 80B |
| GET /sitemap.xml -> 200 /xml/ | both | PASS | 200 application/xml 253B |
| GET /manifest.webmanifest -> 200 /(manifest\+json/json)/ | both | PASS | 200 application/manifest+json 359B |
| GET /opengraph-image -> 200 /image\/png/ | both | PASS | 200 image/png 93684B |
| GET /apple-icon -> 200 /image\/png/ | both | PASS | 200 image/png 3032B |
| /twitter-image -> 200 image | both | PASS | 200 image/png |
| /nope -> 404 with custom page | both | PASS | 404 |
| sitemap/robots reference consistent origin | both | PASS | <loc>https://nexvult.uz / Sitemap: https://nexvult.uz/sitemap.xml |
