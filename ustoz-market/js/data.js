/* ==========================================================================
   UstozHub — Initial Subject Bundles Catalog & localStorage Sync
   Author: No'monjon Alisherov
   ========================================================================== */

window.UstozMarket = window.UstozMarket || {};

window.UstozMarket.STORAGE_KEYS = {
  PRODUCTS: "ustozhub_products_v3",
  CART: "ustozhub_cart_v2",
  THEME: "ustozhub_theme_v2",
  LANG: "ustozhub_lang_v1",
};

window.UstozMarket.DEFAULT_PRODUCTS = [
  {
    id: "bundle-free-math-starter",
    category: "math",
    formats: "DOCX + PDF + PPTX",
    price: 0,
    downloadUrl: "downloads/Matematika_Bepul_Ochiq_Darslar_va_Testlar.pdf",
    grade: {
      uz: "5–9-sinflar",
      en: "Grades 5–9",
      ru: "5–9 классы",
    },
    title: {
      uz: "Matematika — Bepul Ochiq Dars va Test Namunalari",
      en: "Mathematics — Free Open Lesson & Test Samples",
      ru: "Математика — Бесплатные открытые уроки и тесты",
    },
    volume: {
      uz: "25+ ochiq dars · 120+ test · 15 tayyor slayd",
      en: "25+ open lessons · 120+ tests · 15 ready slides",
      ru: "25+ открытых уроков · 120+ тестов · 15 слайдов",
    },
    note: {
      uz: "Platforma sifatini sinab ko‘rish va ochiq darslarga tez tayyorlanish uchun o‘qituvchilarga mutlaqo bepul taqdim etiladigan to‘plam.",
      en: "A completely free starter pack for teachers to evaluate quality and quickly prepare engaging open lessons.",
      ru: "Полностью бесплатный стартовый комплект для учителей — готовые материалы для открытых уроков и проверки знаний.",
    },
    includes: {
      uz: [
        "25 ta zamonaviy ochiq dars konspekti (DOCX)",
        "120 ta choraklik nazorat test savollari (javobli)",
        "15 ta chiroyli animatsiyali PPTX taqdimot",
        "Tarqatma kartochkalar va baholash varaqalari",
      ],
      en: [
        "25 modern open-lesson plans (DOCX)",
        "120 quarterly assessment test questions with keys",
        "15 animated PPTX slide decks",
        "Printable classroom handouts and rubrics",
      ],
      ru: [
        "25 конспектов современных открытых уроков (DOCX)",
        "120 четвертных тестовых заданий с ключами",
        "15 анимированных презентаций PPTX",
        "Раздаточные карточки и листы оценивания",
      ],
    },
  },
  {
    id: "bundle-free-english-pack",
    category: "english",
    formats: "PDF + PPTX + DOCX",
    price: 0,
    downloadUrl: "downloads/Ingliz_tili_Bepul_Flashcards_va_Oyinlar.pdf",
    grade: {
      uz: "1–11-sinflar",
      en: "Grades 1–11",
      ru: "1–11 классы",
    },
    title: {
      uz: "Ingliz tili — Bepul Flashcards, O‘yinlar va Mashqlar",
      en: "English — Free Flashcards, Games & Worksheets",
      ru: "Английский язык — Бесплатные карточки и игры",
    },
    volume: {
      uz: "40+ worksheet · 100+ flashcard · 12 o‘yinli slayd",
      en: "40+ worksheets · 100+ flashcards · 12 game slides",
      ru: "40+ карточек · 100+ флеш-карт · 12 игровых слайдов",
    },
    note: {
      uz: "Darslarni qiziqarli o‘tkazish uchun chop etishga tayyor rangli flashcards, grammatika o‘yinlari va speaking kartochkalari — bepul!",
      en: "Printable colorful flashcards, classroom grammar games, and speaking prompt cards to make every English lesson engaging — free!",
      ru: "Яркие флеш-карточки, грамматические игры и карточки для разговорной практики — совершенно бесплатно!",
    },
    includes: {
      uz: [
        "40+ rangli tarqatma mashq varaqalari (PDF)",
        "100+ lug‘at o‘rgatuvchi flashcards to‘plami",
        "12 ta interaktiv Quiz / Jeopardy o‘yinli PPTX",
        "O‘qituvchilar uchun tayyor dars rejasi shabloni",
      ],
      en: [
        "40+ colorful printable worksheets (PDF)",
        "100+ vocabulary flashcards set",
        "12 interactive Quiz / Jeopardy PPTX games",
        "Editable teacher lesson plan template",
      ],
      ru: [
        "40+ цветных раздаточных листов (PDF)",
        "100+ словарных флеш-карточек",
        "12 интерактивных игр-викторин PPTX",
        "Готовый шаблон поурочного плана для учителя",
      ],
    },
  },
  {
    id: "bundle-free-it-templates",
    category: "it",
    formats: "PPTX + DOCX + PY",
    price: 0,
    downloadUrl: "downloads/Informatika_Bepul_Shablonlar_va_Python.pdf",
    grade: {
      uz: "Barcha sinflar",
      en: "All Grades",
      ru: "Все классы",
    },
    title: {
      uz: "Informatika & Umumiy — Bepul Slayd Shablonlari va Python",
      en: "IT & General — Free Slide Templates & Python Labs",
      ru: "Информатика и общие — Бесплатные шаблоны и Python",
    },
    volume: {
      uz: "30+ PPTX shablon · 20 Python mashq · Portfolio namuna",
      en: "30+ PPTX templates · 20 Python labs · Portfolio kit",
      ru: "30+ шаблонов PPTX · 20 практик Python · Портфолио",
    },
    note: {
      uz: "O‘qituvchi portfoliiosi, yillik ish reja shablonlari, zamonaviy prezentatsiya dizaynlari va boshlang‘ich Python mashqlari bepul paketda.",
      en: "Teacher portfolio templates, annual curriculum outlines, clean slide themes, and beginner Python exercises in one free bundle.",
      ru: "Шаблоны портфолио учителя, календарно-тематических планов, современные темы презентаций и задания по Python бесплатно.",
    },
    includes: {
      uz: [
        "30+ zamonaviy dars taqdimoti shablonlari (PPTX)",
        "20 ta tayyor Python amaliy topshiriq va kodlari",
        "O‘qituvchi portfoliiosi va yillik ish reja (DOCX)",
        "Sertifikat va faxriy yorliq dizayn namunalari",
      ],
      en: [
        "30+ modern classroom presentation templates (PPTX)",
        "20 beginner-friendly Python lab scripts",
        "Teacher portfolio & annual plan templates (DOCX)",
        "Printable student certificate & award templates",
      ],
      ru: [
        "30+ современных шаблонов презентаций (PPTX)",
        "20 готовых практических заданий на Python",
        "Шаблоны портфолио учителя и годового плана (DOCX)",
        "Макеты грамот и сертификатов для учеников",
      ],
    },
  },
  {
    id: "bundle-math-5-11",
    category: "math",
    formats: "PPTX + PDF + DOCX",
    price: 185000,
    grade: {
      uz: "5–11-sinflar",
      en: "Grades 5–11",
      ru: "5–11 классы",
    },
    title: {
      uz: "Matematika — To‘liq Test va Masalalar Bazasi",
      en: "Mathematics — Complete Test & Problem Bank",
      ru: "Математика — Полная база тестов и задач",
    },
    volume: {
      uz: "220+ dars ishlanmasi · 1 400+ test · 95 taqdimot",
      en: "220+ lesson plans · 1,400+ tests · 95 slides",
      ru: "220+ планов уроков · 1 400+ тестов · 95 слайдов",
    },
    note: {
      uz: "Algebra va geometriya bo‘yicha choraklik nazorat ishlari, olimpiada masalalari yechimlari hamda attestatsiya testlari bitta yirik paketda.",
      en: "Quarterly algebra & geometry exams, olympiad problem solutions, and teacher certification tests compiled in one comprehensive bundle.",
      ru: "Четвертные контрольные по алгебре и геометрии, разбор олимпиадных задач и тесты для аттестации в одном большом пакете.",
    },
    includes: {
      uz: [
        "5–11-sinflar uchun 220+ tayyor dars konspekti (DOCX)",
        "1 400+ mavzulashtirilgan test va javob kalitlari (PDF + DOCX)",
        "95 ta animatsiyali geometriya va algebra taqdimoti (PPTX)",
        "Choraklik BSB va CHSB nazorat ishlari banki (4 variantda)",
      ],
      en: [
        "220+ editable lesson plans for Grades 5–11 (DOCX)",
        "1,400+ topic-sorted tests with answer keys (PDF + DOCX)",
        "95 animated geometry & algebra presentations (PPTX)",
        "Quarterly assessment exam bank in 4 parallel variants",
      ],
      ru: [
        "220+ готовых поурочных планов для 5–11 классов (DOCX)",
        "1 400+ тематических тестов с ключами ответов (PDF + DOCX)",
        "95 анимированных презентаций по алгебре и геометрии (PPTX)",
        "Банк четвертных контрольных работ в 4 вариантах",
      ],
    },
  },
  {
    id: "bundle-lit-5-11",
    category: "literature",
    formats: "DOCX + PPTX + PDF",
    price: 155000,
    grade: {
      uz: "5–11-sinflar",
      en: "Grades 5–11",
      ru: "5–11 классы",
    },
    title: {
      uz: "Ona tili va Adabiyot — Metodik Mega To‘plam",
      en: "Native Language & Literature — Methodical Mega Pack",
      ru: "Родной язык и литература — Мега-комплект",
    },
    volume: {
      uz: "190+ dars ishlanmasi · 900+ test · 120 bayon/insho",
      en: "190+ lesson plans · 900+ tests · 120 essay guides",
      ru: "190+ планов · 900+ тестов · 120 изложений/сочинений",
    },
    note: {
      uz: "Milliy sertifikat va maktab dasturiga mos tahliliy insholar, diktantlar to‘plami, badiiy tahlil slaydlari va grammatika jadvallari.",
      en: "Analytical essay templates, dictation collections, literary analysis slides, and grammar reference tables aligned with national standards.",
      ru: "Шаблоны сочинений, сборник диктантов, слайды по анализу произведений и грамматические таблицы по школьной программе.",
    },
    includes: {
      uz: [
        "190+ interaktiv metodli dars ishlanmalari (DOCX)",
        "120+ tayyor bayon, insho va diktant matnlari to‘plami",
        "900+ grammatika va adabiyot testlari (javoblari bilan)",
        "Yozuvchilar hayoti va ijodi bo‘yicha 85 ta slayd (PPTX)",
      ],
      en: [
        "190+ interactive lesson plans (DOCX)",
        "120+ essay, summary, and dictation texts with grading rubrics",
        "900+ grammar and literature test questions with keys",
        "85 visual presentations on classic & modern authors (PPTX)",
      ],
      ru: [
        "190+ интерактивных поурочных разработок (DOCX)",
        "120+ готовых текстов изложений, сочинений и диктантов",
        "900+ тестов по грамматике и литературе с ответами",
        "85 презентаций о жизни и творчестве писателей (PPTX)",
      ],
    },
  },
  {
    id: "bundle-eng-1-11",
    category: "english",
    formats: "PPTX + PDF + DOCX + MP3",
    price: 195000,
    grade: {
      uz: "1–11-sinflar (A1–B2)",
      en: "Grades 1–11 (A1–B2)",
      ru: "1–11 классы (A1–B2)",
    },
    title: {
      uz: "Ingliz tili — CEFR, Listening va Darslar Paketi",
      en: "English Language — CEFR, Listening & Lessons Pack",
      ru: "Английский язык — CEFR, аудирование и уроки",
    },
    volume: {
      uz: "210+ lesson plan · 1 100+ test · 140 worksheet",
      en: "210+ lesson plans · 1,100+ tests · 140 worksheets",
      ru: "210+ планов уроков · 1 100+ тестов · 140 карточек",
    },
    note: {
      uz: "Barcha 4 ko‘nikma (Reading, Listening, Writing, Speaking) uchun tayyor mashqlar, o‘yinli taqdimotlar va CEFR darajali nazorat ishlari.",
      en: "Complete exercises for all 4 skills (Reading, Listening, Writing, Speaking), gamified slide decks, and CEFR-graded assessments.",
      ru: "Задания по всем 4 навыкам (Reading, Listening, Writing, Speaking), игровые презентации и контрольные уровней CEFR.",
    },
    includes: {
      uz: [
        "A1–B2 darajalar uchun 210+ zamonaviy lesson plan",
        "140+ rangli tarqatma varaqlar (worksheets & flashcards)",
        "1 100+ grammatika va leksika testlari + audio fayllar",
        "Speaking klublari va ochiq darslar uchun 70 ta PPTX",
      ],
      en: [
        "210+ modern lesson plans covering A1–B2 levels",
        "140+ printable colorful worksheets and flashcards",
        "1,100+ grammar & vocabulary tests plus MP3 listening tracks",
        "70 ready-to-present PPTX decks for open lessons",
      ],
      ru: [
        "210+ современных планов уроков уровней A1–B2",
        "140+ цветных раздаточных листов и флеш-карточек",
        "1 100+ тестов по грамматике и лексике + аудиозаписи",
        "70 презентаций PPTX для открытых уроков и разговорных клубов",
      ],
    },
  },
  {
    id: "bundle-history-6-11",
    category: "history",
    formats: "PPTX + PDF + DOCX",
    price: 145000,
    grade: {
      uz: "6–11-sinflar",
      en: "Grades 6–11",
      ru: "6–11 классы",
    },
    title: {
      uz: "Tarix — Xronologiya, Xaritalar va Testlar Bazasi",
      en: "History — Timelines, Maps & Exam Bank",
      ru: "История — Хронология, карты и база тестов",
    },
    volume: {
      uz: "160+ dars ishlanmasi · 1 200+ test · 80 xarita-slayd",
      en: "160+ lesson plans · 1,200+ tests · 80 map slides",
      ru: "160+ планов уроков · 1 200+ тестов · 80 слайдов-карт",
    },
    note: {
      uz: "O‘zbekiston va Jahon tarixi bo‘yicha to‘liq xronologik jadvallar, tarixiy xaritalar hamda DTM va attestatsiya formatidagi testlar.",
      en: "Complete chronological tables, high-resolution historical maps, and university-entrance style test banks for National & World History.",
      ru: "Полные хронологические таблицы, исторические карты и тесты формата вступительных экзаменов по Всемирной и Отечественной истории.",
    },
    includes: {
      uz: [
        "160+ batafsil dars konspekti va baholash mezonlari",
        "80+ yuqori sifatli tarixiy xaritali PPTX taqdimotlar",
        "1 200+ xronologik va tahliliy test savollari",
        "Muhim sanalar va sulolalar bo‘yicha tayyor infografikalar",
      ],
      en: [
        "160+ detailed lesson plans with grading rubrics",
        "80+ high-resolution historical map PPTX decks",
        "1,200+ chronological and analytical exam questions",
        "Printable infographics of key eras, dates, and dynasties",
      ],
      ru: [
        "160+ подробных конспектов уроков и критериев оценки",
        "80+ презентаций PPTX с историческими картами",
        "1 200+ хронологических и аналитических тестов",
        "Готовые инфографики по ключевым датам и династиям",
      ],
    },
  },
  {
    id: "bundle-it-5-11",
    category: "it",
    formats: "PPTX + PY + HTML + DOCX",
    price: 175000,
    grade: {
      uz: "5–11-sinflar",
      en: "Grades 5–11",
      ru: "5–11 классы",
    },
    title: {
      uz: "Informatika va AT — Python, Algoritmlar va Amaliyot",
      en: "Computer Science & IT — Python, Algorithms & Labs",
      ru: "Информатика и ИТ — Python, алгоритмы и практикум",
    },
    volume: {
      uz: "170+ dars · 650+ test · 150 tayyor Python/HTML kod",
      en: "170+ lessons · 650+ tests · 150 ready code labs",
      ru: "170+ уроков · 650+ тестов · 150 готовых практик",
    },
    note: {
      uz: "Yangi darslik asosida Python dasturlash, Scratch, Excel, HTML/CSS amaliy topshiriqlari va tayyor kod yechimlari bilan.",
      en: "Aligned with the modern IT curriculum: Python, Scratch, Excel, and HTML/CSS practical assignments with full working code solutions.",
      ru: "По новой программе: практические работы по Python, Scratch, Excel и HTML/CSS с готовыми исходными кодами и решениями.",
    },
    includes: {
      uz: [
        "170+ dars ishlanmasi va bosqichma-bosqich amaliy topshiriqlar",
        "150+ ishlaydigan Python va HTML/CSS laboratoriya fayllari",
        "650+ nazariy va amaliy nazorat testlari",
        "Algoritmlar va blok-sxemalar bo‘yicha 80 ta slayd (PPTX)",
      ],
      en: [
        "170+ lesson plans and step-by-step lab sheets",
        "150+ ready-to-run Python and HTML/CSS project files",
        "650+ theoretical and practical assessment tests",
        "80 visual slide decks on algorithms & flowcharts (PPTX)",
      ],
      ru: [
        "170+ поурочных планов и пошаговых лабораторных заданий",
        "150+ готовых файлов практики на Python и HTML/CSS",
        "650+ теоретических и практических тестов",
        "80 презентаций по алгоритмам и блок-схемам (PPTX)",
      ],
    },
  },
  {
    id: "bundle-physics-7-11",
    category: "physics",
    formats: "PPTX + PDF + DOCX",
    price: 169000,
    grade: {
      uz: "7–11-sinflar",
      en: "Grades 7–11",
      ru: "7–11 классы",
    },
    title: {
      uz: "Fizika — Laboratoriya, Masalalar va Taqdimotlar",
      en: "Physics — Lab Guides, Problem Sets & Presentations",
      ru: "Физика — Лабораторные, задачник и презентации",
    },
    volume: {
      uz: "155+ dars ishlanmasi · 950+ masala/test · 45 laboratoriya",
      en: "155+ lesson plans · 950+ problems/tests · 45 labs",
      ru: "155+ планов · 950+ задач/тестов · 45 лабораторных",
    },
    note: {
      uz: "Mexanika, elektr, optika va kvant fizikasi bo‘yicha batafsil laboratoriya varaqalari, formulalar jadvallari va vizual slaydlar.",
      en: "Detailed lab worksheets, formula sheets, and visual slide decks covering mechanics, electricity, optics, and quantum physics.",
      ru: "Подробные бланки лабораторных работ, справочники формул и наглядные слайды по механике, электричеству, оптике и квантовой физике.",
    },
    includes: {
      uz: [
        "7–11-sinflar uchun 155+ dars konspekti va slaydlar",
        "45 ta tayyor laboratoriya ishi yo‘riqnomasi va jadvali",
        "950+ yechimli masalalar va mavzulashtirilgan testlar",
        "Barcha boblar uchun chop etiladigan formulalar posterlari",
      ],
      en: [
        "155+ lesson plans and illustrated slide decks (Grades 7–11)",
        "45 printable lab work guides and measurement tables",
        "950+ solved physics problems and topic tests",
        "High-res printable formula posters for every chapter",
      ],
      ru: [
        "155+ конспектов уроков и слайдов для 7–11 классов",
        "45 готовых инструкций и таблиц к лабораторным работам",
        "950+ задач с решениями и тематических тестов",
        "Плакаты с формулами по всем разделам для печати",
      ],
    },
  },
  {
    id: "bundle-chemistry-7-11",
    category: "chemistry",
    formats: "PPTX + PDF + DOCX",
    price: 165000,
    grade: {
      uz: "7–11-sinflar",
      en: "Grades 7–11",
      ru: "7–11 классы",
    },
    title: {
      uz: "Kimyo — Reaksiyalar Bazasi va Testlar Komplekti",
      en: "Chemistry — Reactions Bank & Exam Collection",
      ru: "Химия — База реакций и сборник тестов",
    },
    volume: {
      uz: "150+ dars ishlanmasi · 1 000+ test · 65 taqdimot",
      en: "150+ lesson plans · 1,000+ tests · 65 presentations",
      ru: "150+ планов · 1 000+ тестов · 65 презентаций",
    },
    note: {
      uz: "Anorganik va organik kimyo bo‘yicha reaksiya tenglamalari, hisoblash masalalari algoritmlari va xavfsiz laboratoriya qo‘llanmalari.",
      en: "Inorganic and organic reaction equations, stoichiometry calculation algorithms, and structured lab manuals with exam banks.",
      ru: "Уравнения реакций по неорганической и органической химии, алгоритмы решения расчётных задач и пособия к лабораторным.",
    },
    includes: {
      uz: [
        "150+ to‘liq dars ishlanmasi (DOCX)",
        "1 000+ anorganik va organik kimyo testlari (javobli)",
        "65 ta molekulalar va reaksiyalar chizmali PPTX slayd",
        "Hisoblash masalalari bo‘yicha bosqichma-bosqich qo‘llanma",
      ],
      en: [
        "150+ complete editable lesson plans (DOCX)",
        "1,000+ inorganic and organic chemistry tests with keys",
        "65 visual PPTX decks with molecular diagrams",
        "Step-by-step stoichiometry problem-solving guide",
      ],
      ru: [
        "150+ готовых поурочных планов (DOCX)",
        "1 000+ тестов по органической и неорганической химии",
        "65 презентаций PPTX со схемами молекул и реакций",
        "Пошаговое руководство по решению расчётных задач",
      ],
    },
  },
  {
    id: "bundle-biology-5-11",
    category: "biology",
    formats: "PPTX + PDF + DOCX",
    price: 159000,
    grade: {
      uz: "5–11-sinflar",
      en: "Grades 5–11",
      ru: "5–11 классы",
    },
    title: {
      uz: "Biologiya — Interaktiv Atlaslar va Nazorat Bazasi",
      en: "Biology — Visual Atlases & Assessment Bank",
      ru: "Биология — Интерактивные атласы и база тестов",
    },
    volume: {
      uz: "175+ dars ishlanmasi · 1 150+ test · 90 vizual atlas",
      en: "175+ lesson plans · 1,150+ tests · 90 visual atlases",
      ru: "175+ планов · 1 150+ тестов · 90 визуальных атласов",
    },
    note: {
      uz: "Botanika, zoologiya, odam anatomiyasi va genetika bo‘yicha rangli sxemalar, genetik masalalar yechimi hamda katta test bazasi.",
      en: "Colorful diagrams for botany, zoology, human anatomy, and genetics, complete with genetics problem sets and assessments.",
      ru: "Красочные схемы по ботанике, зоологии, анатомии и генетике, разбор генетических задач и обширная база тестов.",
    },
    includes: {
      uz: [
        "175+ zamonaviy dars konspekti va tarqatma materiallar",
        "90+ yuqori aniqlikdagi anatomiya va botanika PPTX atlaslari",
        "1 150+ mavzulashtirilgan test va genetika masalalari",
        "Choraklik nazorat va amaliy mashg‘ulot varaqalari",
      ],
      en: [
        "175+ modern lesson plans and classroom handouts",
        "90+ high-resolution anatomy & botany PPTX atlases",
        "1,150+ topic tests and solved genetics problems",
        "Quarterly exam papers and practical lab sheets",
      ],
      ru: [
        "175+ современных конспектов и раздаточных карточек",
        "90+ наглядных PPTX-атласов по анатомии и ботанике",
        "1 150+ тематических тестов и задач по генетике",
        "Четвертные контрольные и бланки практических работ",
      ],
    },
  },
];

