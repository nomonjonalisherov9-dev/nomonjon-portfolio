const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, "data");
const BUILD_DIR = path.join(ROOT, "build");
const OUT_DIR = path.join(ROOT, "pdfs");
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

function esc(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function cleanOpt(s) {
  return String(s || "").trim().replace(/^[A-Da-d]\s*[\)\.\-:]\s*/, "");
}

function baseStyles(accent1, accent2, darkBg) {
  return `
    @page { size: A4; margin: 15mm 14mm; }
    @page :first { margin: 0; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: "Segoe UI", Arial, sans-serif; font-size: 9.8pt; line-height: 1.45; color: #111827; background: #fff; }
    .cover {
      width: 210mm; height: 297mm; padding: 26mm 20mm;
      background: ${darkBg}; color: #fff;
      display: flex; flex-direction: column; justify-content: space-between;
      page-break-after: always; position: relative; overflow: hidden;
    }
    .cover-ring { position: absolute; width: 135mm; height: 135mm; border-radius: 50%; border: 20mm solid rgba(255,255,255,0.06); top: -35mm; right: -45mm; }
    .cover-badge {
      display: inline-block; padding: 7px 18px; border-radius: 999px;
      background: rgba(255,255,255,0.14); border: 1.5px solid ${accent2};
      color: #fff; font-size: 10pt; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 16mm;
    }
    .cover h1 { font-size: 28pt; font-weight: 800; line-height: 1.18; margin-bottom: 8mm; }
    .cover p { font-size: 13pt; line-height: 1.55; color: rgba(255,255,255,0.88); max-width: 155mm; margin-bottom: 14mm; }
    .cover-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6mm; }
    .cover-stat { padding: 6mm; border-radius: 12px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.2); }
    .cover-stat strong { display: block; font-size: 20pt; color: ${accent2}; margin-bottom: 2mm; }
    .cover-stat span { font-size: 9.2pt; color: rgba(255,255,255,0.9); }
    .cover-foot { border-top: 1px solid rgba(255,255,255,0.25); padding-top: 7mm; display: flex; justify-content: space-between; font-size: 10pt; color: rgba(255,255,255,0.85); }
    .page-title { font-size: 16pt; font-weight: 800; color: ${accent1}; border-bottom: 2.5px solid ${accent1}; padding-bottom: 6px; margin-bottom: 14px; }
    .sec-banner { background: #f3f7f5; border-left: 4.5px solid ${accent1}; border-radius: 6px; padding: 9px 14px; margin: 14px 0 10px; break-after: avoid; }
    .sec-banner h2 { font-size: 12pt; font-weight: 800; color: ${accent1}; }
    .q-card { padding: 7px 0 8px; border-bottom: 1px solid #e5e7eb; break-inside: avoid; }
    .q-text { font-weight: 700; margin-bottom: 4px; }
    .q-num { color: ${accent1}; margin-right: 3px; }
    .q-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 2px 14px; padding-left: 14px; font-size: 9.3pt; color: #1f2937; }
    .opt-k { font-weight: 700; color: ${accent1}; margin-right: 2px; }
    .ans-page { page-break-before: always; }
    .ans-grid { display: grid; grid-template-columns: repeat(10, 1fr); gap: 4px; margin-top: 8px; margin-bottom: 14px; }
    .ans-cell { border: 1px solid #d1d5db; border-radius: 4px; padding: 4px 3px; text-align: center; font-size: 8.6pt; }
    .ans-cell b { color: ${accent1}; margin-left: 2px; }
    .ticket-card { border: 1px solid #d1d5db; border-radius: 8px; padding: 11px 14px; margin-bottom: 12px; break-inside: avoid; }
    .ticket-head { font-size: 11.5pt; font-weight: 800; color: ${accent1}; border-bottom: 1px solid #e5e7eb; padding-bottom: 5px; margin-bottom: 7px; }
    .t-item { margin-bottom: 7px; }
    .t-q { font-weight: 700; color: #111827; margin-bottom: 2px; }
    .t-a { color: #374151; font-size: 9.4pt; padding-left: 10px; border-left: 2.5px solid ${accent2}; }
    table.data-tbl { width: 100%; border-collapse: collapse; margin-bottom: 14px; font-size: 9pt; }
    table.data-tbl th, table.data-tbl td { padding: 5px 8px; border: 1px solid #d1d5db; text-align: left; }
    table.data-tbl th { background: #f3f7f5; color: ${accent1}; font-weight: 800; }
    table.data-tbl tr { break-inside: avoid; }
  `;
}

