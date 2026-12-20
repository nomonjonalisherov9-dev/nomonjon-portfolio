const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const DOWNLOADS_DIR = path.join(__dirname, "downloads");
const TMP_DIR = path.join(__dirname, "downloads", "_tmp");
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const FILES = [
  {
    filename: "Matematika_Bepul_Ochiq_Darslar_va_Testlar.pdf",
    badge: "BEPUL METODIK TO‘PLAM · MATEMATIKA (5–9-SINFLAR)",
    title: "Matematika — Ochiq Dars Konspektlari va Choraklik Testlar",
    subtitle: "UstozHub — Maktab o‘qituvchilari uchun tayyor bepul to‘plam · Loyiha muallifi: No'monjon Alisherov",
    sections: [
      {
        heading: "1. Namunaviy ochiq dars rejasi (7-sinf Algebra: Chiziqli funksiyalar)",
        items: [
          "Darsning maqsadi: o‘quvchilarga y = kx + b ko‘rinishidagi chiziqli funksiyaning grafigini chizish va k, b koeffitsiyentlar ma’nosini amaliy misollarda tushuntirish.",
          "Tashkiliy qism (5 daqiqa): Aqliy hujum — kundalik hayotdagi to‘g‘ri proporsional bog‘lanishlar (tezlik, narx, vaqt).",
          "Yangi mavzu bayoni (15 daqiqa): Koordinata tekisligida 2 ta nuqta orqali to‘g‘ri chiziq o‘tkazish, burchak koeffitsiyenti k > 0 va k < 0 holatlari.",
          "Guruhlarda ishlash (15 daqiqa): 'Grafigini top' musobaqasi — har bir guruhga 4 tadan funksiya formulasi va grafik kartochkalari tarqatiladi.",
          "Mustahkamlash va baholash (10 daqiqa): Tezkor 5 savolli mini-test va uyga vazifa berish.",
        ],
      },
      {
        heading: "2. Choraklik nazorat testi namunalari (Javoblar bilan)",
        items: [
          "1. 3x - 7 = 14 tenglamaning ildizini toping. A) 5  B) 7  C) 9  D) 21  [To‘g‘ri javob: B]",
          "2. Uchburchakning ikki burchagi 48° va 67° bo‘lsa, uchinchi burchagini toping. A) 55°  B) 65°  C) 75°  D) 85°  [To‘g‘ri javob: B]",
          "3. (a + 4)² ifodani ko‘phad shaklida yozing. A) a² + 16  B) a² + 4a + 16  C) a² + 8a + 16  D) a² + 8a + 8  [To‘g‘ri javob: C]",
          "4. To‘g‘ri to‘rtburchakning eni 6 sm, bo‘yi 11 sm. Uning perimetrini toping. A) 17 sm  B) 34 sm  C) 66 sm  D) 28 sm  [To‘g‘ri javob: B]",
          "5. 240 sonining 15 foizini hisoblang. A) 24  B) 30  C) 36  D) 42  [To‘g‘ri javob: C]",
        ],
      },
    ],
  },
  {
    filename: "Ingliz_tili_Bepul_Flashcards_va_Oyinlar.pdf",
    badge: "FREE TEACHING PACK · ENGLISH (GRADES 1–11)",
    title: "English Language — Flashcards, Classroom Games & Worksheets",
    subtitle: "UstozHub — Ready-to-print free starter kit for teachers · Author: No'monjon Alisherov",
    sections: [
      {
        heading: "1. Interactive Warm-Up Classroom Games",
        items: [
          "Game 1 — 'Word Chain' (5 min): Student A says a noun (e.g., Apple), Student B must say a word starting with the last letter (Elephant -> Tiger -> River).",
          "Game 2 — 'Two Truths and a Lie' (10 min): Great for practicing Present Simple & Past Simple. Students write 3 sentences; classmates guess the false one.",
          "Game 3 — 'Hot Seat' (10 min): One student sits facing the class while a vocabulary word is written on the board. The class gives clues in English without saying the word.",
        ],
      },
      {
        heading: "2. Printable Grammar Quick-Check Worksheet (With Keys)",
        items: [
          "1. She ___ to school every morning. (A) go  (B) goes  (C) going  (D) gone  [Key: B]",
          "2. We ___ a great movie yesterday. (A) watch  (B) watches  (C) watched  (D) watching  [Key: C]",
          "3. There ___ three books on the desk. (A) is  (B) am  (C) are  (D) be  [Key: C]",
          "4. My brother is ___ than me. (A) tall  (B) taller  (C) tallest  (D) more tall  [Key: B]",
          "5. Have you ever ___ to Samarkand? (A) be  (B) was  (C) been  (D) going  [Key: C]",
        ],
      },
    ],
  },
  {
    filename: "Informatika_Bepul_Shablonlar_va_Python.pdf",
    badge: "BEPUL METODIK TO‘PLAM · INFORMATIKA & UMUMIY",
    title: "Informatika — Python Amaliy Mashqlari va O‘qituvchi Shablonlari",
    subtitle: "UstozHub — Dars va portfolio uchun bepul to‘plam · Loyiha muallifi: No'monjon Alisherov",
    sections: [
      {
        heading: "1. Maktab o‘quvchilari uchun Python amaliy topshiriqlari",
        items: [
          "1-topshiriq (O‘zgaruvchilar): Foydalanuvchidan ismini va tug‘ilgan yilini so‘rab, uning yoshini hisoblab chiqaruvchi dastur tuzing.",
          "2-topshiriq (Shart operatori if/else): Kiritilgan son juft yoki toq ekanligini aniqlovchi Python dasturini yozing.",
          "3-topshiriq (Sikllar for): 1 dan 100 gacha bo‘lgan barcha 5 ga karrali sonlar yig‘indisini hisoblang.",
          "4-topshiriq (Ro‘yxatlar list): 5 ta fan bahosini ro‘yxatga kiritib, o‘rtacha ballni chiqaruvchi dastur yozing.",
        ],
      },
      {
        heading: "2. O‘qituvchi portfoliiosi va ochiq dars chek-listi",
        items: [
          "1. Yillik taqvim-mavzu reja (choraklar kesimida tasdiqlangan).",
          "2. Har bir dars uchun maqsad, kompetensiyalar va baholash mezonlari.",
          "3. O‘quvchilarning choraklik o‘zlashtirish dinamikasi jadvali (Excel).",
          "4. Ochiq dars taqdimoti (PPTX) — kamida 10–12 ta vizual va qisqa matnli slayd.",
        ],
      },
    ],
  },
];

