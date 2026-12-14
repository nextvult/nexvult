# Final functional QA

Build served on :3191, puppeteer-core, script `scratchpad/e2e-final.mjs` (copy of tests/e2e.mjs, updated). `/api/inquiry` POST intercepted (200 {ok:true} / 502 {ok:false}); nothing sent to Telegram.

Result: 108 PASS, 12 FAIL.

## FAIL (real bug)

**Mobile (touch, <lg) menu links do not scroll to the section.** Repro: 390x844 touch, open hamburger, tap any link (e.g. #portfolio). URL hash changes, menu closes, scrollY stays 0 (section top still 1842). Cause: `html{scroll-behavior:smooth}` (src/app/globals.css:13) native smooth scroll is aborted when the menu panel collapses and shifts layout (Lenis is not loaded on touch, so SmoothScroll.tsx's 280ms deferral does not apply). With scroll-behavior:auto it jumps but overshoots ~400px (menu height). Likely fix: in Navbar.tsx `handleLinkClick`, preventDefault, close menu, then scrollIntoView after ~300ms. Affects 7 mobile menu checks plus the 5 mobile season 'clickable' checks (menu link step); the decorations themselves do not block clicks.

## Checks

| check | viewport | result | notes |
|---|---|---|---|
| page loads (200, h1 present) | desktop 1440x900 | PASS | status 200, h1="Kelajakni bugunbirga quramiz." |
| no console errors / failed requests on load | desktop 1440x900 | PASS |  |
| no horizontal overflow | desktop 1440x900 | PASS | scrollWidth 1432 vs 1440 |
| desktop nav link -> #services scrolls + active | desktop 1440x900 | PASS | top=88, active=#services |
| desktop nav link -> #portfolio scrolls + active | desktop 1440x900 | PASS | top=88, active=#portfolio |
| desktop nav link -> #faq scrolls + active | desktop 1440x900 | PASS | top=88, active=#faq |
| desktop nav link -> #contact scrolls + active | desktop 1440x900 | PASS | top=88, active=#contact |
| logo link -> #home | desktop 1440x900 | PASS | scrollY=0 |
| desktop: mobile menu button hidden | desktop 1440x900 | PASS |  |
| theme toggle (header) switches dark<->light | desktop 1440x900 | PASS | true->false->true |
| theme toggle (footer) switches + aria-pressed | desktop 1440x900 | PASS | {"dark":false,"ls":"light","pr":1} |
| theme persists after reload, no flash | desktop 1440x900 | PASS | ls=light dark=false samples=69 sawDark=false |
| language switch uz -> ru -> en changes every section heading; html[lang] | desktop 1440x900 | PASS | noCyrillicRu=[] sameRu=[] sameEn=[] lang uz/ru/en; {"home":"Innovating Tomorrow.Building Today.","services":"Complete IT Solutions for Your  |
| language persists after reload (ru, en) + html[lang] | desktop 1440x900 | PASS | [["ru","ru","ru",true],["en","en","en",true]] |
| language switch keeps scroll position | desktop 1440x900 | PASS | [["uz",300,317,1262,1245],["ru",617,617,945,945],["en",917,917,645,645]] |
| language switch (footer) works + aria-pressed | desktop 1440x900 | PASS | {"st":{"l":"uz","ls":"uz"},"pr":"uz","groups":2} |
| desktop lang switcher visible >=lg only / mobile only in menu | desktop 1440x900 | PASS | visibleInHeaderBar=true |
| services accordion: open/close, one at a time | desktop 1440x900 | PASS | n=6 open1=false,true,false,false,false,false open2=false,false,true,false,false,false closed=false,false,false,false,false,false |
| "Shu xizmatni tanlash" opens inquiry with that service preselected | desktop 1440x900 | PASS | service="UI/UX dizayn" pressed=["UI/UX dizayn","Veb / mobil ilova ($5k–$15k)"] |
| body scroll locked while modal open | desktop 1440x900 | PASS | overflow=hidden |
| inquiry: empty submit shows 3 errors, no POST | desktop 1440x900 | PASS | ["Iltimos, ismingizni kiriting (kamida 2 ta harf).","Iltimos, aloqa uchun telefon, Telegram yoki email kiriting.","Iltimos, loyiha haqida qi |
| inquiry: invalid contact shows contact error | desktop 1440x900 | PASS | {"c":"Iltimos, aloqa uchun telefon, Telegram yoki email kiriting.","n":false,"b":false} |
| inquiry: error clears when corrected + valid submit POSTs /api/inquiry -> success | desktop 1440x900 | PASS | posts=200 title="So‘rovingiz qabul qilindi" |
| inquiry: close after success resets form + unlocks scroll | desktop 1440x900 | PASS | closed=true unlocked=true vals=["","",""] |
| inquiry: server error (502 {ok:false}) shows error UI, form kept | desktop 1440x900 | PASS | {"form":true,"alert":["Arizani yuborib bo‘lmadi. Internetni tekshirib, qayta urinib ko‘ring."],"vals":"Err Test"} |
| inquiry: Escape / backdrop / X close modal | desktop 1440x900 | PASS | [["Escape",true],["X",true],["backdrop",true]] |
| inquiry: honeypot filled -> ignored (API ok, success shown, nothing created) | desktop 1440x900 | PASS | hp={"tab":-1,"w":1,"h":1,"aria":true} api=[200,{"ok":true}] |
| inquiry: API rejects invalid payload (422) and bad JSON (400) | desktop 1440x900 | PASS | [422,400] |
| scroll restored after modals closed | desktop 1440x900 | PASS |  |
| portfolio filters change cards | desktop 1440x900 | PASS | tabs=Barchasi,CRM va SaaS,Mobil ilovalar,Onlayn do‘kon counts=4,2,1,1 |
| portfolio: card click opens project modal; CTA opens inquiry | desktop 1440x900 | PASS | project="Synthesis Fintech va Moliya CRM" -> inquiry {"d":1,"t":true,"lock":"hidden"} |
| portfolio: card opens via keyboard Enter; project modal closes (X / Esc) | desktop 1440x900 | PASS | enter=true X=true Esc=true |
| showcase modal: opens, tabs switch content, CTA -> inquiry | desktop 1440x900 | PASS | tabs=4 titles=["Synthesis Fintech va Moliya CRM","Nova Jamoaviy Nazorat Mobil Ilovasi","Onyx Audio Onlayn Do‘kon Platformasi","LogiTrack Log |
| showcase modal: closes with X | desktop 1440x900 | PASS |  |
| FAQ accordion: open, one at a time, close | desktop 1440x900 | PASS | [[false,true,false,false,false,false,false],[false,false,true,false,false,false,false],[false,false,false,false,false,false,false]] |
| FAQ: CTA button opens inquiry | desktop 1440x900 | PASS |  |
| contact: button opens inquiry | desktop 1440x900 | PASS |  |
| contact: no broken channel links (channels empty => none or valid) | desktop 1440x900 | PASS | [] |
| legal modal (privacy) opens, locks scroll, closes | desktop 1440x900 | PASS | {"d":1,"t":242,"lock":"hidden"} |
| legal modal (terms) opens, locks scroll, closes | desktop 1440x900 | PASS | {"d":1,"t":247,"lock":"hidden"} |
| body scroll lock restored: page scrolls after modal close | desktop 1440x900 | PASS |  |
| scroll progress bar moves | desktop 1440x900 | PASS | 0.00 -> 0.60 -> 1.00 |
| no console errors / failed requests over full session | desktop 1440x900 | PASS |  |
| 404 page renders in browser, home link works | desktop 1440x900 | PASS | 404 "Sahifa topilmadi · Страница не найдена · Page not found" -> http://localhost:3191/ |
| season=spring: loads clean (no console errors/failed requests), no h-overflow | desktop 1440x900 | PASS |  sw=1432,1440 |
| season=spring: header links/CTA clickable (not covered by decoration) | desktop 1440x900 | PASS | [href="#services"]:true button.btn-primary:true er a[href="#home"]:true t([aria-controls]):true svcTop=88 cta dialog=1 |
| season=summer: loads clean (no console errors/failed requests), no h-overflow | desktop 1440x900 | PASS |  sw=1432,1440 |
| season=summer: header links/CTA clickable (not covered by decoration) | desktop 1440x900 | PASS | [href="#services"]:true button.btn-primary:true er a[href="#home"]:true t([aria-controls]):true svcTop=88 cta dialog=1 |
| season=autumn: loads clean (no console errors/failed requests), no h-overflow | desktop 1440x900 | PASS |  sw=1432,1440 |
| season=autumn: header links/CTA clickable (not covered by decoration) | desktop 1440x900 | PASS | [href="#services"]:true button.btn-primary:true er a[href="#home"]:true t([aria-controls]):true svcTop=88 cta dialog=1 |
| season=winter: loads clean (no console errors/failed requests), no h-overflow | desktop 1440x900 | PASS |  sw=1432,1440 |
| season=winter: header links/CTA clickable (not covered by decoration) | desktop 1440x900 | PASS | [href="#services"]:true button.btn-primary:true er a[href="#home"]:true t([aria-controls]):true svcTop=88 cta dialog=1 |
| season=none: loads clean (no console errors/failed requests), no h-overflow | desktop 1440x900 | PASS |  sw=1432,1440 |
| season=none: header links/CTA clickable (not covered by decoration) | desktop 1440x900 | PASS | [href="#services"]:true button.btn-primary:true er a[href="#home"]:true t([aria-controls]):true svcTop=88 cta dialog=1 |
| page loads (200, h1 present) | mobile 390x844 | PASS | status 304, h1="Kelajakni bugunbirga quramiz." |
| no console errors / failed requests on load | mobile 390x844 | PASS |  |
| no horizontal overflow | mobile 390x844 | PASS | scrollWidth 390 vs 390 |
| mobile menu link -> #home scrolls + active + menu closes | mobile 390x844 | FAIL | top=-2917, closed=true, active=#portfolio |
| mobile menu link -> #services scrolls + active + menu closes | mobile 390x844 | FAIL | top=832, closed=true, active=#home |
| mobile menu link -> #portfolio scrolls + active + menu closes | mobile 390x844 | FAIL | top=1842, closed=true, active=#home |
| mobile menu link -> #about scrolls + active + menu closes | mobile 390x844 | FAIL | top=4188, closed=true, active=#home |
| mobile menu link -> #process scrolls + active + menu closes | mobile 390x844 | FAIL | top=5418, closed=true, active=#home |
| mobile menu link -> #faq scrolls + active + menu closes | mobile 390x844 | FAIL | top=6494, closed=true, active=#home |
| mobile menu link -> #contact scrolls + active + menu closes | mobile 390x844 | FAIL | top=7652, closed=true, active=#home |
| mobile menu opens/closes via button | mobile 390x844 | PASS | open=true closed=true |
| mobile menu closes on Escape | mobile 390x844 | PASS |  |
| mobile menu CTA opens inquiry & closes menu | mobile 390x844 | PASS |  |
| theme toggle (header) switches dark<->light | mobile 390x844 | PASS | true->false->true |
| theme toggle (footer) switches + aria-pressed | mobile 390x844 | PASS | {"dark":false,"ls":"light","pr":1} |
| theme persists after reload, no flash | mobile 390x844 | PASS | ls=light dark=false samples=69 sawDark=false |
| language switch uz -> ru -> en changes every section heading; html[lang] | mobile 390x844 | PASS | noCyrillicRu=[] sameRu=[] sameEn=[] lang uz/ru/en; {"home":"Innovating Tomorrow.Building Today.","services":"Complete IT Solutions for Your  |
| language persists after reload (ru, en) + html[lang] | mobile 390x844 | PASS | [["ru","ru","ru",true],["en","en","en",true]] |
| language switch keeps scroll position | mobile 390x844 | PASS | [["uz",300,347,1461,1491],["ru",647,605,1191,1260],["en",905,916,960,845]] |
| language switch (footer) works + aria-pressed | mobile 390x844 | PASS | {"st":{"l":"uz","ls":"uz"},"pr":"uz","groups":2} |
| desktop lang switcher visible >=lg only / mobile only in menu | mobile 390x844 | PASS | visibleInHeaderBar=false |
| services accordion: open/close, one at a time | mobile 390x844 | PASS | n=6 open1=false,true,false,false,false,false open2=false,false,true,false,false,false closed=false,false,false,false,false,false |
| "Shu xizmatni tanlash" opens inquiry with that service preselected | mobile 390x844 | PASS | service="UI/UX dizayn" pressed=["UI/UX dizayn","Veb / mobil ilova ($5k–$15k)"] |
| body scroll locked while modal open | mobile 390x844 | PASS | overflow=hidden |
| inquiry: empty submit shows 3 errors, no POST | mobile 390x844 | PASS | ["Iltimos, ismingizni kiriting (kamida 2 ta harf).","Iltimos, aloqa uchun telefon, Telegram yoki email kiriting.","Iltimos, loyiha haqida qi |
| inquiry: invalid contact shows contact error | mobile 390x844 | PASS | {"c":"Iltimos, aloqa uchun telefon, Telegram yoki email kiriting.","n":false,"b":false} |
| inquiry: error clears when corrected + valid submit POSTs /api/inquiry -> success | mobile 390x844 | PASS | posts=200 title="So‘rovingiz qabul qilindi" |
| inquiry: close after success resets form + unlocks scroll | mobile 390x844 | PASS | closed=true unlocked=true vals=["","",""] |
| inquiry: server error (502 {ok:false}) shows error UI, form kept | mobile 390x844 | PASS | {"form":true,"alert":["Arizani yuborib bo‘lmadi. Internetni tekshirib, qayta urinib ko‘ring."],"vals":"Err Test"} |
| inquiry: Escape / backdrop / X close modal | mobile 390x844 | PASS | [["Escape",true],["X",true],["backdrop",true]] |
| inquiry: honeypot filled -> ignored (API ok, success shown, nothing created) | mobile 390x844 | PASS | hp={"tab":-1,"w":1,"h":1,"aria":true} api=[200,{"ok":true}] |
| inquiry: API rejects invalid payload (422) and bad JSON (400) | mobile 390x844 | PASS | [422,400] |
| scroll restored after modals closed | mobile 390x844 | PASS |  |
| portfolio filters change cards | mobile 390x844 | PASS | tabs=Barchasi,CRM va SaaS,Mobil ilovalar,Onlayn do‘kon counts=4,2,1,1 |
| portfolio: card click opens project modal; CTA opens inquiry | mobile 390x844 | PASS | project="Synthesis Fintech va Moliya CRM" -> inquiry {"d":1,"t":true,"lock":"hidden"} |
| portfolio: card opens via keyboard Enter; project modal closes (X / Esc) | mobile 390x844 | PASS | enter=true X=true Esc=true |
| showcase modal: opens, tabs switch content, CTA -> inquiry | mobile 390x844 | PASS | tabs=4 titles=["Synthesis Fintech va Moliya CRM","Nova Jamoaviy Nazorat Mobil Ilovasi","Onyx Audio Onlayn Do‘kon Platformasi","LogiTrack Log |
| showcase modal: closes with X | mobile 390x844 | PASS |  |
| FAQ accordion: open, one at a time, close | mobile 390x844 | PASS | [[false,true,false,false,false,false,false],[false,false,true,false,false,false,false],[false,false,false,false,false,false,false]] |
| FAQ: CTA button opens inquiry | mobile 390x844 | PASS |  |
| contact: button opens inquiry | mobile 390x844 | PASS |  |
| contact: no broken channel links (channels empty => none or valid) | mobile 390x844 | PASS | [] |
| legal modal (privacy) opens, locks scroll, closes | mobile 390x844 | PASS | {"d":1,"t":242,"lock":"hidden"} |
| legal modal (terms) opens, locks scroll, closes | mobile 390x844 | PASS | {"d":1,"t":247,"lock":"hidden"} |
| body scroll lock restored: page scrolls after modal close | mobile 390x844 | PASS |  |
| scroll progress bar moves | mobile 390x844 | PASS | 0.00 -> 0.55 -> 1.00 |
| no console errors / failed requests over full session | mobile 390x844 | PASS |  |
| 404 page renders in browser, home link works | mobile 390x844 | PASS | 404 "Sahifa topilmadi · Страница не найдена · Page not found" -> http://localhost:3191/ |
| season=spring: loads clean (no console errors/failed requests), no h-overflow | mobile 390x844 | PASS |  sw=390,390 |
| season=spring: header links/CTA clickable (not covered by decoration) | mobile 390x844 | FAIL | rols="mobile-nav"]:true er a[href="#home"]:true t([aria-controls]):true menuLink:true svcTop=832 |
| season=summer: loads clean (no console errors/failed requests), no h-overflow | mobile 390x844 | PASS |  sw=390,390 |
| season=summer: header links/CTA clickable (not covered by decoration) | mobile 390x844 | FAIL | rols="mobile-nav"]:true er a[href="#home"]:true t([aria-controls]):true menuLink:true svcTop=816 |
| season=autumn: loads clean (no console errors/failed requests), no h-overflow | mobile 390x844 | PASS |  sw=390,390 |
| season=autumn: header links/CTA clickable (not covered by decoration) | mobile 390x844 | FAIL | rols="mobile-nav"]:true er a[href="#home"]:true t([aria-controls]):true menuLink:true svcTop=832 |
| season=winter: loads clean (no console errors/failed requests), no h-overflow | mobile 390x844 | PASS |  sw=390,390 |
| season=winter: header links/CTA clickable (not covered by decoration) | mobile 390x844 | FAIL | rols="mobile-nav"]:true er a[href="#home"]:true t([aria-controls]):true menuLink:true svcTop=832 |
| season=none: loads clean (no console errors/failed requests), no h-overflow | mobile 390x844 | PASS |  sw=390,390 |
| season=none: header links/CTA clickable (not covered by decoration) | mobile 390x844 | FAIL | rols="mobile-nav"]:true er a[href="#home"]:true t([aria-controls]):true menuLink:true svcTop=832 |
| GET /robots.txt -> 200 /text\/plain/ | both | PASS | 200 text/plain 80B |
| GET /sitemap.xml -> 200 /xml/ | both | PASS | 200 application/xml 253B |
| GET /manifest.webmanifest -> 200 /(manifest\+json|json)/ | both | PASS | 200 application/manifest+json 359B |
| GET /opengraph-image -> 200 /image\/png/ | both | PASS | 200 image/png 93684B |
| GET /apple-icon -> 200 /image\/png/ | both | PASS | 200 image/png 3032B |
| /twitter-image -> 200 image | both | PASS | 200 image/png |
| /nope -> 404 with custom page | both | PASS | 404 |
| sitemap/robots reference consistent origin | both | PASS | <loc>https://nexvult.uz / Sitemap: https://nexvult.uz/sitemap.xml |

## tests/e2e.mjs changes needed

- Nav: `a[aria-current]` not `a[data-active]`; nav/logo aria-labels are localized, use `header nav.hidden` and `header a[href="#home"]`.
- Theme button is in header (`header button.icon-btn-glass:not([aria-controls])`), dock removed; lang switch is `[role=group] button[lang=xx]` (header >=lg, inside #mobile-nav below), 3 languages.
- Portfolio filters are `#portfolio [role=group] button[aria-pressed]` (no role=tab).
- Close buttons have localized aria-labels: use `[role=dialog] button.icon-btn-glass`; `#inquiry-modal-title` gone, use `[role=dialog] form`.
- Bad-JSON API test needs `Content-Type: application/json` (now 415 otherwise); do not call the real API with valid/honeypot payloads (Telegram configured).
- Contact link checks: channels are empty, assert no `#`/empty hrefs only. Team checks removed.