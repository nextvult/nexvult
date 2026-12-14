# Matn auditi (copy review)

**Xulosa (UZ).** Jami ~42 ta masala: Halollik 14 (kritik), O‘zbek tili 15, Ingliz tili 5, Uzunlik 5, Nomuvofiqlik (UZ/EN) 3.
Apostroflar: o‘/g‘ hamma joyda to‘g‘ri (U+2018), tutuq ’ (U+2019) to‘g‘ri. Faqat kod izohlarida (content.ts:755-756, team.ts:5,9) oddiy `'` bor (foydalanuvchiga ko‘rinmaydi, past muhimlik).
Eng muhimi: portfolio to‘liq to‘qima (4 ta "mijoz", foiz/MAU/$ natijalar), TRUSTED_BRANDS, "Verified Outcome/Olingan Natija", "Real Impact/Haqiqiy Natija".

## 1. Halollik (jamoa yangi) — KRITIK

| file:line | lang | current | suggested | reason |
|---|---|---|---|---|
| content.ts:141-147 | both | TRUSTED_BRANDS: FinCore, VeloPay, MedFlow, LogiTrack, Onyx Audio | Olib tashlash; o‘rniga texnologiya stack logotiplari yoki hech narsa | Soxta mijoz logotiplari |
| content.ts:170 / 471 | en/uz | Trusted by forward-thinking teams / Yetakchi jamoalar ishonchi | "Our stack" / "Ishlatadigan texnologiyalarimiz" | Ishonch da’vosi asossiz |
| content.ts:241-245 / 542-546 | en/uz | Our Work… recent… measurable business bottlenecks / Bizneslarning real muammolarini hal qilgan… | "Concept projects" / "Konsept loyihalar: biz qanday ishlashimizni ko‘rsatuvchi namunalar" | "Recent/hal qilgan" real ish deb da’vo qiladi |
| content.ts:243 / 544 | en/uz | Real Impact. / Haqiqiy Natija. | Sample Work. / Namunaviy ishlar. | Soxta natija |
| content.ts:255 / 556 | en/uz | Verified Outcome / Olingan Natija | Target outcome / Maqsad qilingan natija (yoki butunlay olib tashlash) | "Verified" yolg‘on |
| content.ts:263,284,305,326 (uz 564,585,606,627) | both | client: FinCore Group, MedFlow Studio, Onyx Acoustics, LogiTrack Logistics | Mijoz maydonini olib tashlash / "Konsept loyiha" | Mavjud bo‘lmagan mijozlar |
| content.ts:264,285,306,327 (uz 565,586,607,628) | both | +140% Deal Velocity; 4.9 App Store Rating · 85K MAU; +62% Checkout Conversion; 38% Faster Fulfillment | Olib tashlash (impactMetric) | Uydirma foiz/MAU/reyting |
| content.ts:274-277,295-297,316-318,337-339 (uz 575-577,596-598,617-619,638-640) | both | +140%, <1.2s, 320+, 85,000, 64%, 4.9/5, +62%, 0.8s, $3.8M, +84%, 42,000 | Olib tashlash yoki "demo" deb belgilash | Uydirma natijalar, $ summa |
| content.ts:269,290,312,332 | en | "48-hour reporting delays", "<18% 30-day retention", "4.5s", "14 regional hubs" | Umumiy ta’rif, raqamsiz | Uydirma raqamlar |
| content.ts:290 vs 297 | en | <18% 30-day vs "60-Day Retention 64%" | — | Ichki ziddiyat |
| content.ts:591 (uz) | uz | "30 kunlik faol foydalanuvchilar ulushi 18% dan past" | — | Raqam; EN bilan mos emas (60 kunlik 64% ↔ "Saqlab Qolish") |
| content.ts:349 / 650 | en/uz | "long-term engineering support… outlast" / "uzoq muddat barqaror" | "We build maintainable systems" | Uzoq muddat tajribasi nazarda tutiladi |
| content.ts:371-376 | en | "Dedicated post-launch monitoring… scaling" , "zero bottlenecks" | "Post-launch support and updates" | Mubolag‘a |
| content.ts:404 / 705 | both | "ongoing SLA support" / "doimiy texnik qo‘llab-quvvatlash" | "support after launch (terms in contract)" | SLA va’dasi |
| faq.ts:98/136 | both | "bepul baho beramiz" | OK (va’da, natija emas) | Faqat tasdiqlang |
| content.ts:413 / 714 | both | "within 24 hours" vs contact "1 business day" (contact.ts:199) / modal 1 ish kuni | Birini tanlang: "1 ish kuni" | Va’dalar mos emas |
| content.ts:427 / 728 | both | "our lead architect" / "yetakchi arxitektorimiz" | "our team" / "jamoamiz" | Lavozim mavjudligi noaniq |