fs.mkdirSync(TMP_DIR, { recursive: true });

for (const item of FILES) {
  const html = `<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8" />
<style>
  @page { size: A4; margin: 18mm 16mm; }
  body { font-family: "Segoe UI", Arial, sans-serif; color: #0f172a; line-height: 1.55; font-size: 11pt; }
  .hero { background: linear-gradient(135deg, #064e3b, #059669); color: #fff; padding: 24px 28px; border-radius: 14px; margin-bottom: 22px; }
  .badge { display: inline-block; font-size: 8.5pt; font-weight: 700; letter-spacing: 0.06em; background: rgba(255,255,255,0.18); padding: 4px 12px; border-radius: 999px; margin-bottom: 10px; }
  h1 { margin: 0 0 8px; font-size: 20pt; line-height: 1.2; }
  .sub { margin: 0; font-size: 10pt; color: #d1fae5; }
  .sec { margin-bottom: 20px; padding: 16px 20px; border: 1px solid #d1fae5; border-left: 4px solid #10b981; border-radius: 10px; background: #f8fafc; }
  .sec h2 { margin: 0 0 10px; font-size: 12.5pt; color: #065f46; }
  ul { margin: 0; padding-left: 18px; }
  li { margin-bottom: 7px; }
  .footer { margin-top: 26px; padding-top: 12px; border-top: 1px solid #cbd5e1; font-size: 9.5pt; color: #475569; display: flex; justify-content: space-between; }
</style>
</head>
<body>
  <div class="hero">
    <div class="badge">${item.badge}</div>
    <h1>${item.title}</h1>
    <p class="sub">${item.subtitle}</p>
  </div>
  ${item.sections
    .map(
      (s) => `<div class="sec"><h2>${s.heading}</h2><ul>${s.items
        .map((x) => `<li>${x}</li>`)
        .join("")}</ul></div>`
    )
    .join("")}
  <div class="footer">
    <span>UstozHub — Maktab o‘qituvchilari uchun metodik platforma</span>
    <strong>Muallif: No'monjon Alisherov</strong>
  </div>
</body>
</html>`;

  const htmlPath = path.join(TMP_DIR, item.filename.replace(".pdf", ".html"));
  const pdfPath = path.join(DOWNLOADS_DIR, item.filename);
  fs.writeFileSync(htmlPath, html, "utf8");
  execFileSync(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--no-pdf-header-footer",
      `--print-to-pdf=${pdfPath}`,
      "file:///" + htmlPath.replace(/\\/g, "/"),
    ],
    { stdio: "ignore", timeout: 60000 }
  );
  console.log("Generated:", item.filename);
}

fs.rmSync(TMP_DIR, { recursive: true, force: true });
