# Mavsumiy dekor tizimi (seasons)

## Mavsum qanday almashadi
`config.ts` ichidagi `getSeason(date)` mahalliy vaqt bo'yicha oyga qarab tanlaydi:
Dek–Fev = winter, Mar–May = spring, Iyun–Avg = summer, Sen–Noy = autumn.
`useSeason()` SSR uchun xavfsiz: mount bo'lguncha `null` qaytaradi (hydration xatosi yo'q).

## Oldindan ko'rish
URL oxiriga `?season=spring|summer|autumn|winter` qo'shing (masalan `/?season=autumn`). Interfeysda tugma yo'q.

## Slotlar (`index.tsx`)
Har bir mavsum 4 qismni eksport qiladi: `Background`, `HeaderEdge`, `LogoAccent`, `FooterAccent`.
Slot komponentlar faqat faol mavsum kodini (React.lazy) yuklaydi:
- `<SeasonBackground/>` — App.tsx (butun sahifa fon zarrachalari; reduced-motion da hech narsa chizmaydi)
- `<SeasonHeaderEdge scrolled/>` — Navbar.tsx (header tepasi)
- `<SeasonLogoAccent size/>` — Navbar.tsx (logo yonida)
- `<SeasonFooterAccent/>` — CtaAndFooter.tsx (footer kartasi)
Header tepasida joy kerak bo'lgan mavsumlar (winter, spring, autumn) uchun header pastga suriladi: `seasonNeedsHeaderRoom()`.
Faqat qishga xos: FAQ dagi `FrostCorner` va hero arkasidagi qor (lazy slot: SeasonHeroSnow, SeasonFrostCorner).

## Fayllar
`winter/` (adapter, eski `../winter/` komponentlarini ishlatadi; uslublar `app/winter.css`), `spring/`, `summer/`, `autumn/`.
Yangi mavsum qo'shish: papka + `index.ts` (4 ta eksport) + `index.tsx` dagi `loaders` ga qator.