function renderPdf(htmlName, pdfName, html) {
  const htmlPath = path.join(BUILD_DIR, htmlName);
  const pdfPath = path.join(OUT_DIR, pdfName);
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
    { stdio: "ignore", timeout: 120000 }
  );
  const sizeKb = (fs.statSync(pdfPath).size / 1024).toFixed(0);
  console.log(`Built ${pdfName} (${sizeKb} KB)`);
}

function buildTestBook(jsonFile, outPdf, badge, accent1, accent2, darkBg) {
  const data = JSON.parse(fs.readFileSync(path.join(DATA_DIR, jsonFile), "utf8"));
  const letters = ["A", "B", "C", "D"];
  let num = 0;
  const allAns = [];

  const bodyHtml = data.sections
    .map((sec) => {
      const qs = sec.questions
        .map((item) => {
          num++;
          const ans = String(item.answer || "A").trim().toUpperCase();
          allAns.push({ num, ans });
          const opts = (item.options || [])
            .map((o, i) => `<div><span class="opt-k">${letters[i]})</span> ${esc(cleanOpt(o))}</div>`)
            .join("");
          return `<div class="q-card"><div class="q-text"><span class="q-num">${num}.</span> ${esc(item.q)}</div><div class="q-opts">${opts}</div></div>`;
        })
        .join("");
      return `<div class="sec-banner"><h2>${esc(sec.name)}</h2></div>${qs}`;
    })
    .join("");

  const ansHtml = allAns.map((a) => `<div class="ans-cell">${a.num}.<b>${a.ans}</b></div>`).join("");

  const html = `<!DOCTYPE html><html lang="uz"><head><meta charset="UTF-8"><style>${baseStyles(accent1, accent2, darkBg)}</style></head><body>
    <div class="cover">
      <div class="cover-ring"></div>
      <div>
        <div class="cover-badge">${esc(badge)}</div>
        <h1>${esc(data.title)}</h1>
        <p>${esc(data.subtitle)}</p>
        <div class="cover-stats">
          <div class="cover-stat"><strong>${num}</strong><span>Saralangan test savollari</span></div>
          <div class="cover-stat"><strong>${data.sections.length} ta</strong><span>Asosiy imtihon bo‘limi</span></div>
          <div class="cover-stat"><strong>100%</strong><span>To‘g‘ri javoblar kaliti</span></div>
        </div>
      </div>
      <div class="cover-foot"><span>2026-yilgi yangilangan nashr</span><strong>Tayyor PDF Qo‘llanma</strong></div>
    </div>
    ${bodyHtml}
    <div class="ans-page">
      <h1 class="page-title">To‘g‘ri javoblar kaliti (1–${num})</h1>
      <div class="ans-grid">${ansHtml}</div>
    </div>
  </body></html>`;

  renderPdf(outPdf.replace(".pdf", ".html"), outPdf, html);
}

