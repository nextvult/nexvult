# NEXVULT — Jamoa portfolio loyihasi (ish jurnali)

> Bu fayl loyiha bo'yicha barcha talab, qaror va qilingan ishlarni saqlaydi. Har bir bosqichdan keyin yangilanadi.

## Talablar (foydalanuvchidan, 2026-12-14)
- Jamoa uchun portfolio sayt.
- **Limitni tejash**: oddiy ishlarga yengil model (haiku/sonnet), qiyin joylarga kuchli model (opus). Agentlarni faqat kerak bo'lganda ochish.
- **Tezlik**: ishni tez bajarish.
- **Sifat**: yuqori sifat, boshqalarnikiga o'xshamagan, o'ziga xos dizayn.
- **Responsive**: barcha qurilmalarga (mobil, planshet, desktop) moslashsin.
- **Hujjatlash**: hamma narsa shu MD faylga yozib borilsin.

## Boshlang'ich holat
- `nexvult.zip` → `nexvult/` papkaga ochildi.
- Dastlabki stack: Vite 8 + React 19 + TypeScript + Tailwind v4 + motion + lucide-react. (2026-12-14 da Next.js 16 ga ko'chirildi — qarang Jurnal.)
- Google AI Studio'da yaratilgan (`@google/genai`, `GEMINI_API_KEY`).
- Komponentlar: Navbar, HeroSculpture, ServicesSection, PortfolioSection, MetricsAndPartner, CtaAndFooter, Modals, NexvultLogo.
- Kontent: `src/data/content.ts`.

## Jurnal
- 2026-12-14 — zip ochildi, loyiha tuzilmasi o'rganildi. Keyingi vazifa kutilmoqda.
- 2026-12-14 — Loyiha Next.js'ga ko'chirildi va bir qator yaxshilashlar qilindi:
  - Dastlabki Vite versiyasi git commit sifatida saqlandi: "Snapshot: original Vite version (AI Studio)". Git loyihada shu maqsadda ishga tushirildi; kerak bo'lsa git orqali tiklash mumkin.
  - Stack: Next.js 16.5.1 (App Router, `src/app/`), React 19.3, Tailwind v4 (`@tailwindcss/postcss`), TypeScript 5.9, motion 15, lucide-react 1.x.
  - O'chirildi: `vite`, `express`, `@google/genai`, `dotenv` (ishlatilmagan), `index.html`, `vite.config.ts`, `metadata.json`, `src/main.tsx`.
  - Shriftlar `next/font` orqali yuklanadi (DM Sans, Plus Jakarta Sans, JetBrains Mono) — tashqi Google Fonts so'rovi yo'q.
  - SEO: Metadata API (Open Graph, Twitter, canonical), `robots.txt`, `sitemap.xml`, SVG favicon (`src/app/icon.svg`), 404 sahifasi.
  - Rasmlar `public/images` papkasiga ko'chirildi va `next/image` bilan ko'rsatiladi (AVIF/WebP, moslashuvchan o'lchamlar).
  - Mavzu (tema) va til `localStorage`'da saqlanadi; inline skript mavzu "miltillashi"ni oldini oladi.
  - Aloqa formasi endi haqiqatan yuboriladi: `POST /api/inquiry` (`src/app/api/inquiry/route.ts`) → `TELEGRAM_BOT_TOKEN` va `TELEGRAM_CHAT_ID` o'rnatilgan bo'lsa Telegram botga, aks holda server logiga yoziladi. Validatsiya, honeypot (spam himoyasi), so'rovlar chegarasi (IP boshiga 10 daqiqada 5 ta), yuklanish va xato holatlari bor.
  - Accessibility: "skip link", ko'rinadigan fokus halqasi, modallarda fokus ushlab turiladi va qaytariladi, Escape mobil menyuni yopadi, boshqaruvlarda `aria-pressed`/`aria-invalid`, modal ochiq bo'lganda sahifa skrollini qulflash, `prefers-reduced-motion` hisobga olinadi.
  - Mobil: telefonlarda modallar pastdan chiquvchi "bottom sheet" ko'rinishida ochiladi; inputlar 16px (iOS'da avtomatik zoom yo'q); tugmalar kattaroq; telefonda hero haykali kichikroq; hero CTA tugmalari to'liq kenglikda; portfolio filtri gorizontal skroll bilan; "notch"li telefonlar uchun safe-area paddinglari; anchorlar uchun sticky header bo'yicha skroll offset.
  - Footer: soxta YouTube havolasi olib tashlandi; ijtimoiy havolalar `src/data/content.ts` dagi `SITE_CONTACT` dan olinadi va faqat to'ldirilganda ko'rinadi.
  - Agentlar: Sonnet agenti ServicesSection, MetricsAndPartner, CtaAndFooter komponentlarida responsive/a11y tuzatishlarini qildi; boshqa Sonnet agenti skrinshotlar bilan vizual QA o'tkazmoqda; Haiku hujjatlarni yozdi.
- 2026-12-14 — Animatsiyalar tartibga solindi va mavzu almashinuvi silliqlashtirildi:
  - Hero (`HeroSculpture.tsx`): logo orqasidagi aylanuvchi orbita halqalari olib tashlandi; logoning cheksiz "suzishi" va yorug'lik dog'ining pulsatsiyasi o'chirildi (faqat statik nur va yengil kursor og'ishi qoldi).
  - "Ishonchli hamkor" (`MetricsAndPartner.tsx`): shisha qatlamlar orqasidagi aylanuvchi orbita olib tashlandi; faol qatlam masshtabi 1.03 gacha kamaytirildi, bahor (spring) o'rniga qisqa ease-out.
  - Barcha bo'limlar: kirish animatsiyalari ≤0.5s, siljish ≤16px, stagger umumiy ~0.3s bilan cheklandi; hover siljishlari kichraytirildi; hero haykali uchun scale o'rniga yengil y-siljish.
  - Portfolio: `layout` animatsiyalari olib tashlandi, filtrda panel tez opacity crossfade bilan almashadi (grid sakramaydi).
  - Mavzu almashinuvi (`App.tsx` `toggleTheme`): View Transitions API orqali 450ms crossfade (`globals.css`), API bo'lmasa `theme-transition` klassi bilan CSS transition (~400ms). Dock va footer bir xil funksiyadan foydalanadi; `prefers-reduced-motion` hurmat qilinadi. Eski `body { transition }` olib tashlandi.
- 2026-12-14 — "Xizmatlar" bo'limi qisqartirildi (`ServicesSection.tsx`, `servicesSection` matni): sarlavha, 1 jumlalik izoh va 6 ta qisqa qator (ikonka, nom, 1 qator tavsif, muddat). Tafsilot (3 ta natija, texnologiyalar, "Shu xizmatni tanlash") faqat tanlangan qatorda accordion sifatida ochiladi. Kicker, takroriy yorliqlar va ortiqcha tugma olib tashlandi; tugma `btn-primary` klassini ishlatadi.
- 2026-12-14 — Shrift va shisha tugmalar. Shriftlar almashtirildi: sarlavha Bricolage Grotesque, matn Onest, mono Geist Mono (`--font-bricolage`, `--font-onest`, `--font-geist-mono`). `globals.css` ga `.btn-primary`, `.btn-glass`, `.chip-glass`, `.icon-btn-glass` (qorong'i/yorug' variantlar, lime focus ring) qo'shildi va App, Navbar, Portfolio, Metrics, CtaAndFooter, Modals dagi tugmalarga qo'llandi. Hero h1 o'lchami biroz kichraytirildi.
- 2026-12-14 — Metrikalar bandi olib tashlandi (jamoa yangi, raqamlar haqiqiy emas): `MetricsAndPartner.tsx` dagi hisoblagich, `metrics` prop, `copy.metrics` (uz+en) va `MetricItem` turi o'chirildi. Hover tili yangilandi: kartalarda (portfolio, ustunlar, jarayon qadamlari, xizmat qatorlari) kursorga ergashuvchi lime "spotlight" (`.hover-spotlight`, `src/lib/spotlight.ts`) va chegara tusi; portfolio rasmida ≤1.04 zoom, yengillashuvchi overlay va strelka; nav/footer havolalarida chapdan o'suvchi underline (`.link-underline`). Hover faqat `(hover: hover) and (pointer: fine)` da, `prefers-reduced-motion` da harakatsiz.
- 2026-12-14 — Footer "Typography Footer" ko'rinishida qayta yasaldi (`CtaAndFooter.tsx`): ikkala mavzuda ham qorong'i katta karta, ulkan NEXVULT wordmark (clamp bilan), tagline + dumaloq strelka (so'rov modali), nav havolalari, logo belgisining xira watermarki, o'ng chetda lime nur, pastda copyright, ijtimoiy tarmoqlar, maxfiylik/shartlar va mavzu/til tugmalari. Mobil: havolalar 2 ustunda, pastki qator ustma-ust, suzuvchi dock uchun pastki padding.
- 2026-12-14: Header ekran chetlaridan ajratildi (suzuvchi shisha panel, max 1240px, yumaloq, mobil menyu ichida ochiladi). Hero va header tugmalariga `.btn-liquid` (src/app/liquid.css) qo'shildi: hoverda suyuqlik pastdan to'lib, to'lqinli sirt bilan ko'tariladi.

### 2026-12-14 — Jamoa / Savollar / Aloqa bo'limlari, navigatsiya, silliq scroll
- **Yangi bo'limlar** (`src/App.tsx` da ulangan, tartib: Services, Portfolio, About+Process, Team, FAQ, Contact, CTA+Footer): `TeamSection` (#team), `FaqSection` (#faq), `ContactSection` (#contact).
- **Haqiqiy ma'lumotni qayerga yozish:** jamoa — `src/data/team.ts` (hozir 4 ta placeholder), fotosuratlar — `public/images/team/`; aloqa — `src/data/contact.ts` (`CONTACT_EXTRA`) va `SITE_CONTACT` (`src/data/content.ts`); savollar — `src/data/faq.ts`.
- **Navigatsiya:** desktop header endi Xizmatlar, Loyihalar, Jamoa, Savollar, Aloqa (Bosh sahifa — logotip, Jarayon — olib tashlandi); `lg` (1024px) dan pastda menyu tugmasi. Mobil menyuda barcha havolalar (Home, Process ham). `SiteCopy.nav` ga `team/faq/contact` qo'shildi (uz: Jamoa, Savollar, Aloqa). Footer havolalariga ham qo'shildi (gorizontal qatorga o'tkazildi).
- **Tuzatishlar:** footer (doim qorong'i karta) dagi tema/til tugmalari light rejimda kulrang ko'rinardi — `.chip-glass-dark` qo'shildi; bo'limlar oralig'i bir xillashtirildi (mobil `py-14`, desktop `py-24`; Services→Portfolio oralig'i ~160px dan ~112px ga tushdi); CTA bo'limi paddingi qisqartirildi.
- **Silliq scroll:** `lenis` o'rnatildi, `src/components/SmoothScroll.tsx` (lerp 0.08, wheelMultiplier 0.85, `syncTouch: false` — telefonda native scroll). `prefers-reduced-motion` da o'chiriladi. `a[href^="#"]` bosilganda `lenis.scrollTo` (CSS `scroll-margin-top: 96px` Lenis tomonidan hisobga olinadi, shu uchun offset +64); modal ochilganda `lenis.stop()`, yopilganda `start()`; modal panellari va mobil menyuda `data-lenis-prevent`.

### 2026-12-14 — Halollik tozalash (brendlar, portfolio, CTA, jamoa)
- **Olib tashlandi:** hero ostidagi "ishonchli brendlar" bandi (`TRUSTED_BRANDS`, `hero.trustedLabel`); Footer ustidagi "G‘oyangiz bormi?" CTA bo‘limi (`ctaSection`); Jamoa bo‘limi (`TeamSection.tsx`, `src/data/team.ts`, `nav.team`, navbar/footer havolalari). Aloqa bo‘limi endi to‘g‘ridan-to‘g‘ri footer oldida.
- **Portfolio = konsept ishlar:** uydirma mijozlar, foiz/MAU/$ natijalar va "Verified Outcome" yorliqlari olib tashlandi. `client` maydoni o‘chirildi; `impactMetric` — qisqa "Konsept · ..." qatori; `results` endi raqamsiz `string[]` ("Bu konsept nimani ko‘rsatadi"). Kartada, loyiha modalida va showcase modalida "Konsept ish" / "Concept" belgisi (`portfolioSection.conceptBadge`). Bo‘lim sarlavhasi va izohi yangi jamoa ekanini halol aytadi.
- `docs/copy-review.md` dagi content.ts/komponentlarga tegishli takliflar qo‘llandi (sentence case, kalkalar, apostroflar, javob vaqti hamma joyda "1 ish kuni").
- 2026-12-14 — Tekshiruv: portfolio kicker'i ("Konsept ishlar") CSS/Tailwind `capitalize` ishlatmaydi va matn o'zgarmay ko'rinadi, shuning uchun o'zgartirish kiritilmadi; header navigatsiyasi 768px da sig'maydi (uz yorliqlar uchun bo'sh joy yo'q), `lg` breakpoint saqlab qolindi; About/Process/FAQ oralig'i boshqa bo'limlar bilan bir xil (96+96px).
- 2026-12-14 — Muddat va'dalar olib tashlandi: xizmatlarda `timeline`, jarayon qadamlarida `duration` (tur, ma'lumot, UI) o'chirildi; "1 ish kuni ichida", "har 2 haftada" kabi matnlar neytral so'zlarga almashtirildi. Kursorga ergashuvchi yashil spotlight hover (`hover-spotlight`, `spotlightMove`) Services va MetricsAndPartner'dan olib tashlandi. `tsc --noEmit` xatosiz.
- 2026-12-14 — FAQ/Aloqa/Portfolio: FAQ tugmasi paddingsiz (faqat `min-h-12`) bo'lgani uchun matn siqilgan edi — padding, `whitespace-nowrap`, min-h 44px qo'shildi. Muddat/"1 ish kuni" va'dalari faq.ts va contact.ts dan olib tashlandi (JSON-LD ma'lumotdan avtomatik). `hover-spotlight` va `spotlightMove` shu fayllardan olib tashlandi, o'rniga oddiy border tint hover.
- 2026-12-14 — Xavfsizlik tuzatildi (`src/app/api/inquiry/route.ts`): rate limit endi `x-real-ip` / XFF oxirgi qiymatiga tayanadi + global limit (60/10 daqiqa), `hits` hajmi cheklangan; tana 16 KB dan oshsa 413; `null` JSON 400; content-type 415; Origin tekshiruvi 403; log'da shaxsiy ma'lumot yo'q; boshqa metodlar 405. CSP (L3) ataylab qo'shilmadi (inline theme skripti va JSON-LD sabab).
- 2026-12-14 — Modals.tsx/route.ts QA tuzatishlari: ariza modali har ochilganda to'liq tozalanadi (maydonlar, xatolar, submitted/sending/sendError, tanlangan xizmat), yopilganda yuborilayotgan so'rov AbortController bilan bekor qilinadi; API xatosi (503 ham) endi hech qachon muvaffaqiyat ekranini ko'rsatmaydi. LegalModal Escape bilan yopiladi; barcha dialoglarga `aria-labelledby` va uz/en `aria-label` qo'shildi; light rejimda yashil matn #3A7000 (kontrast ≥5.5:1). `route.ts`: production'da Telegram env yo'q bo'lsa 503 `not_configured` + console.error, dev'da ogohlantirish bilan ok.
- 2026-12-14 — QA tuzatishlari (App/Navbar/CSS): suzuvchi tema/til dock olib tashlandi, boshqaruvlar header'ga ko'chirildi (mobilda til menyu ichida); til tugmasi aria-label'i ko'rinadigan matnni o'z ichiga oladi; `scrollbar-gutter: stable` bilan modal siljishi bartaraf etildi; `--header-offset` (96px, past ekranda 72px) bilan anchor offset yagona qilindi; yorug' rejimda yashil matn #3A7000 va fokus halqasi qoraytirildi; `spotlight.ts`, `.hover-spotlight`, `.pb-safe`, `.is-active` o'chirildi; Lenis faqat desktop (pointer:fine) da dinamik yuklanadi.
- 2026-12-14 — QA tuzatishlari (bo'limlar): yorug' temada yashil matn #3A7000 ga o'zgartirildi (kontrast ≥4.5:1); portfolio kartalari endi haqiqiy `<button>` (stretched overlay), filtr `aria-pressed` tugmalar guruhi, meta qator o'raladi; process bo'limidagi bo'shliq (md) tuzatildi; footer aria-label lari uz/en lokalizatsiya qilindi; `ServiceItem.num` o'chirildi; nusxa ko'chirish taymeri tozalanadigan bo'ldi.
- 2026-12-14: Uch tilli (UZ/RU/EN) qo‘llab-quvvatlash: App, Modals (`lang` prop), footer 3 tugmali til almashtirgich, 404, layout (ru_RU, tema skripti). Til almashtirish endi silliq: `changeLang` View Transitions (blur+crossfade, `src/app/transitions.css`, `html[data-vt="lang"]`), API bo‘lmasa `main.lang-fade` zaxira.
- 2026-12-14 — Header qayta dizayn qilindi (logotipdan olingan geometriya): faol/hover nav ko'rsatkichi — 23° qiyshiq lime "pichoq" plastinkasi (motion layoutId bilan siljiydi); nav va tugmalar orasida shu burchakdagi ajratgich; logoga hover — pichoq bir marta siljib, ustidan yaltirash o'tadi (≤400ms, reduced-motion'da o'chadi); scroll'da header ixchamlashadi va pastki chetida lime "pichoq + chiziq" aksenti chiqadi (App.tsx'dagi progress bar saqlandi). Tillar: UZ·RU·EN segmentli almashtirgich (aria-pressed, LANGS/LANG_LABELS dan), mobil menyuda ham. Barcha aria-label'lar uz/ru/en. Fayllar: `Navbar.tsx`, `NexvultLogo.tsx` (`interactive` prop), `liquid.css` (`.nv-*` klasslar). Header tashqi wrapper'i `sticky` (positioned) va overflow:hidden yo'q — qor qopqog'i uchun joy bor.
- 2026-12-14 — Yashil soyalar va porlashlar olib tashlandi: btn-primary tashqi va hover lime glow, chip tanlangan holat glow, fokus halqasi glow'i, Metrics'dagi lime radial aura blob va faol blade ichki halqasi o'chirildi (yoki neytral rgba(0,0,0,0.25) soyaga almashtirildi); lime fill/stroke/matn saqlandi, fokus outline'lari o'zgarmadi.
- **2026-12-14 — Qishki qatlam ulandi.** `src/components/winter/` Dek–Fev oylarida avtomatik yoqiladi (tugma yo'q): fon qor yog'ishi (App.tsx), header ustida 3–5 ta notekis qor uyumi + muz sumalaklar (Navbar.tsx), logo ustida qor, hero arkasida qor, footerda pastki qor uyumlari va yuqori sumalaklar, FAQ kartasida sovuq naqsh. Barcha yashil soya/glow'lar olib tashlandi; til almashtirgich faol holati neytral plastinka + kichik lime chiziqqa almashtirildi. Mavsumdan tashqarida hech narsa render qilinmaydi.

### 2026-12-14 — Mavsumiy tizim
- `src/components/seasons/` yaratildi: `getSeason`/`useSeason` (`?season=` bilan ko'rish), 4 ta slot (fon, header cheti, logo, footer), har mavsum alohida yuklanadi. Qishning eski mount'lari slotlarga almashtirildi.
- Qor uyumlari endi header chetiga aniq o'tiradi (yumaloq burchaklarga mos), bog'lovchi chiziq va ko'k kontur olib tashlandi; ochiq temada oq→#E3EAF2 va neytral soya. Muzliklarda ham kontur yo'q.
- Til almashtirgich: tanlangan holatda yashil umuman yo'q (qorong'i: oq/12% plita; yorug': oq plita + soya).
- Spring footer: gul barglari qat'iy px o'lchamda (keng kartada kattalashmaydi).
- Hujjat: `src/components/seasons/README.md`.

- 2026-12-14 — Footer tanlangan til/mavzu tugmalari neytral (oq 12% plastinka, yashil yo'q) qilindi; spring header gul novdalari header chetiga tegib turadi (bottom offset -4 → -1).
- 2026-12-14 — QA tuzatishlari (Modals/App/Portfolio/not-found): inquiry formada xato bo'lsa fokus birinchi noto'g'ri maydonga o'tadi, majburiy maydonlar belgilandi (* va aria-required); modal ochiqda sahifa `inert`; 404 va placeholder kontrasti oshirildi; portfolio filtrida chekka xira effekti; hero pastki bo'shlig'i kamaytirildi.
- 2026-12-14 — QA tuzatishlari (header/fasllar): header har doim bir xil yuqori joy (top-7/mt-6) bilan — gidratsiyadan keyin sakrash yo'q; qishga xos HeroSnow/FrostCorner endi lazy slot (`SeasonHeroSnow`, `SeasonFrostCorner`) orqali, `winter/index.ts` va `config.ts` o'chirildi; til tugmalarida `aria-label` olib tashlandi (ko'rinadigan matn = nom, `lang`+`title` qoldi); kuz barglari footerda faqat desktop o'ng-o'rtada (tugmalardan tashqarida), yoz nurlari o'ng-yuqoriga ko'chirildi, qish muzliklari qisqartirildi.
- 2026-12-14 — QA tuzatishlar (inquiry + canvas): kuz Background'da clearRect oldidan setTransform(dpr) qo'shildi (HiDPI'da izlar qolardi). `/api/inquiry`: global limit endi faqat validatsiyadan o'tgan so'rovlarni sanaydi (200/10 daqiqa), asosiy limit — mijoz bo'yicha 5/10 daqiqa; origin tekshiruvi Host / x-forwarded-host / NEXT_PUBLIC_SITE_URL bilan, www/apex teng, Origin yo'q bo'lsa ruxsat; IP header bo'lmasa user-agent + accept-language hash'i kalit bo'ladi.
- 2026-12-14 — Yakuniy QA: mobil (touch) menyu havolasi sahifani scroll qilmasligi tuzatildi (`Navbar.tsx` `handleLinkClick`: touch/reduced-motion'da preventDefault, menyu yopilgach ~320ms kutib `scrollIntoView` (reduced-motion'da `auto`), `history.replaceState`; desktopda Lenis o'zi ishlaydi, ikki marta ishlov berilmaydi). `tests/e2e.mjs` yangi UI selektorlariga moslandi (120 PASS / 0 FAIL, 1440 va 390), `/api/inquiry` POST'lari to'siladi — haqiqiy Telegram chaqirilmaydi.
- **2026-12-14:** Portfolio filtri 360-480px da 2x2 gridga o'tdi (scroll/fade olib tashlandi); kuz header barglari chekka ustiga joylashtirildi (geometriya qayta hisoblandi); Legal yopish tugmasi 36px.

### 2026-12-14 — SEO: til marshrutlari, metadata, JSON-LD
- **Marshrutlar:** root layout endi `src/app/[[...lang]]/` (ixtiyoriy catch-all): `/` = o'zbekcha (asosiy, canonical), `/ru`, `/en`. `generateStaticParams` + `dynamicParams=false` — uchala sahifa build'da statik HTML; `/uz` va boshqa yo'llar 404. Proxy/redirect yo'q (botlar uchun xavfsiz). `<html lang>` serverda to'g'ri chiqadi.
- **Til almashtirish:** header va footer'dagi tugmalar endi haqiqiy `<a href hreflang>` havolalar (`aria-current="page"`); oddiy bosishda `App.changeLang` `router.push(..., { scroll: false })` qiladi va uni `document.startViewTransition` ichiga o'raydi (avvalgi blur crossfade saqlandi). `?season=` so'rovi saqlanadi. Tanlov `localStorage` (`nexvult-lang`) ga yoziladi, lekin avtomatik yo'naltirish yo'q.
- **Metadata** (`src/data/seo.ts` — barcha SEO matnlari shu yerda): har til uchun title (≤60) va description (≤155), canonical, `hreflang` (uz/ru/en/x-default), OG locale, til bo'yicha OG rasm `/og/uz|ru|en` (`src/app/og/[lang]/route.tsx`; eski `opengraph-image`/`twitter-image` o'chirildi). `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` / `NEXT_PUBLIC_YANDEX_VERIFICATION` bo'lsa meta teg qo'shiladi (`.env.example`).
- **JSON-LD** (`[[...lang]]/structured-data.tsx`, serverda): ProfessionalService (+ xizmatlardan OfferCatalog), WebSite, WebPage, FAQPage — bitta `@graph`. Email/telefon/sameAs faqat `SITE_CONTACT`/`CONTACT_EXTRA` to'ldirilganda chiqadi. FaqSection'dagi takroriy FAQPage olib tashlandi; endi barcha javoblar HTML'da (yopiq panel `inert`, balandligi 0).
- **No-JS:** `<noscript>` ichidagi uslub motion'ning boshlang'ich `opacity:0`/siljishini bekor qiladi — JS'siz crawler'lar ham kontentni ko'radi; JS bilan ko'rinish o'zgarmagan.
- `sitemap.xml` — 3 URL, har birida `xhtml:link` hreflang. `robots.txt` — `Host` qo'shildi. E2E test URL'ga asoslangan til almashinuvi uchun yangilandi.

### 2026-12-14 — Kirill shriftlari va yakuniy tekshiruv
- `layout.tsx`: Onest'ga `cyrillic` subset qo'shildi; Bricolage Grotesque kirillni qo'llamaydi, shuning uchun ru sarlavhalari uchun Manrope (`--font-display-ru`, `preload: false`) `:lang(ru)` orqali ulandi (`globals.css`). uz/en ko'rinishi o'zgarmagan.
- Lighthouse (prod): / mobil 96/100/100/100 (LCP 1.1s, CLS 0, TBT 220ms), desktop 100; /ru mobil 92/100/100/100 (TBT 340ms), desktop 100. OG rasmlar (/og/uz|ru|en) 1200x630, kirill to'g'ri chiqadi.

## Ochiq masalalar (foydalanuvchi qarori kerak)
- **Aloqa ma'lumotlari to'ldirilsin:** `SITE_CONTACT` (email, Telegram, Instagram, GitHub, LinkedIn) va `src/data/contact.ts` dagi `CONTACT_EXTRA` (telefon, manzil, ish vaqti) — bo'sh bo'lsa Aloqa bo'limi kam ma'lumotli ko'rinadi.
- **Muhit o'zgaruvchilari** `.env.local` (yoki hosting paneli) da o'rnatilsin: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `NEXT_PUBLIC_SITE_URL`.
- **`public/assets/aistudio/*.png`** fayllari ishlatilmayapti (biri 1.8 MB). O'chirilsin yoki ishlatilsin.
- **OG preview rasmi** (1200×630) hali tayyorlanmagan.

## Joriy holat (2026-12-14)
**Tayyor:** SEO bajarildi (metadata, JSON-LD, sitemap, hreflang, OG, URL asosidagi til: /, /ru, /en). Repo: github.com/nextvult/nexvult. Hosting: Vercel (domen nexvult.uz). Next.js 16.5, uz/ru/en, fasllar tizimi (`?season=`), yangi header, QA tuzatishlari, mobil menyu scroll bugi tuzatilgan. `tsc --noEmit` va `npm run build` toza.

**QA:** funksional — 120 PASS / 0 FAIL (1440x900 va 390x844). Qolgan past darajali masalalar (`docs/qa/final-*.md`): accessibility — dialog h3/h4 sarlavhalari (qabul qilingan), Legal yopish tugmasi 32px, inputlarga `autocomplete` yo'q, 404 sahifasi "404" kontrasti; responsiv — 1920 da tor konteyner, mavsumiy bezaklar (yoz nurlari, kuz/bahor barglari) header/footer bilan qisman ustma-ust, portfolio filtri 360 da o'ngga scroll bo'ladi (4-chip yarim ko'rinadi), 360 footer boshqaruvlari 2 qatorga o'raladi, CSP ataylab yo'q.

**Egasi to'ldirishi kerak:** `SITE_CONTACT` (`src/data/content.ts`), `CONTACT_EXTRA.phone` (`src/data/contact.ts`); `.env.local` da `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `NEXT_PUBLIC_SITE_URL`; OG rasm (1200x630); ishlatilmayotgan `public/assets/aistudio/*.png`. Git: o'zgarishlar commit qilinmagan.

**Testlar:** `npm i --no-save puppeteer-core`, so'ng `npm run build && npx next start -p 3200` va `node tests/e2e.mjs http://localhost:3200` (Chrome: `CHROME_PATH`, standart `/usr/bin/google-chrome`).

### 2026-12-14 — Deploy tayyorgarligi
- Rate limit `src/lib/ratelimit.ts` ga ajratildi: `UPSTASH_REDIS_REST_URL/TOKEN` bo'lsa Upstash (sliding window, 5/10 daqiqa mijoz, 200/10 daqiqa global), aks holda xotiradagi variant. Route status kodlari o'zgarmagan.
- `next.config.ts` ga CSP qo'shildi (nonce'siz, `'unsafe-inline'`; dev'da `'unsafe-eval'`), `X-Frame-Options: DENY`. Dev'da tekshirildi; prod header build'dan keyin tekshirilishi kerak.
- `docs/DEPLOY.md` (Vercel va Node hosting) va `.env.example` yangilandi.

- 2026-12-14 — Foydalanuvchi qarori: domen **nexvult.uz**, hosting **Vercel**. NEXT_PUBLIC_SITE_URL=https://nexvult.uz (allaqachon sozlangan). Vercel serverless bo‘lgani uchun ariza cheklovi to‘liq ishlashi uchun Upstash Redis (bepul tarif) tavsiya etiladi — docs/DEPLOY.md ga qarang.

- 2026-12-15 — Lokal papka GitHub (origin/main, da3525c) bilan sinxronlandi; asadbek17-devuz ning 0344271 o‘zgarishlari endi lokalda ham bor. Eski lokal holat zaxirasi: ~/Downloads/nexvult-backup-20261215-1330.tar.gz

### 2026-12-15 — Mobil moslashuv
- PortfolioSection/Modals: filtr chiplari 44px va matn o‘raladi (320 ru), Concept belgisi 12px, "Начать проект" mobilda to‘liq kenglikda, ariza paneli tugmasi bir qatorda, showcase tablarida o‘ng fade.
- Navbar.tsx/App.tsx: mobil menyu pastki qatori (til, tema, "Связаться") sticky va past ekranda ixcham; sarlavha tepadan siljishi qisqa ekranda kamaytirildi; tema tugmasi 44x44; landshaftda (balandlik <=500px) hero ikki ustunli va CTA birinchi ekranda.
- CtaAndFooter va MetricsAndPartner: footer pastki qatori tor ekranda markazlashgan ustunga o‘tdi, tugmalar min 44px va gap 8px; pillar sarlavhalari 320px da sig‘adi; izometrik plitalar mobil qurilmada bosilmaydi (pillar tugmalari bilan takrorlanadi).
- next.config.ts: dev uchun `allowedDevOrigins: ['192.168.1.11']` — telefondan lokal Wi‑Fi orqali sinash (prod'ga ta'siri yo'q).
- Tekshiruv (2026-12-15): tsc/build o‘tdi, 320–844px da gorizontal overflow yo‘q; e2e 121 PASS / 8 FAIL (keyinroq tuzatildi — yakuniy natija pastda) (eskirgan testlar: /nope matni, services/showcase selektorlari, ochiq menyu backdrop'i hamburgerni yopadi); tuzatildi: footer havolalari tablet/landshaftda 44px. Landshaftda ikkinchi hero tugma birinchi ekrandan pastda qoldi.
- Landshaft hero (App.tsx): 640–1023px va balandlik <=500px da ustunlar tepaga tekislandi (items-start) va haykal balandligi 50vh bilan cheklandi — ikkala CTA 844x390, 740x360, 932x430 da birinchi ekranga to‘liq sig‘adi; Navbar "Bog‘lanish" tugmasi lg dan past 44px.
- Mavsumiy dekor mobil tekshiruvi (320–844px, 4 mavsum + /en): overflow yo‘q, dekorlar pointer-events:none, canvas lite rejimda; bahor/kuz zarralari telefonda xiraroq (alfa 0.6/0.65) va kamroq (6/5) qilindi — hero matni ustida bezovta qilmaydi.
- tests/e2e.mjs: "404 brauzer testi" splash loader (#nx-loader, ~0.9s) ostida bosishga urinardi — endi html[data-loaded] kutiladi; /nope matn tekshiruvi "Back to home" ga o‘tkazildi (havola RSC oqimida, brauzer testi tekshiradi). Baseline (HEAD) 128 PASS/1 FAIL, yangi daraxt o‘sha 404 testidan tashqari hammasi o‘tdi.
- Yakuniy tekshiruv (2026-12-15): barcha o‘zgarishlar bilan toza build, e2e **129 PASS / 0 FAIL**, tsc toza. Mobil audit hisobot: docs/qa/mobile-audit.md.

### 2026-12-16 — Yangi shriftlar (Unbounded + Golos Text) va SEO yaxshilash
- **Shriftlar** (`[[...lang]]/layout.tsx`, `globals.css`): Bricolage Grotesque + Onest + Manrope (`:lang(ru)`) o‘rniga bitta juftlik — sarlavhalar **Unbounded**, matn/UI **Golos Text**; ikkalasi lotin + kirillni qo‘llaydi, shuning uchun `:lang(ru)` almashtirishi va Manrope olib tashlandi. Geist Mono qoldi (`preload: false`). CSS o‘zgaruvchilari: `--font-unbounded`, `--font-golos` (komponentlar `--font-display` / `--font-sans` / `font-display` orqali ishlatadi, ular o‘zgarmagan).
- Preload: faqat `latin` (har shriftdan 1 fayl = 2 ta preload). Kirill va latin-ext CSS'da `unicode-range` bilan bor — /ru da kerak bo‘lganda yuklanadi. O‘zbekcha o‘/g‘ U+2018 bilan yozilgan — ikkala shriftda bor; U+02BB (ʻ) Unbounded'da bor, Golos'da yo‘q (tizim shriftlari zaxira sifatida qo‘shildi).
- Unbounded keng va to‘q shrift, shuning uchun `globals.css` da sozlandi (komponentlardagi o‘lchamlar o‘zgarmagan): `font-size-adjust: ex-height 0.53` (optik o‘lcham), `font-semibold`→500, `font-bold`→600, `font-medium`→400, `tracking-tight`→-0.02em. Footer'dagi katta NEXVULT yozuvi alohida kichraytirildi (ex-height 0.46, -0.015em) — aks holda 1440 da strelka tugmasini siqib chiqarardi, 320 da "T" kesilardi.
- **SEO:** `seo.ts` ga `CONTENT_UPDATED` (sitemap `lastmod` endi har build'da o‘zgarmaydi — kontent o‘zgarganda qo‘lda yangilansin) va `OPENING_HOURS` (Aloqa bo‘limidagi Du–Sha 9:00–19:00) qo‘shildi. JSON-LD: logo endi PNG (`/apple-icon`, Google SVG logoni qabul qilmaydi), `openingHoursSpecification`, `slogan` (hero matni), Service'larga `serviceType`, WebPage'ga `dateModified` va `publisher`. Metadata: `authors/creator/publisher`, `category`, googlebot `max-image-preview:large`. Manifest: `id`, `lang`. Soxta reyting/manzil/sharh qo‘shilmadi; bo‘sh kontaktlar chiqmaydi.
- Tekshirildi: har sahifada bitta h1, 6 ta mantiqiy h2; `<html lang>` uz/ru/en; canonical + hreflang (uz/ru/en/x-default); OG/Twitter to‘liq; JSON-LD to‘g‘ri JSON. `tsc` va `npm run build` toza. 320/390/1440 da uz/ru/en — gorizontal overflow va sarlavha toshishi yo‘q.
- Ochiq: rasm `alt`lari loyiha nomi (`project.title`) — yetarli, lekin batafsilroq tavsif yozish mumkin.

### 2026-12-16 — "Bitta bo‘lim = bitta ekran" (to‘liq ekranli bo‘limlar)
- **Hero** (`App.tsx`, `.screen-hero`): balandligi `calc(100svh - var(--hdr-flow))` — header (sticky, oqimda) egallagan joydan keyin birinchi ekranni aniq to‘ldiradi, kontent vertikal markazda. 1440x900, 1920x1080, 1366x768, 390x844, 360x780 da keyingi bo‘lim ko‘rinmaydi; 320x568 va landshaftda kontent ekrandan baland bo‘lgani uchun tabiiy balandlik (landshaft qoidalari o‘zgarmadi, ikkala CTA birinchi ekranda).
- **Boshqa bo‘limlar** (Services, Portfolio, About, Process, FAQ, Contact): `className="screen"` — `min-height: 100svh` (fallback 100vh), flex-markazlash, yuqori padding = `--header-offset` + kichik bo‘shliq, `scroll-margin-top: 0` (navigatsiyada bo‘lim ekran tepasiga tekislanadi, kontent header ostida qolmaydi). Faqat `min-height` — uzun kontent (portfolio, FAQ, mobil) tabiiy o‘sadi, ichki skroll yo‘q. Eski `py-*` lar olib tashlandi, ichki konteynerlarga `w-full` qo‘shildi.
- **Oxirgi ekran**: `<div className="screen-last">` Contact + Footer ni bitta ekranga birlashtiradi (Contact bo‘sh joyni egallaydi). Landshaftda (balandlik ≤500px) min-height o‘chiriladi.
- CSS: `src/app/liquid.css` (`--hdr-flow`, `.screen-hero`, `.screen`, `.screen-last`). `--hdr-flow` Navbar.tsx dagi `mt-6/sm:mt-8`, header balandligi (62/70px) va past ekran qoidalariga mos — header o‘lchami o‘zgarsa, shu yerda ham yangilang.
- `Navbar.tsx` mobil menyu skrolli: `.screen` bo‘limlar uchun offset 0 (aks holda header+16px qo‘shilardi).
- **Scroll-snap qo‘shilmadi:** CSS scroll-snap Lenis silliq skroll bilan to‘qnashadi (Lenis o‘zi scrollTo qiladi), o‘rnatilgan lenis versiyasida `lenis/snap` yo‘q; bundan tashqari bir ekrandan uzun bo‘limlarda snap noqulay.
- Tekshiruv: tsc/build o‘tdi; 320–1920px (/ va /ru) gorizontal overflow yo‘q; skrinshotlar 1440x900, 390x844, 320x568, 844x390.
- Ochiq: header skroll paytida 8px (mobil 4px) kichrayadi, shuning uchun navigatsiyadan keyin bo‘lim tepasi -8/-4px da turadi (ko‘rinmaydi). Footer'dagi katta NEXVULT yozuvi yangi keng shrift (Unbounded) bilan 1440px da o‘ng tomondagi ↗ tugmani chetga surmoqda — shrift agenti ko‘rib chiqsin.
