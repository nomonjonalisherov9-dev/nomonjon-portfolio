const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = __dirname;
const PARTS_DIR = path.join(ROOT, "parts");
const BUILD_DIR = path.join(ROOT, "build");
const HTML_OUT = path.join(BUILD_DIR, "argos_1000.html");
const PDF_OUT = path.join(ROOT, "Argos_1000_talik_test_javoblari_bilan_2024.pdf");

const CHROME_PATHS = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
];

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cleanOption(opt) {
  return String(opt || "")
    .trim()
    .replace(/^[A-Da-d]\s*[\)\.\-:]\s*/, "");
}

function loadAllModules() {
  const modules = [];
  for (let i = 1; i <= 10; i++) {
    const num = String(i).padStart(2, "0");
    const filePath = path.join(PARTS_DIR, `part${num}.json`);
    if (!fs.existsSync(filePath)) {
      throw new Error(`Missing part file: ${filePath}`);
    }
    const raw = fs.readFileSync(filePath, "utf8");
    const data = JSON.parse(raw);
    if (!data.moduleTitle || !Array.isArray(data.questions)) {
      throw new Error(`Invalid schema in ${filePath}`);
    }
    modules.push({
      index: i,
      file: `part${num}.json`,
      title: data.moduleTitle,
      questions: data.questions,
    });
  }
  return modules;
}

function validateModules(modules) {
  let total = 0;
  const seen = new Set();
  const dupes = [];
  const invalid = [];

  for (const mod of modules) {
    console.log(`Module ${mod.index} (${mod.file}): ${mod.questions.length} questions`);
    mod.questions.forEach((item, idx) => {
      total++;
      const q = String(item.q || "").trim();
      const opts = Array.isArray(item.options) ? item.options : [];
      const ans = String(item.answer || "").trim().toUpperCase();

      if (!q || opts.length !== 4 || !["A", "B", "C", "D"].includes(ans)) {
        invalid.push(`${mod.file} #${idx + 1}`);
      }

      const norm = q.toLowerCase().replace(/\s+/g, " ");
      if (seen.has(norm)) {
        dupes.push(`${mod.file} #${idx + 1}: ${q.slice(0, 60)}`);
      } else {
        seen.add(norm);
      }
    });
  }

  console.log(`\nTotal questions: ${total}`);
  console.log(`Unique questions: ${seen.size}`);
  console.log(`Invalid entries: ${invalid.length}`);
  console.log(`Duplicate questions: ${dupes.length}`);

  if (invalid.length > 0) {
    console.error("Invalid items:", invalid.slice(0, 10));
    process.exit(1);
  }
  if (total !== 1000) {
    console.error(`Expected 1000 questions, got ${total}`);
    process.exit(1);
  }
}