function buildTarixBook() {
  const data = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "tarix_11_attestatsiya_2026.json"), "utf8"));
  const ticketsHtml = data.tickets
    .map(
      (t) => `
      <div class="ticket-card">
        <div class="ticket-head">${t.number}-BILET</div>
        ${t.items
          .map(
            (it, i) => `
          <div class="t-item">
            <div class="t-q">${i + 1}-savol: ${esc(it.question)}</div>
            <div class="t-a">${esc(it.answer)}</div>
          </div>`
          )
          .join("")}
      </div>`
    )
    .join("");

  const chronoHtml = (data.chronology || [])
    .map((c) => `<tr><td style="width:140px;font-weight:700;color:#065f46;">${esc(c.year)}</td><td>${esc(c.event)}</td></tr>`)
    .join("");

  const html = `<!DOCTYPE html><html lang="uz"><head><meta charset="UTF-8"><style>${baseStyles("#065f46", "#34d399", "linear-gradient(150deg,#052e22,#065f46)")}</style></head><body>
    <div class="cover">
      <div class="cover-ring"></div>
      <div>
        <div class="cover-badge">11-SINF YAKUNIY ATTESTATSIYA · 2026</div>
        <h1>${esc(data.title)}</h1>
        <p>${esc(data.subtitle)}</p>
        <div class="cover-stats">
          <div class="cover-stat"><strong>${data.tickets.length} ta</strong><span>To‘liq imtihon bileti</span></div>
          <div class="cover-stat"><strong>${data.tickets.length * 3} ta</strong><span>Batafsil savol-javob</span></div>
          <div class="cover-stat"><strong>2026</strong><span>Yangi o‘quv yili dasturi</span></div>
        </div>
      </div>
      <div class="cover-foot"><span>O‘zbekiston va Jahon tarixi</span><strong>To‘liq Javoblar To‘plami</strong></div>
    </div>
    <h1 class="page-title">Imtihon biletlari va to‘liq javoblar (1–${data.tickets.length})</h1>
    ${ticketsHtml}
    <div class="ans-page">
      <h1 class="page-title">Muhim tarixiy sanalar xronologiyasi</h1>
      <table class="data-tbl">
        <thead><tr><th>Sana / Yil</th><th>Tarixiy voqea</th></tr></thead>
        <tbody>${chronoHtml}</tbody>
      </table>
    </div>
  </body></html>`;

  renderPdf("tarix_11.html", "11_sinf_Tarix_yakuniy_attestatsiya_2026.pdf", html);
}

function buildRusBook() {
  const data = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "rus_tili_top_1000.json"), "utf8"));
  let count = 0;

  const catsHtml = data.categories
    .map((cat) => {
      const rows = cat.words
        .map((w) => {
          count++;
          return `<tr><td style="width:42px;text-align:center;color:#6b7280;">${count}</td><td style="font-weight:700;color:#1e3a8a;">${esc(w.ru)}</td><td style="color:#475569;font-style:italic;">[${esc(w.pron)}]</td><td>${esc(w.uz)}</td></tr>`;
        })
        .join("");
      return `
        <div class="sec-banner"><h2>${esc(cat.name)}</h2></div>
        <table class="data-tbl">
          <thead><tr><th>№</th><th>Ruscha so‘z / ibora</th><th>O‘qilishi (talaffuz)</th><th>O‘zbekcha tarjimasi</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>`;
    })
    .join("");

  const html = `<!DOCTYPE html><html lang="uz"><head><meta charset="UTF-8"><style>${baseStyles("#1e40af", "#60a5fa", "linear-gradient(150deg,#0f172a,#1e3a8a)")}</style></head><body>
    <div class="cover">
      <div class="cover-ring"></div>
      <div>
        <div class="cover-badge">RUS TILI O‘QUV QO‘LLANMA · TOP 1000</div>
        <h1>${esc(data.title)}</h1>
        <p>${esc(data.subtitle)}</p>
        <div class="cover-stats">
          <div class="cover-stat"><strong>${count}</strong><span>Eng kerakli so‘z va ibora</span></div>
          <div class="cover-stat"><strong>${data.categories.length} ta</strong><span>Kundalik mavzular</span></div>
          <div class="cover-stat"><strong>100%</strong><span>Talaffuz va tarjima bilan</span></div>
        </div>
      </div>
      <div class="cover-foot"><span>O‘zbek tilidan rus tilini o‘rganuvchilar uchun</span><strong>Mukammal Lug‘at PDF</strong></div>
    </div>
    ${catsHtml}
  </body></html>`;

  renderPdf("rus_1000.html", "Rus_tili_TOP_1000_soz_va_iboralar.pdf", html);
}

function main() {
  fs.mkdirSync(BUILD_DIR, { recursive: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });

  buildTestBook(
    "bank_test_2026.json",
    "Bankka_ishga_kirish_7_bolim_test_2026.pdf",
    "BANKKA ISHGA KIRISH · 2026",
    "#047857",
    "#34d399",
    "linear-gradient(150deg,#062118,#065f46)"
  );
  buildTarixBook();
  buildTestBook(
    "temurbeklar_math_2026.json",
    "Temurbeklar_maktabi_Matematika_Mantiq_test_2026.pdf",
    "TEMURBEKLAR VA PREZIDENT MAKTABLARI · 2026",
    "#0f766e",
    "#2dd4bf",
    "linear-gradient(150deg,#042f2e,#115e59)"
  );
  buildRusBook();
}

main();
