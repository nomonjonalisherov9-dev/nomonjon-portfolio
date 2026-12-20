# TEXNIK TOPSHIRIQ (TZ) — No'monjon Alisherov Portfolio & Admin Panel

> **Versiya:** 1.0  
> **Egasi:** No'monjon Alisherov (`Web Developer`)  
> **Maqsad:** Zamonaviy, tezkor, SEO'ga mos, 3 tilli, 2 theme'li va deyarli to'liq Admin panel orqali boshqariladigan shaxsiy portfolio veb-saytini **0 dan** yaratish.  
> **Eski sayt (kontent uchun manba):** `https://nomonjon-alisherov-portfolio1.vercel.app/`

---

## 1. Umumiy Ma'lumot va Asosiy Talablar

- **Loyiha turi:** Shaxsiy Portfolio veb-sayt + Ko'p rolli Admin Panel (CMS).
- **Tillar (i18n):** 3 ta til — **O'zbek (`uz` — asosiy)**, **Rus (`ru`)**, **Ingliz (`en`)**. URL orqali (`/uz`, `/ru`, `/en`) — SEO uchun qulay.
- **Theme tizimi:** 2 ta rejim — **Dark** va **Light**. Barcha ranglar va dizayn tokenlari **CSS Variables (`:root`, `[data-theme="dark"]`, `[data-theme="light"]`)** orqali boshqariladi.
- **Boshqaruv:** Saytdagi deyarli barcha kontent (Hero matnlari, rasm, texnologiyalar, ish joylari, loyihalar, xizmatlar, kontaktlar, SEO va footer) **Admin panel** orqali boshqariladi.
- **Dizayn integratsiyasi:** Ushbu TZ tasdiqlangach, **Stitch** da dizayn tayyorlanadi va **MCP** orqali loyihaga ulanib frontendga ko'chiriladi.

---

## 2. Texnologiyalar To'plami (Tech Stack)