function buildHtml(modules) {
  const letters = ["A", "B", "C", "D"];
  let globalNum = 0;

  const tocRows = modules
    .map((mod, i) => {
      const start = i * 100 + 1;
      const end = (i + 1) * 100;
      return `
        <tr>
          <td class="toc-num">${String(i + 1).padStart(2, "0")}</td>
          <td class="toc-title">${escapeHtml(mod.title)}</td>
          <td class="toc-range">${start} – ${end}</td>
        </tr>
      `;
    })
    .join("");

  const answerSections = [];

  const sectionsHtml = modules
    .map((mod) => {
      const startNum = globalNum + 1;
      const modAnswers = [];

      const qHtml = mod.questions
        .map((item) => {
          globalNum++;
          const ans = String(item.answer).trim().toUpperCase();
          modAnswers.push({ num: globalNum, ans });
          const optsHtml = item.options
            .map(
              (opt, idx) =>
                `<div class="opt"><span class="opt-key">${letters[idx]})</span> ${escapeHtml(cleanOption(opt))}</div>`
            )
            .join("");

          return `
            <div class="q-card">
              <div class="q-text"><span class="q-num">${globalNum}.</span> ${escapeHtml(item.q)}</div>
              <div class="q-opts">${optsHtml}</div>
            </div>
          `;
        })
        .join("");

      answerSections.push({
        title: mod.title,
        startNum,
        endNum: globalNum,
        answers: modAnswers,
      });

      return `
        <section class="module-section">
          <div class="module-banner">
            <span class="module-range">${startNum}–${globalNum} savollar</span>
            <h2>${escapeHtml(mod.title)}</h2>
          </div>
          <div class="questions-flow">
            ${qHtml}
          </div>
        </section>
      `;
    })
    .join("");

  const answerKeyHtml = answerSections
    .map((sec) => {
      const cells = sec.answers
        .map(
          (a) =>
            `<div class="ans-cell"><span class="ans-n">${a.num}.</span><span class="ans-v">${a.ans}</span></div>`
        )
        .join("");
      return `
        <div class="ans-module">
          <h3>${escapeHtml(sec.title)} (${sec.startNum}–${sec.endNum})</h3>
          <div class="ans-grid">${cells}</div>
        </div>
      `;
    })
    .join("");

  return `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8" />
  <title>Argos 1000 talik test, javoblari bilan. Davlat xizmatchisi 2024</title>
  <style>
    @page {
      size: A4;
      margin: 16mm 14mm 16mm 14mm;
    }

    @page :first {
      margin: 0;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: "Segoe UI", Arial, sans-serif;
      font-size: 9.8pt;
      line-height: 1.42;
      color: #111827;
      background: #ffffff;
    }

    /* Cover Page */
    .cover-page {
      width: 210mm;
      height: 297mm;
      padding: 24mm 20mm;
      background: linear-gradient(155deg, #062118 0%, #0b3b2c 52%, #064e3b 100%);
      color: #ffffff;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      page-break-after: always;
      position: relative;
      overflow: hidden;
    }

    .cover-accent-ring {
      position: absolute;
      width: 140mm;
      height: 140mm;
      border-radius: 50%;
      border: 22mm solid rgba(52, 211, 153, 0.08);
      top: -35mm;
      right: -45mm;
    }

    .cover-top {
      position: relative;
      z-index: 2;
    }

    .cover-badge {
      display: inline-block;
      padding: 7px 18px;
      border-radius: 999px;
      background: rgba(16, 185, 129, 0.22);
      border: 1.5px solid #34d399;
      color: #a7f3d0;
      font-size: 10.5pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      margin-bottom: 18mm;
    }

    .cover-title {
      font-size: 32pt;
      font-weight: 800;
      line-height: 1.15;
      letter-spacing: -0.02em;
      margin-bottom: 8mm;
    }

    .cover-title span {
      color: #34d399;
    }

    .cover-subtitle {
      font-size: 13.5pt;
      line-height: 1.55;
      color: #d1fae5;
      max-width: 155mm;
      margin-bottom: 14mm;
    }

    .cover-stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 6mm;
      margin-top: 8mm;
    }

    .cover-stat-box {
      padding: 6mm;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.07);
      border: 1px solid rgba(52, 211, 153, 0.28);
    }

    .cover-stat-box strong {
      display: block;
      font-size: 22pt;
      color: #34d399;
      margin-bottom: 2mm;
    }

    .cover-stat-box span {
      font-size: 9.5pt;
      color: #e2f5ec;
    }

    .cover-bottom {
      position: relative;
      z-index: 2;
      border-top: 1px solid rgba(52, 211, 153, 0.3);
      padding-top: 7mm;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 10.5pt;
      color: #a7f3d0;
    }

    /* TOC Page */
    .toc-page {
      page-break-after: always;
    }

    .page-heading {
      font-size: 17pt;
      font-weight: 800;
      color: #064e3b;
      border-bottom: 2.5px solid #10b981;
      padding-bottom: 6px;
      margin-bottom: 14px;
    }

    .toc-intro {
      font-size: 10pt;
      color: #374151;
      margin-bottom: 14px;
    }

    .toc-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 16px;
    }

    .toc-table th,
    .toc-table td {
      padding: 9px 10px;
      border-bottom: 1px solid #d1d5db;
      text-align: left;
      font-size: 9.8pt;
    }

    .toc-table th {
      background: #ecfdf5;
      color: #065f46;
      font-weight: 700;
    }

    .toc-num {
      width: 38px;
      font-weight: 800;
      color: #059669;
    }

    .toc-range {
      width: 90px;
      text-align: right !important;
      font-weight: 700;
      color: #065f46;
      white-space: nowrap;
    }

    /* Module Sections */
    .module-section {
      page-break-before: always;
    }

    .module-banner {
      background: linear-gradient(135deg, #ecfdf5, #f0fdfa);
      border-left: 4.5px solid #059669;
      border-radius: 6px;
      padding: 10px 14px;
      margin-bottom: 12px;
    }

    .module-range {
      display: inline-block;
      font-size: 8.2pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #059669;
      margin-bottom: 3px;
    }

    .module-banner h2 {
      font-size: 12.5pt;
      font-weight: 800;
      color: #064e3b;
    }

    .questions-flow {
      display: block;
    }

    .q-card {
      padding: 7px 0 8px 0;
      border-bottom: 1px solid #e5e7eb;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .q-text {
      font-weight: 700;
      color: #111827;
      margin-bottom: 4px;
    }

    .q-num {
      color: #059669;
      margin-right: 3px;
    }

    .q-opts {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2px 14px;
      padding-left: 14px;
      font-size: 9.3pt;
      color: #1f2937;
    }

    .opt-key {
      font-weight: 700;
      color: #047857;
      margin-right: 2px;
    }

    /* Answer Key Section */
    .answers-page {
      page-break-before: always;
    }

    .ans-module {
      margin-bottom: 14px;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .ans-module h3 {
      font-size: 10.2pt;
      font-weight: 800;
      color: #064e3b;
      background: #ecfdf5;
      padding: 5px 10px;
      border-left: 3.5px solid #10b981;
      margin-bottom: 6px;
    }

    .ans-grid {
      display: grid;
      grid-template-columns: repeat(10, 1fr);
      gap: 3px;
    }

    .ans-cell {
      border: 1px solid #d1d5db;
      border-radius: 4px;
      padding: 3px 4px;
      text-align: center;
      font-size: 8.3pt;
      background: #ffffff;
    }

    .ans-n {
      color: #6b7280;
      margin-right: 2px;
    }

    .ans-v {
      font-weight: 800;
      color: #059669;
    }
  </style>
</head>
<body>
  <!-- Cover Page -->
  <div class="cover-page">
    <div class="cover-accent-ring"></div>
    <div class="cover-top">
      <div class="cover-badge">Davlat xizmatchisi — 2024</div>
      <h1 class="cover-title">
        ARGOS <span>1000 talik</span> test to‘plami
      </h1>
      <p class="cover-subtitle">
        Davlat fuqarolik xizmati tanlovlariga tayyorgarlik ko‘rish uchun 10 ta asosiy yo‘nalish bo‘yicha 1000 ta test savoli va to‘liq javoblar kaliti.
      </p>

      <div class="cover-stats">
        <div class="cover-stat-box">
          <strong>1 000</strong>
          <span>Takrorlanmas test savollari</span>
        </div>
        <div class="cover-stat-box">
          <strong>10 ta</strong>
          <span>Asosiy imtihon yo‘nalishi</span>
        </div>
        <div class="cover-stat-box">
          <strong>100%</strong>
          <span>Javoblar kaliti bilan</span>
        </div>
      </div>
    </div>

    <div class="cover-bottom">
      <span>Argos 1000 talik test, javoblari bilan · Davlat xizmatchisi 2024</span>
      <strong>PDF Nashr</strong>
    </div>
  </div>

  <!-- Table of Contents -->
  <div class="toc-page">
    <h1 class="page-heading">Mundarija (Bo‘limlar tarkibi)</h1>
    <p class="toc-intro">
      Ushbu to‘plam davlat fuqarolik xizmatiga kirish va malaka sinovlariga tayyorlanuvchi nomzodlar uchun mo‘ljallangan bo‘lib, quyidagi 10 ta bo‘lim va yakuniy javoblar kalitidan iborat:
    </p>
    <table class="toc-table">
      <thead>
        <tr>
          <th>№</th>
          <th>Bo‘lim nomi</th>
          <th style="text-align:right;">Savollar</th>
        </tr>
      </thead>
      <tbody>
        ${tocRows}
        <tr>
          <td class="toc-num">✓</td>
          <td class="toc-title"><strong>To‘g‘ri javoblar kaliti (1–1000 savollar)</strong></td>
          <td class="toc-range">Yakuniy qism</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- All 10 Question Modules -->
  ${sectionsHtml}

  <!-- Full Answer Key -->
  <section class="answers-page">
    <h1 class="page-heading">To‘g‘ri javoblar kaliti (1–1000)</h1>
    ${answerKeyHtml}
  </section>
</body>
</html>`;
}

function renderPdf() {
  const chromeBin = CHROME_PATHS.find((p) => fs.existsSync(p));
  if (!chromeBin) {
    throw new Error("Neither Chrome nor Edge executable found.");
  }

  const fileUrl = "file:///" + HTML_OUT.replace(/\\/g, "/");
  console.log(`Rendering PDF with: ${chromeBin}`);
  execFileSync(
    chromeBin,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--no-pdf-header-footer",
      `--print-to-pdf=${PDF_OUT}`,
      fileUrl,
    ],
    { stdio: "inherit", timeout: 120000 }
  );

  const stats = fs.statSync(PDF_OUT);
  console.log(`\nPDF created successfully: ${PDF_OUT}`);
  console.log(`File size: ${(stats.size / (1024 * 1024)).toFixed(2)} MB`);
}

function main() {
  fs.mkdirSync(BUILD_DIR, { recursive: true });
  const modules = loadAllModules();
  validateModules(modules);
  const html = buildHtml(modules);
  fs.writeFileSync(HTML_OUT, html, "utf8");
  console.log(`HTML generated: ${HTML_OUT}`);
  renderPdf();
}

main();