window.UstozMarket.DataStore = {
  loadProducts() {
    try {
      const raw = localStorage.getItem(window.UstozMarket.STORAGE_KEYS.PRODUCTS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (err) {
      console.warn("Could not read products from localStorage:", err);
    }
    const defaults = JSON.parse(JSON.stringify(window.UstozMarket.DEFAULT_PRODUCTS));
    this.saveProducts(defaults);
    return defaults;
  },

  saveProducts(products) {
    try {
      localStorage.setItem(
        window.UstozMarket.STORAGE_KEYS.PRODUCTS,
        JSON.stringify(products)
      );
    } catch (err) {
      console.warn("Could not save products to localStorage:", err);
    }
  },

  resetProducts() {
    const defaults = JSON.parse(JSON.stringify(window.UstozMarket.DEFAULT_PRODUCTS));
    this.saveProducts(defaults);
    return defaults;
  },

  loadCart() {
    try {
      const raw = localStorage.getItem(window.UstozMarket.STORAGE_KEYS.CART);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (err) {
      console.warn("Could not read cart from localStorage:", err);
    }
    return [];
  },

  saveCart(cart) {
    try {
      localStorage.setItem(
        window.UstozMarket.STORAGE_KEYS.CART,
        JSON.stringify(cart)
      );
    } catch (err) {
      console.warn("Could not save cart to localStorage:", err);
    }
  },
};