## 2. O‘zbek tili

| file:line | lang | current | suggested | reason |
|---|---|---|---|---|
| content.ts:464 | uz | Raqamli Muhandislik Studiyasi | Raqamli muhandislik studiyasi | Title case aralash; qolgan sarlavhalar sentence case |
| content.ts:465-466 | uz | Kelajakni Bugun / Birga Quring. | Kelajakni bugun birga quramiz. | Sarlavha mantig‘i buzuq (EN: "Innovating Tomorrow. Building Today.") |
| content.ts:469,470 | uz | Loyihani Boshlash; Interaktiv Ko‘rik | Loyihani boshlash; Interaktiv ko‘rinish | Title case; faq.ts:94 sentence case — nomuvofiq |
| content.ts:543-544 | uz | Tanlangan Loyihalar. Haqiqiy Natija. | Tanlangan loyihalar. | Title case |
| content.ts:547 | uz | Loyihani Boshlash | Loyihani boshlash | Title case |
| content.ts:551 | uz | Mobil Ilovalar | Mobil ilovalar | Title case |
| content.ts:555 | uz | Muhandislik Yechimi | Yechim | Kalka ("Engineered Solution") |
| content.ts:557 | uz | Shunga O‘xshash Loyiha Buyurtma Qilish | Shunga o‘xshash loyiha buyurtma qilish | Title case, uzun tugma |
| content.ts:575 | uz | Sotuv Tezligi / Faol Xodimlar / Hisobot Tezligi | Sotuv tezligi / Faol xodimlar / Hisobot vaqti | Title case; "Latency" ≠ tezlik |
| content.ts:586 | uz | 4.9 App Store Bahosi · 85K Foydalanuvchi | (olib tashlansin) | Title case + uydirma |
| content.ts:590 | uz | muhim mijozlar yo‘qotilar edi | …yo‘qotilardi | Grammatika (-ar edi → -ardi) |
| content.ts:612,633 | uz | …chiqib ketar edi / ko‘ra olmas edi | chiqib ketardi / ko‘ra olmasdi | Imlo |
| content.ts:646-651 | uz | Nega Aynan Biz; Ishonchli IT Hamkoringiz; Bepul Konsultatsiya | Nega biz; Ishonchli IT hamkor; Bepul konsultatsiya | Title case; "Hamkoringiz" ≠ hamkoringiz |
| content.ts:650 | uz | "kreativ dizayn… biznes mantiqini birlashtirib" | "Dizayn, toza arxitektura va biznes mantiqini birlashtirib…" | EN bilan ma’no farqi, kalka |
| content.ts:655-675 | uz | Individual Yondashuv; Zamonaviy Texnologiyalar; Sifatga Yo‘naltirilgan Kod; Uzoq Muddatli Qo‘llab-quvvatlash | Individual yondashuv; Zamonaviy texnologiyalar; Sifatga e’tibor; Qo‘llab-quvvatlash | Title case; "Yo‘naltirilgan Kod" kalka |
| content.ts:662 | uz | Tezkor React… bulutli serverlar | "React, TypeScript, bulutli infratuzilma va ishonchli ma’lumotlar bazasi" | "Tezkor React" g‘alati |
| content.ts:681 | uz | G‘oyadan Tayyor Mahsulotgacha 4 Qadam | G‘oyadan tayyor mahsulotgacha 4 qadam | Title case; EN sarlavhasi boshqa ma’no ("Transparent…") |
| content.ts:682 | uz | dastur kodi ustidan to‘liq egalik huquqi | manba kodiga to‘liq egalik | Kalka; FAQ da "manba kodi" ishlatilgan |
| content.ts:686-706 | uz | Tahlil va Reja; Dasturlash Bosqichi; Ishga Tushirish | Tahlil va reja; Dasturlash; Ishga tushirish | Title case |
| content.ts:688,694,700 | uz | 1-hafta; 2–3-hafta | 1-hafta; 2–3-haftalar | Diapazon shakli |
| content.ts:711-713 | uz | G‘oyangiz bormi? / Keling, Birga Yaratamiz. | Keling, birga yaratamiz. | Title case |
| content.ts:714 | uz | "aniq yechim va muddat rejasini" | "texnik reja va muddatni" | Mavjud EN: "technical roadmap" |
| content.ts:727-740 | uz | NEXVULT bilan Loyihani Boshlang; Loyiha Turi; Taxminiy Hajm; So‘rov Yuborish; So‘rovingiz Qabul Qilindi; Saytga Qaytish | …sentence case | Title case; "Loyihani boshlang" (siz) vs "Loyihani boshlash" (infinitiv) — tugmalarda bir xil shakl tanlang |
| content.ts:735 | uz | Veb / Mobil Ilova; Maslahat Kerak | Veb / mobil ilova; Maslahat kerak | Title case |
| content.ts:741 | uz | muhandislik jamoamiz ma’lumotlarni ko‘rib chiqib | jamoamiz so‘rovingizni ko‘rib chiqib | "ma’lumotlarni" noaniq |
| content.ts:748 | uz | NEXVULT Interaktiv Loyiha Ko‘rigi | NEXVULT interaktiv ko‘rinishi | Title case; hero bilan "Ko‘rik" mos |
| content.ts:749 | uz | CRM, Mobil ilova va E-commerce tizimlarimiz arxitekturasini jonli… | "CRM, mobil ilova va onlayn do‘kon namunalarini ko‘ring." | Uzun, kalka; E-commerce vs Onlayn do‘kon |
| content.ts:516 | uz | Dark va Light dizayn tizimi | Qorong‘i va yorug‘ mavzu dizayn tizimi | footer da Qorong‘i/Yorug‘ ishlatilgan |
| content.ts:526 | uz | Avtomatik lid va KPI | Avtomatik lidlarni taqsimlash va KPI | EN bilan mos |
| team.ts:34 | uz | mas’uliyatli… o‘zimiz olib boramiz | OK | Tekshirildi |
| faq.ts:93 | uz | Savolingiz qoldimi? | Savolingiz bormi? / Yana savolingiz bormi? | "qoldimi" noto‘g‘ri |
| faq.ts:122 | uz | So‘rov qoldiring, biz siz bilan bog‘lanib… | So‘rov qoldiring — siz bilan bog‘lanib, qisqa qo‘ng‘iroq qilamiz. | Silliq |
| faq.ts:113 | uz | Shartnoma tuzasizlarmi | Shartnoma tuzasizmi | Hurmat -lar ortiqcha ("qo‘llab-quvvatlaysizlarmi", "olasizlarmi" ham) — "siz" registr bilan mos qiling |
| faq.ts:94 vs content CTA | uz | ctaButton "Loyihani boshlash" | — | Sentence case — bu fayl to‘g‘ri, qolganini shunga keltiring |
| contact.ts:193 | uz | Email | Email / Elektron pochta | Qo‘shni "Telefon" o‘zbekcha — ixtiyoriy |
| contact.ts:196 | uz | Du–Sha | Du–Sha (EN: Mon–Sat) | OK, mos |
| contact.ts:203 | uz | biz o‘zimiz bog‘lanamiz | biz sizga o‘zimiz yozamiz / javob beramiz | Biroz og‘zaki |
| components/CtaAndFooter.tsx:160,279 | uz/en | 'Ariza qoldirish' ↔ 'Start a project' / 'Send an inquiry' | bir xil: "Leave a request" | EN nomuvofiq |
| app/not-found.tsx:79-82 | uz | Sahifa topilmadi (faqat UZ) | Ikki tilli qilish | EN foydalanuvchi uchun yo‘q |
| app/layout.tsx:20,22 | uz | NEXVULT — Veb-saytlar, Mobil Ilovalar va Maxsus CRM Tizimlari | NEXVULT — veb-saytlar, mobil ilovalar va maxsus CRM tizimlari | Title case; "muhandislik studiyasi" ham kalka — "IT studiya" |