### 2.1. Frontend (`/frontend`)
- **Framework:** Next.js (App Router, TypeScript)
- **Styling:** Tailwind CSS + CSS Variables (Dark / Light theme tokenlari uchun)
- **Ko'p tillilik (i18n):** `next-intl` (marshrutlar: `/uz/...`, `/ru/...`, `/en/...`)
- **Formalar va Validatsiya:** React Hook Form + Zod
- **Admin UI vositalari:** TipTap (Notion/Word uslubidagi Rich Text Editor) + `@dnd-kit` (Drag & Drop tartiblash)
- **Ma'lumot olish / State:** Server Components (`fetch` + ISR/revalidate) va Admin panel uchun TanStack Query
- **Animatsiyalar:** CSS animations (Texnologiyalar cheksiz slider/marquee) + Framer Motion (yengil sahifa/karta o'tishlari)
- **Ikonkalar:** Lucide React + texnologiyalar uchun yuklanadigan SVG/PNG ikonkalar

### 2.2. Backend (`/backend`)
- **Framework:** NestJS (TypeScript)
- **ORM & Ma'lumotlar bazasi:** Prisma ORM + PostgreSQL (Supabase)
- **API hujjatlash:** Swagger / OpenAPI (`/api/docs`)
- **Validatsiya:** `class-validator` + `class-transformer` (`ValidationPipe` global)
- **Fayl saqlash (Media):** **Supabase Storage** (PostgreSQL ham Supabase'da bo'lgani uchun baza va rasmlar bitta bepul akkauntda turadi; `StorageService` abstraksiyasi orqali kelajakda Cloudflare R2 / S3 ga ham oson ko'chiriladi)
- **Kelajakdagi kengaytirish:** Bog'lanish formasi uchun alohida `NotificationService` qatlami (keyinchalik Telegram Bot xabarnomasini oson ulash uchun)

### 2.3. Papka Strukturasi (Monorepo)
```text
portfolio/
├── TZ.md                 # Ushbu texnik topshiriq
├── PROGRESS.md           # Loyiha holati va yangi chatlar uchun yo'riqnoma
├── docker-compose.yml    # Lokal PostgreSQL uchun
├── backend/              # NestJS + Prisma API
│   ├── prisma/           # schema.prisma, migrations, seed.ts
│   └── src/
│       ├── auth/         # JWT, Refresh token, Guards, Roles
│       ├── users/        # Admin / Editor boshqaruvi
│       ├── settings/     # Sayt sozlamalari, Hero, Kontaktlar, SEO
│       ├── technologies/ # Texnologiyalar (slider)
│       ├── experiences/  # Ish joylari
│       ├── projects/     # Loyihalar (+ slug bo'yicha batafsil)
│       ├── services/     # Xizmatlar
│       ├── messages/     # Bog'lanish xabarlari (+ Telegram hook tayyorligi)
│       └── upload/       # Cloudinary / S3 fayl yuklash
└── frontend/             # Next.js (App Router)
    └── src/
        ├── app/
        │   ├── [locale]/           # Ommaviy portfolio (uz, ru, en)
        │   │   ├── page.tsx        # Bosh sahifa
        │   │   └── projects/[slug]/page.tsx # Loyiha batafsil sahifasi
        │   └── admin/              # Himoyalangan Admin Panel
        ├── components/             # UI, Sections, Admin komponentlari
        ├── lib/                    # API client, auth helpers, theme
        └── styles/                 # CSS Variables (themes.css, globals.css)
```

### 2.4. Deploy / Hosting Rejasi
- **Frontend (Next.js):** **Vercel** (Next.js uchun eng optimal platforma).
- **Ma'lumotlar bazasi (PostgreSQL):** **Neon** yoki **Supabase** (bepul tarif, Vercel bilan tez ulanadi).
- **Backend (NestJS):** **Render** yoki **Railway** (tavsiya etiladi — cold start bo'lmaydi, Swagger va fayl yuklash barqaror ishlaydi). *(Muqobil: Vercel Serverless yoki VPS Docker)*.

---

## 3. Ommaviy Sayt Strukturasi (Public Site)

### 3.1. Bosh sahifa (`/[locale]`) — Bo'limlar ketma-ketligi

1. **Header (Yuqori menyu)**
   - Brand / Logo (`No'monjon` / `NO`) — Admin paneldan o'zgartirilishi mumkin.
   - Navigatsiya havolalari: Bosh sahifa, Texnologiyalar, Ish joyim, Loyihalarim, Xizmatlarim, Bog'lanish.
   - **Til almashtirgich:** `UZ | RU | EN` (tanlangan til URL va cookie'da saqlanadi).
   - **Theme almashtirgich:** Dark / Light tugmasi (`localStorage` + `prefers-color-scheme` qo'llab-quvvatlashi).
   - Mobil versiya uchun responsive drawer menyu.

2. **Hero (Asosiy ekran)**
   - Holat nishoni (Availability badge, masalan: *"Yangi loyihalar uchun ochiqman"* — Admin paneldan yoqib/o'chiriladi).
   - Asosiy sarlavha (`H1`), mutaxassislik (`Web Developer`), qisqa bio/tavsif.
   - Asosiy CTA tugmalar: **"Loyihalarimni ko'rish"** (`#projects`) va **"Bog'lanish"** (`#contact`).
   - Tezkor aloqa havolalari (Telegram, Telefon, Email, GitHub/LinkedIn).
   - Portret rasm (Admin paneldan yuklanadi) va bezakli texnologiya nishonlari.

3. **Texnologiyalar (Avtomatik aylanuvchi Slider / Marquee)**
   - Avtomatik va silliq (cheksiz) aylanib turuvchi gorizontal slider.
   - Sichqoncha ustiga olib borilganda (hover) to'xtaydi.
   - Har bir elementda texnologiya ikonkasining rasmi va nomi ko'rinadi.
   - Admin paneldan yangi texnologiya qo'shish, o'chirish va tartibini o'zgartirish mumkin.

4. **Ish joyim (Experience / Tajriba)**
   - Ishlagan joylar timeline (xronologiya) yoki karta ko'rinishida.
   - Har bir ish joyi uchun: Kompaniya nomi, logotip (ixtiyoriy), lavozim, davr (`Boshlanish — Tugash` yoki `Hozirgacha`), vazifalar/tavsif (3 tilda), ishlatilgan texnologiyalar.
   - Admin paneldan to'liq boshqariladi (agar hali ish joyi kiritilmagan bo'lsa, bo'lim yashirinishi yoki bo'sh holatni chiroyli ko'rsatishi mumkin).

5. **Loyihalarim (Projects)**
   - Responsive grid (kartalar).
   - **Har bir loyiha kartasida quyidagilar bo'ladi:**
     - **Rasm** (`coverImage`)
     - **Sarlavha** (`title`)
     - **Qisqa tavsif** (`shortDescription`)
     - **Jonli sayt linki** (`liveUrl` — tashqi havola, yangi tabda ochiladi)
     - **GitHub linki** (`githubUrl` — mavjud bo'lsa ko'rinadi, yangi tabda ochiladi)
     - **Batafsil** — karta yoki "Batafsil" tugmasi bosilganda `/[locale]/projects/[slug]` sahifasiga o'tadi.
   - Kategoriya yoki texnologiya bo'yicha filtr (ixtiyoriy, keyingi yaxshilash sifatida ham kengaytirilishi mumkin).

6. **Xizmatlarim (Services)** *(Loyihalarimdan keyin joylashadi)*
   - Karta ko'rinishida barcha xizmatlar (masalan: Landing page, Biznes sayt, Onlayn do'kon, Ko'p sahifali sayt, Figma'dan kodga, Tilda saytlar va b.).
   - Har bir kartada: tartib raqami/ikonka, nom (3 tilda), tavsif (3 tilda), **"Buyurtma berish"** tugmasi (bosilganda `#contact` ga tushadi va xizmat nomini formaga avtomatik qo'yishi mumkin).

7. **Bog'lanish formasi (Contact)**
   - Forma maydonlari: **Ismingiz** (majburiy), **Email** (majburiy), **Telefon** (ixtiyoriy), **Xabar** (majburiy).
   - Validatsiya (frontend + backend) va spam'dan himoya (rate limiting + honeypot maydoni).
   - Yuborilganda: ma'lumot NestJS backend orqali PostgreSQL bazasiga saqlanadi va Admin paneldagi **"Xabarlar"** bo'limida ko'rinadi.
   - Yon panelda tezkor aloqa ma'lumotlari (Telegram, Telefon, Email) — Admin paneldan boshqariladi.
   - **Telegram tayyorligi:** Backend'da xabar saqlangandan so'ng `NotificationService.notifyNewMessage()` chaqiriladi — kelajakda Telegram Bot token va chat ID kiritilsa, xabarlar avtomatik Telegram'ga ham boradi.

8. **Footer (Quyi qism)**
   - Copyright matni, qisqa navigatsiya, ijtimoiy tarmoqlar/kontakt havolalari (Admin paneldan boshqariladi).
   - **Muhim:** Saytning na Header'ida, na Footer'ida, na boshqa joyida `/admin` ga o'tkazadigan tugma yoki havola **bo'lmaydi**. Admin panelga faqat brauzer manzil satriga `domen/admin` yozib kiriladi.

### 3.2. Loyiha Batafsil Sahifasi (`/[locale]/projects/[slug]`)
- Dinamik SEO meta teglari (`title`, `description`, OpenGraph rasm).
- Asosiy banner rasm + qo'shimcha skrinshotlar galereyasi.
- Loyiha nomi, to'liq tavsif / Case Study (muammo, yechim, natija — 3 tilda).
- Ishlatilgan texnologiyalar ro'yxati.
- **Jonli saytni ko'rish (`liveUrl`)** va **GitHub kodini ko'rish (`githubUrl`)** tugmalari.
- "Orqaga — barcha loyihalar" va keyingi/oldingi loyiha navigatsiyasi.

---

## 4. Dizayn Tizimi va Stitch (MCP) Uchun Ko'rsatmalar

- **Uslub:** Zamonaviy **Minimalist / Tech** (toza tipografika, aniq ierarxiya, yengil borderlar, yuqori o'qiluvchanlik).
- **Theme (CSS Variables):** Barcha ranglar `styles/themes.css` faylida CSS o'zgaruvchilari sifatida e'lon qilinadi va Tailwind konfiguratsiyasiga bog'lanadi:
  - `--bg-primary`, `--bg-secondary`, `--bg-card`, `--bg-elevated`
  - `--text-primary`, `--text-secondary`, `--text-muted`
  - `--accent-primary`, `--accent-hover`, `--accent-soft`
  - `--border-subtle`, `--border-strong`
  - `--shadow-sm`, `--shadow-md`
- **Stitch'da tayyorlanadigan ekranlar ro'yxati:**
  1. Bosh sahifa — Desktop (Dark va Light theme)
  2. Bosh sahifa — Mobile
  3. Loyiha batafsil sahifasi (`/projects/[slug]`)
  4. Admin Panel (Login + Dashboard + CRUD jadval/forma ko'rinishi)

---

## 5. Admin Panel Strukturasi (`/admin`) va Kuchli Xavfsizlik

### 5.1. Kirish Qoidasi va Boshlang'ich Akkaunt
- **Yashirin kirish:** Ommaviy saytda `/admin` ga olib boruvchi hech qanday tugma/havola bo'lmaydi. Faqat URL orqali (`https://domen.uz/admin`) kiriladi.
- **Vaqtinchalik boshlang'ich parol:** `seed.ts` orqali asosiy `ADMIN` akkaunti yaratiladi (email: `nomonjonalisherov9@gmail.com`, vaqtinchalik parol: `admin`, bazada `bcrypt`/`argon2` hash holatida va `mustChangePassword: true` belgisi bilan saqlanadi).
- **Parolni o'zgartirish:** Admin panel ichida **Profil / Parolni o'zgartirish** (`/admin/profile`) sahifasi bo'ladi. Birinchi kirishda vaqtinchalik `admin` parolini almashtirish haqida ogohlantirish chiqadi. Parol o'zgartirilganda barcha eski sessiyalar (refresh tokenlar) bekor qilinadi.
- **Interfeys tili:** Admin panelning o'zi to'liq **O'zbek tilida** bo'ladi; sayt kontentini kiritish formalari esa **3 til tablari (`UZ | RU | EN`)** bilan ishlaydi.

### 5.2. Xavfsizlik Arxitekturasi (Backend + Frontend)
Admin panel **faqat frontendda emas**, balki **Backend + Frontend** darajasida qat'iy himoyalanadi:
1. **Autentifikatsiya (Backend — NestJS):**
   - `Access Token` (qisqa muddatli, masalan 15 daqiqa) + `Refresh Token` (7 kun) — **HttpOnly, Secure, SameSite=Lax/Strict cookie** orqali uzatiladi (XSS orqali token o'g'irlanishini oldini oladi).
   - Refresh tokenlar bazada hash qilingan holda saqlanadi (logout va token bekor qilish / rotation uchun).
   - Parollar `bcrypt` (yoki `argon2`) bilan hash qilinadi.
2. **Avtorizatsiya / RBAC (Backend — NestJS):**
   - Har bir admin API endpointi `JwtAuthGuard` va `RolesGuard` bilan himoyalangan.
   - **Rollar:**
     - `ADMIN` — to'liq huquq: barcha kontent CRUD, sayt sozlamalari, xabarlarni o'chirish, foydalanuvchilar (Admin/Editor) yaratish va rollarni boshqarish.
     - `EDITOR` — kontent boshqaruvi: Loyihalar, Xizmatlar, Texnologiyalar, Ish joylari qo'shish/tahrirlash, xabarlarni o'qish. (Foydalanuvchilar va kritik tizim sozlamalariga kira olmaydi).
3. **Qo'shimcha Backend himoya:**
   - `@nestjs/throttler` — Login (masalan, 5 urinish / daqiqa) va Contact form uchun Rate Limiting.
   - `helmet` — xavfsizlik HTTP headerlari.
   - Qat'iy CORS — faqat ruxsat etilgan frontend domenlaridan so'rov qabul qilinadi.
   - DTO validatsiya (`whitelist: true`, `forbidNonWhitelisted: true`).
4. **Frontend Himoyasi (Next.js):**
   - `middleware.ts` va Server Component darajasida har bir `/admin/*` so'rovda sessiya/cookie tekshiriladi; autentifikatsiya o'tmagan foydalanuvchi sahifa render bo'lishidan oldin `/admin/login` ga yo'naltiriladi.

### 5.3. Admin Panel UX Imkoniyatlari
- **Drag & Drop tartiblash (`@dnd-kit`):** Texnologiyalar, Ish joylari, Loyihalar va Xizmatlar ro'yxatida elementlarni sichqoncha bilan sudrab tartibini o'zgartirish (`PATCH /*/reorder`).
- **Zamonaviy Rich Text Editor (`TipTap`):** Loyihaning batafsil sahifasi (`/projects/[slug]`) matnini Notion/Word uslubida yozish (sarlavhalar, qalin/kursiv, ro'yxatlar, kod bloklari, havolalar, ichki rasmlar).
- **Qulay rasm yuklash:** Drag & Drop yuklash + darhol preview ko'rish + eski rasmni almashtirish/o'chirish (**Supabase Storage**).
- **Kodga tegmasdan boshqarish:** Saytdagi barcha asosiy kontent (Hero, bio, rasm, availability, kontaktlar, ijtimoiy tarmoqlar, SEO, Footer, Texnologiyalar, Ish joylari, Loyihalar, Xizmatlar) to'liq Admin paneldan boshqariladi.

### 5.4. Admin Panel Bo'limlari

| Bo'lim | Yo'l | Ruxsat | Vazifasi |
|---|---|---|---|
| **Login** | `/admin/login` | Ochiq | Email va parol bilan kirish (faqat to'g'ridan-to'g'ri URL orqali) |
| **Dashboard** | `/admin` | `ADMIN`, `EDITOR` | Umumiy statistika (loyihalar, xizmatlar, texnologiyalar, ish joylari, o'qilmagan xabarlar) va oxirgi kelgan xabarlar |
| **Sayt va Hero** | `/admin/settings` | `ADMIN` (tahrir), `EDITOR` (ko'rish) | Logo, Hero sarlavha/bio (3 tilda), portret rasm, availability holati, kontaktlar (Telegram, Tel, Email, GitHub, LinkedIn), SEO meta, Footer |
| **Texnologiyalar** | `/admin/technologies` | `ADMIN`, `EDITOR` | Texnologiya CRUD + ikonka yuklash + **Drag & Drop** slider tartibi + faol/nofaol |
| **Ish joylari** | `/admin/experiences` | `ADMIN`, `EDITOR` | Ishlagan joylar CRUD (kompaniya, lavozim, sana, "Hozirgacha", tavsif 3 tilda, texnologiyalar) + **Drag & Drop** tartib |
| **Loyihalar** | `/admin/projects` | `ADMIN`, `EDITOR` | Loyihalar CRUD (sarlavha, qisqa tavsif, **TipTap Rich Text** batafsil tavsif 3 tilda, slug, asosiy rasm + galereya, `liveUrl`, `githubUrl`, texnologiyalar, `isPublished`) + **Drag & Drop** tartib |
| **Xizmatlar** | `/admin/services` | `ADMIN`, `EDITOR` | Xizmatlar CRUD (nom, tavsif 3 tilda, ikonka, faol/nofaol) + **Drag & Drop** tartib |
| **Xabarlar** | `/admin/messages` | `ADMIN`, `EDITOR` | Contact formadan kelgan xabarlar, filtr (`NEW`, `READ`, `ARCHIVED`), holatni o'zgartirish, o'chirish (`ADMIN`) |
| **Foydalanuvchilar** | `/admin/users` | Faqat `ADMIN` | Yangi `ADMIN` / `EDITOR` qo'shish, rol o'zgartirish, bloklash/o'chirish |
| **Profil va Parol** | `/admin/profile` | `ADMIN`, `EDITOR` | O'z profilini ko'rish va parolni (jumladan vaqtinchalik `admin` parolini) xavfsiz o'zgartirish |

---

## 6. Ma'lumotlar Bazasi Strukturasi (PostgreSQL + Prisma)

Ko'p tilli matnlar `Json` (`{ "uz": "...", "ru": "...", "en": "..." }`) formatida saqlanadi va DTO darajasida qat'iy tekshiriladi:

- **`User`**: `id`, `email` (unique), `passwordHash`, `name`, `role` (`ADMIN | EDITOR`), `isActive`, `mustChangePassword` (default: `false`, boshlang'ich `admin` uchun `true`), `refreshTokenHash`, `createdAt`, `updatedAt`
- **`SiteSetting`** (yagona yozuv): `id`, `brandName`, `logoUrl`, `heroImageUrl`, `isAvailable`, `availabilityText` (Json), `heroTitle` (Json), `heroSubtitle` (Json), `heroDescription` (Json), `aboutText` (Json), `footerText` (Json), `seoTitle` (Json), `seoDescription` (Json), `email`, `phone`, `telegramUrl`, `githubUrl`, `linkedinUrl`, `updatedAt`
- **`Technology`**: `id`, `name`, `iconUrl`, `category`, `order`, `isActive`, `createdAt`
- **`Experience`**: `id`, `company`, `companyLogoUrl`, `role` (Json), `description` (Json), `startDate`, `endDate` (nullable), `isCurrent`, `techStack` (`String[]`), `order`, `isActive`, `createdAt`, `updatedAt`
- **`Project`**: `id`, `slug` (unique), `title` (Json), `shortDescription` (Json), `fullDescription` (Json), `coverImageUrl`, `galleryUrls` (`String[]`), `liveUrl`, `githubUrl`, `techStack` (`String[]`), `order`, `isFeatured`, `isPublished`, `createdAt`, `updatedAt`
- **`Service`**: `id`, `title` (Json), `description` (Json), `iconName`, `order`, `isActive`, `createdAt`, `updatedAt`
- **`ContactMessage`**: `id`, `name`, `email`, `phone`, `message`, `status` (`NEW | READ | ARCHIVED`), `ipAddress`, `createdAt`

---

## 7. Boshlang'ich Kontent (Eski Saytdan Ko'chiriladigan Seed Ma'lumotlari)

Loyiha 0 dan qurilganda `prisma/seed.ts` orqali boshlang'ich admin akkaunt hamda eski saytdagi mavjud ma'lumotlar bazaga kiritiladi:
- **Egasi:** No'monjon Alisherov — Web Developer
- **Kontaktlar:** Telegram `@mamatkazin4`, Tel `+998 77 514 44 03`, Email `nomonjonalisherov9@gmail.com`
- **Texnologiyalar (13+):** HTML5, CSS3, SCSS/SASS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Node.js, NestJS, PostgreSQL, REST API, Tilda, Figma, Git
- **Loyihalar (6 ta boshlang'ich):** Book Manager, Student Management, Todo List, Comments, Albums, User Management *(Admin paneldan keyinchalik GitHub linklari va yangi loyihalar qo'shiladi)*
- **Xizmatlar (6 ta):** Landing page, Biznes sayt, Onlayn do'kon, Ko'p sahifali sayt, Figma dan kodga, Tilda saytlar
- **Ish joylari:** Admin panel orqali kiritiladi (seed'da namuna yoki bo'sh holat).

---

## 8. Ishlab Chiqish Bosqichlari (Roadmap)

1. **Bosqich 0 — Rejalashtirish va Hujjatlashtirish:** `TZ.md` va `PROGRESS.md` tayyorlash va tasdiqlash.
2. **Bosqich 1 — Dizayn (Stitch + MCP):** Stitch'da Dark/Light dizayn yaratish va MCP orqali token/komponentlarni olish.
3. **Bosqich 2 — Loyiha Skeleti va DB:** `backend/` (NestJS + Prisma + PostgreSQL) va `frontend/` (Next.js + Tailwind + CSS Variables + i18n) ni 0 dan sozlash.
4. **Bosqich 3 — Backend API & Xavfsizlik:** Auth (JWT HttpOnly + RBAC `ADMIN`/`EDITOR`), barcha CRUD modullari, Cloudinary upload, Swagger va `seed.ts`.
5. **Bosqich 4 — Ommaviy Portfolio Frontend:** Barcha 8 bo'lim (Header, Hero, Texnologiyalar slider, Ish joyim, Loyihalarim kartalari, Xizmatlarim, Bog'lanish formasi, Footer) + `/projects/[slug]` sahifasi + 3 til + 2 theme.
6. **Bosqich 5 — Admin Panel (`/admin`):** Server-side auth himoyasi, Dashboard, barcha CRUD bo'limlar (3 til tablari bilan), rasm yuklash, xabarlar va foydalanuvchilar boshqaruvi.
7. **Bosqich 6 — Testlash, SEO va Optimizatsiya:** E2E tekshiruv, Lighthouse/SEO, responsive va security audit.
8. **Bosqich 7 — Deploy:** PostgreSQL (Neon/Supabase), Backend (Render/Railway), Frontend (Vercel).
