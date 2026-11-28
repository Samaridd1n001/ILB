# Inclusive Learning Book (ILB) — To'siqsiz ta'lim sayti

Nogironligi bor va imkoniyati cheklangan insonlar uchun ingliz tili, rus tili va IT bo'yicha onlayn ta'lim platformasi (frontend prototipi).

## Ishga tushirish
Server shart emas: `index.html` faylini brauzerda (Chrome tavsiya) oching.
Yoki:  `python3 -m http.server 8000`  → http://localhost:8000

## Fayllar
- `index.html` — asosiy sahifa
- `css/style.css` — dizayn (3 ta tarif temasi, yuqori kontrast va h.k.)
- `js/app.js` — butun mantiq (kirish testi, sahifalar, to'lov, tarif temalari)
- `js/data.js` — darslar mavzulari, kitoblar, filmlar, test savollari
- `manifest.json`, `sw.js`, `icon.svg` — PWA (http(s) orqali joylanganda o'rnatiladigan ilova va oflayn kesh)
- `js/config.js` — **SIZ TAHRIRLAYDIGAN FAYL**: video silkalari, kitob silkalari, narxlar, jamoa, aloqa

## Video silka qo'yish (50 + 50 + 50)
`js/config.js` ichida `LESSON_LINKS.en[0] = "https://youtu.be/XXXXXXXXXXX";` ko'rinishida qo'ying
(0 = 1-dars, 49 = 50-dars). YouTube, Vimeo va .mp4 silkalar qo'llab-quvvatlanadi.
Kitoblar uchun `BOOK_LINKS` xuddi shunday. Bo'sh joylarda "Tez orada" ko'rinadi.

## Sayt oqimi
1. Birinchi kirish: sessiya bor bo'lsa — to'g'ri saytga; yo'q bo'lsa: "Kirish" yoki "Yangiman".
2. Yangi foydalanuvchi: yo'nalish tanlaydi (Ingliz/Rus/IT) → 6 savolli daraja testi → hisob yaratish (qulaylik turi ixtiyoriy).
3. Sahifalar: Menyu · Darslar · Kutubxona · Filmlar · Bugungi darslar (+ Tariflar).

## Tariflar va dizayn
| Tarif | Dizayn | Ochiq kontent |
|---|---|---|
| Bepul | Jonli rangli fon, braille nuqtalar, suzuvchi belgilar | 10 dars, 10 kitob, 7 kunlik reja, 10 so'zli kartalar |
| Oylik (100 000 so'm) | "Aurora": gradient, zarrachalar, kursor nuri, 3D kartalar | Hammasi, XP ×1.5, sertifikat |
| Yillik (800 000 so'm) | "Shoh": yulduzlar, uchar yulduzlar, oltin kursor izi, 👑 | Hammasi, XP ×2, oltin sertifikat |

Obuna muddati tugasa dizayn avtomatik bepul holatga qaytadi.
Profil (yuqori o'ng) → "Demo asboblari" orqali obunani 8 soniyada tugatib ko'rish mumkin.

## To'lov (SKELET — demo)
Uzcard, Humo, Payme, Click oynasi bor. Haqiqiy pul yechilmaydi.
Demo: karta `8600…` (Uzcard) yoki `9860…` (Humo), 16 xona; SMS kod `123456`.
**Haqiqiy ulash uchun:** Payme Business (Merchant API), Click (SHOP-API) yoki Uzcard/Humo uchun
ekvayring provayder bilan shartnoma tuzib, backend (Flask/Django) orqali ulang. Karta ma'lumotlarini
hech qachon o'z serveringizda saqlamang.

## Muhim eslatmalar (demo cheklovlar)
- Foydalanuvchilar, progress, obuna — brauzer `localStorage`ida saqlanadi (backend yo'q). Parol faqat demo uchun oddiy hash.
- Uy vazifasi "AI tekshiruvi" — demo hisoblash; haqiqiy AI/o'qituvchi backend keyin ulanadi.
- Imo-ishora avatari, AI yordamchi, oflayn rejim — slaydda bor, saytda "Tez orada" deb belgilangan.
- Qulaylik: yuqori kontrast, katta matn, dislekslarga qulay shrift, animatsiyani o'chirish, ovozli o'qish, ovozli buyruqlar (Chrome), klaviatura navigatsiyasi.
- Narxlar (59 000 / 499 000 so'm) — taxminiy, `js/config.js`da o'zgartiring.
- Jamoa a'zolari "Ism Familiya" deb qoldirilgan — `js/config.js` → `TEAM`.
- Kitoblar/filmlar ro'yxati — namunaviy; kitoblar uchun haqiqiy fayl silkalarini qo'ying (mualliflik huquqiga e'tibor bering).

## v2 yangiliklari
- 12 savollik daraja testi (oson → qiyin), ketma-ket 3 xatoda to'xtaydi; natija bo'yicha 5 daraja va tavsiya etilgan boshlang'ich dars.
- Kutubxona: har yo'nalishga 50 ta haqiqiy mashhur kitob (muallif bilan). Ochiq domen kitoblar Gutenberg/Vikimanbaga, ba'zilari bepul rasmiy sahifaga, qolganlari Open Library qidiruviga yo'naltiriladi. Mualliflik huquqi himoyasidagi kitoblarning to'liq matni saytga joylanmaydi; o'z faylingiz bo'lsa `BOOK_LINKS` ga yozing.
- Yangi: Mashq markazi (lug'at kartalari, xotira o'yini, Pomodoro), XP/daraja/yutuqlar/streak, qidiruv (Ctrl+K), ILB yordamchi (demo), sertifikat, saralash va dars yozuvlari, tarif dizaynini 12 soniya ko'rib chiqish, PWA.
