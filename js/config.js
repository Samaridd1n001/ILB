/* =====================================================================
   ILB — SOZLAMALAR FAYLI  (shu faylni o'zingiz tahrirlaysiz)
   ===================================================================== */

/* 1) VIDEODARS SILKALARI — har bir yo'nalish uchun 50 tadan joy.
      Tartib raqami darslar sahifasidagi "Dars N" ga mos keladi.
      Misol:  "https://www.youtube.com/watch?v=XXXXXXXXXXX"
      YouTube, Vimeo yoki to'g'ridan-to'g'ri .mp4 silka qo'yish mumkin.
      Bo'sh qoldirilsa — "Tez orada" holati ko'rinadi. */
window.LESSON_LINKS = {
  en: Array(50).fill(""),   // Ingliz tili  — 50 ta
  ru: Array(50).fill(""),   // Rus tili     — 50 ta
  it: Array(50).fill("")    // IT           — 50 ta
};
// Masalan, ingliz tilining 1-darsi uchun:  LESSON_LINKS.en[0] = "https://youtu.be/XXXX";

/* 2) KUTUBXONA — kitoblar mashhur asarlar bilan to'ldirilgan (js/data.js).
      Har bir kitobning o'z faylini/silkasini qo'ymoqchi bo'lsangiz, shu yerga yozing:
      BOOK_LINKS.en[0] = "https://.../kitob.pdf";  (bo'sh bo'lsa, qonuniy bepul manba/kutubxona qidiruvi ochiladi) */
window.BOOK_LINKS = {
  en: Array(50).fill(""),
  ru: Array(50).fill(""),
  it: Array(50).fill("")
};

/* 3) TARIF NARXLARI (so'm). Slaydda aniq narx yo'q — o'zingiz belgilang. */
window.PRICES = { monthly: 100000, yearly: 800000 };

/* 4) BEPUL TARIF CHEKLOVI */
window.FREE_LIMITS = { lessons: 10, books: 10, days: 7 };

/* 5) LOYIHA YARATUVCHILARI — ism, rol va rasm (emoji yoki rasm yo'li) */
window.TEAM = [
  { name: "Ism Familiya", role: "Asoschi va CEO",              emoji: "👩‍💼", bio: "Loyiha g'oyasi muallifi, strategiya va hamkorlik." },
  { name: "Ism Familiya", role: "CTO — Python / AI",           emoji: "🧑‍💻", bio: "Backend (Flask/Django) va sun'iy intellekt modellari." },
  { name: "Ism Familiya", role: "UI/UX va inklyuziv dizayn",    emoji: "🎨", bio: "WCAG, ekran o'quvchi va klaviatura navigatsiyasi dizayni." },
  { name: "Ism Familiya", role: "Inklyuziv ta'lim bo'yicha ekspert", emoji: "🤝", bio: "Nogironligi bor foydalanuvchilar bilan test va metodika." }
];

/* 6) ALOQA MA'LUMOTLARI */
window.CONTACT = {
  email: "info@ilb.uz",
  phone: "+998 90 000 00 00",
  telegram: "@ilb_uz",
  address: "Toshkent, O'zbekiston"
};
