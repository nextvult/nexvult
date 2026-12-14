# NEXVULT — Deploy qo'llanmasi

## 1. Vercel'ga deploy (tavsiya etiladi)

1. Loyihani GitHub/GitLab/Bitbucket'ga push qiling.
2. [vercel.com/new](https://vercel.com/new) -> **Import Git Repository** -> repozitoriyni tanlang. Framework avtomatik "Next.js" deb aniqlanadi; build sozlamalarini o'zgartirmang.
3. **Environment Variables** bo'limida quyidagilarni kiriting (Production, kerak bo'lsa Preview ham):

| O'zgaruvchi | Majburiy | Izoh |
|---|---|---|
| `TELEGRAM_BOT_TOKEN` | ha | @BotFather bergan token |
| `TELEGRAM_CHAT_ID` | ha | Arizalar keladigan chat ID |
| `NEXT_PUBLIC_SITE_URL` | ha | Masalan `https://nexvult.uz` (oxirida `/` siz) |
| `UPSTASH_REDIS_REST_URL` | ixtiyoriy | Serverless'da umumiy so'rovlar limiti uchun |
| `UPSTASH_REDIS_REST_TOKEN` | ixtiyoriy | Yuqoridagi bilan birga |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | ixtiyoriy | Google Search Console kodi |
| `NEXT_PUBLIC_YANDEX_VERIFICATION` | ixtiyoriy | Yandex Webmaster kodi |

   `NEXT_PUBLIC_*` qiymatlari build vaqtida kodga joylanadi: ularni o'zgartirsangiz, qayta deploy qiling.
   Upstash bo'lmasa ham forma ishlaydi, lekin limit har bir serverless instansiyada alohida hisoblanadi (kuchsizroq himoya). Upstash uchun: console.upstash.com -> Redis yarating -> REST API bo'limidan URL va token oling.
4. **Deploy** tugmasini bosing.

### Telegram bot va chat ID
- Bot yarating: @BotFather -> `/newbot`.
- **Shaxsiy chat:** chat egasi botga kirib `/start` yuborishi shart (aks holda bot yoza olmaydi). Keyin brauzerda `https://api.telegram.org/bot<TOKEN>/getUpdates` oching; `message.chat.id` — sizning `TELEGRAM_CHAT_ID`.
- **Guruh:** botni guruhga qo'shing, guruhda biror xabar yozing (yoki `/start@bot_nomi`), so'ng `getUpdates` ni oching. Guruh ID si `-100...` bilan boshlanadi (masalan `-1001234567890`) — to'liq, minus bilan kiriting. `getUpdates` bo'sh qaytsa, botning BotFather'dagi Group Privacy sozlamasini o'chiring yoki guruhga yana xabar yozing.
- Tokenni hech qachon repozitoriyga yozmang va chatda ulashmang.

### Domen ulash
1. Vercel -> Project -> **Settings -> Domains** -> `nexvult.uz` va `www.nexvult.uz` ni qo'shing.
2. DNS (registrator panelida): apex uchun `A` yozuvi `76.76.21.21`; `www` uchun `CNAME` -> `cname.vercel-dns.com` (aniq qiymatlarni Vercel Domains sahifasi ko'rsatadi).
3. **www -> apex yo'naltirish:** Domains sahifasida `www.nexvult.uz` yonidagi Edit -> **Redirect to** `nexvult.uz` (308) ni tanlang. `NEXT_PUBLIC_SITE_URL` apex manzil bo'lishi kerak.
4. SSL sertifikat avtomatik beriladi.

## 2. Boshqa Node hosting

```bash
npm ci
npm run build
npm start            # standart port 3000: PORT=3000 npm start
```

- Node 20+ tavsiya etiladi. `.env.production` yoki hosting muhitida yuqoridagi o'zgaruvchilarni o'rnating (build'dan OLDIN, chunki `NEXT_PUBLIC_*` build'da joylanadi).
- **PM2:** `pm2 start npm --name nexvult -- start && pm2 save && pm2 startup`
- **systemd:** `ExecStart=/usr/bin/npm start`, `WorkingDirectory=/srv/nexvult`, `Environment=NODE_ENV=production`, `Restart=always`.
- **Reverse proxy (nginx/Caddy)** quyidagi sarlavhalarni uzatishi SHART, aks holda forma limiti va Origin tekshiruvi noto'g'ri ishlaydi:
  ```nginx
  proxy_set_header Host $host;
  proxy_set_header X-Real-IP $remote_addr;
  proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  proxy_set_header X-Forwarded-Proto $scheme;
  ```
  Ilova x-real-ip, bo'lmasa x-forwarded-for ning OXIRGI qiymatidan foydalanadi. HTTPS'ni proxy'da tugating (Let's Encrypt/Caddy).
- Bir nechta instansiya ishlatsangiz, Upstash'ni ulang.

## 3. Deploydan keyingi tekshiruv ro'yxati

- [ ] Saytni oching: uz/ru/en, mobil menyu, mavsum rejimlari ishlaydi.
- [ ] Aloqa formasini yuboring: Telegram'ga ariza keldi (503 `not_configured` chiqsa, env o'zgaruvchilarini tekshiring).
- [ ] `curl -I https://nexvult.uz` — `Content-Security-Policy`, `Strict-Transport-Security` sarlavhalari bor; `www` apex'ga yo'naltiriladi.
- [ ] `/sitemap.xml` va `/robots.txt` ochiladi.
- [ ] **Google Search Console:** domen qo'shing, tasdiqlang (verification kodi env'da), sitemap yuboring.
- [ ] **Yandex Webmaster:** saytni qo'shing, tasdiqlang, sitemap yuboring.
- [ ] OG preview: [Telegram](https://t.me/webpagebot) (@WebpageBot), [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) da manzilni tekshiring va keshni yangilang.
- [ ] Brauzer konsolida CSP xatolari yo'qligini tekshiring.
