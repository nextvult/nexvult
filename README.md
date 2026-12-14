# NEXVULT

NEXVULT — jamoa uchun portfolio sayt: xizmatlar, loyihalar, ko'rsatkichlar va aloqa formasi.

## Stack

- Next.js 16 (App Router, `src/app/`)
- React 19, TypeScript 5.9
- Tailwind CSS v4 (`@tailwindcss/postcss`)
- motion (animatsiyalar), lucide-react (ikonkalar)

## Talablar

- Node.js 20 yoki undan yuqori
- npm

## Ishga tushirish

```bash
# 1. Paketlarni o'rnatish
npm install

# 2. Muhit o'zgaruvchilarini sozlash (quyiga qarang)
cp .env.example .env.local

# 3. Dev server (http://localhost:3000)
npm run dev

# Production build
npm run build

# Production serverni ishga tushirish (avval build kerak)
npm start

# Lint (TypeScript tekshiruvi)
npm run lint
```

## Muhit o'zgaruvchilari

`.env.example` faylidagi o'zgaruvchilar:

- `TELEGRAM_BOT_TOKEN` — Telegram bot tokeni; aloqa formasi arizalarini Telegram'ga yuborish uchun (ixtiyoriy).
- `TELEGRAM_CHAT_ID` — arizalar yuboriladigan Telegram chat ID si (ixtiyoriy).
- `NEXT_PUBLIC_SITE_URL` — saytning asosiy manzili; SEO, OG rasmlar va sitemap uchun.

Telegram o'zgaruvchilari bo'sh bo'lsa, forma ishlaydi, lekin arizalar faqat server logiga yoziladi.

## Papkalar tuzilmasi

```
src/
  app/                  Next.js sahifalari, layout, API (src/app/api/inquiry), SEO fayllari
  components/           Sahifa bo'limlari va umumiy komponentlar (Navbar, Modals, ...)
  data/content.ts       Barcha matnlar (uz/en) va SITE_CONTACT (aloqa va ijtimoiy havolalar)
public/
  images/               Sayt rasmlari (next/image orqali yuklanadi)
```

Sayt matnlarini o'zgartirish uchun `src/data/content.ts` faylini tahrirlang.

## Deploy

Deploy: Vercel yoki istalgan Node hosting. Production uchun `NEXT_PUBLIC_SITE_URL` va Telegram o'zgaruvchilarini hosting panelida o'rnating.