## 3. Ingliz tili

| file:line | lang | current | suggested | reason |
|---|---|---|---|---|
| content.ts:160 | en | Let's Talk | Let’s talk | Sentence case; faq/contact da ’ ishlatilgan (content.ts:160,411 da ' — nomuvofiq) |
| content.ts:163-170 | en | Digital Engineering Studio; Start a Project; Interactive Showcase | Digital engineering studio; Start a project; Interactive showcase | faq.ts:132 "Start a project" sentence case — nomuvofiq |
| content.ts:173-176,242-256 | en | Title Case sarlavhalar/tugmalar (Choose This Service, Build Similar Project, All Work, Back to Site, Send Project Request) | Sentence case | Bir xil uslub |
| content.ts:167 | en | engineer high-performance… built to scale your business operations | build fast websites, mobile apps and custom CRMs that help your business grow | "Engineer", "built to scale" — mubolag‘a |
| content.ts:245 | en | engineered to solve measurable business bottlenecks | (qayta yozing) | Jargon + soxta |
| content.ts:254 / 556 | en/uz | Engineered Solution ↔ Muhandislik Yechimi | Solution | Jargon |
| content.ts:292,313,334 | en | "60fps native-feel", "Architected an edge-cached storefront", "command center" | Oddiy til | Jargon |
| content.ts:386 | en | "before a line of code" | "before we write any code" | Tabiiyroq |
| content.ts:430 | en | Email or Telegram / Phone | Phone, Telegram or email | UZ tartibi bilan mos |
| content.ts:204,205 | en | "Telegram and telephony links" | "Telegram and IP telephony integration" | UZ bilan mos |
| faq.ts:131 | en | We will walk you through it | We’ll walk you through it on a short call. | Qisqartma |
| faq.ts:140 | en | "Typically a landing page takes…" | OK | Tekshirildi |
| faq.ts / content.ts | both | Muddatlar farq qiladi: services: web 3–6 hafta, mobil 6–10, CRM 5–12; FAQ: landing 1–2, web-ilova 4–8, CRM 6–12 | Birlashtiring | Ziddiyat |
| team.ts:49 | en | Founder & PM | Founder & Project Manager | UZ "Asoschi va loyiha menejeri" bilan mos |
| team.ts:50-71 | en | skills ingliz tilida (Strategy, Product) | OK, texnik atamalar | — |
| team.ts:48 etc. | both | name 'Ism Familiya' (placeholder) | Haqiqiy ismlar | Chiqarishdan oldin to‘ldirilsin |

## 4. Uzunlik (>~25 so‘z)

| file:line | lang | current | suggested | reason |
|---|---|---|---|---|
| content.ts:349 | en | We combine product strategy… outlast short-term trends. (≈24) | "Clean architecture, honest estimates and support after launch." | Chegarada, soddalashtirish |
| content.ts:650 | uz | Biz kreativ dizayn… tizimlar quramiz. (≈22) | Qisqartiring (yuqorida) | Uzun jumla |
| content.ts:568,570,271,269 | both | challenge/solution (20–26 so‘z) | ≤15 so‘z | Modal uchun uzun |
| content.ts:749 | uz | demoSubtitle (≈15) | Qisqartiring | — |
| team.ts:34 | uz | subtitle (≈20) | "Kichik, mas’uliyatli jamoa: g‘oyadan ishga tushirishgacha o‘zimiz olib boramiz." | Biroz qisqartiring |
| faq.ts:102,110,122 | uz | javoblar 20–25 so‘z | 1–2 jumla | Chegarada |
