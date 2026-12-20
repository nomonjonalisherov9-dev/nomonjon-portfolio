# PROGRESS.md — Loyiha Holati va Yangi Chatlar Uchun Yo'riqnoma

> **Yangi chat ochilganda AI agent uchun qoida:**  
> Ishni boshlashdan oldin **har doim** shu faylni (`PROGRESS.md`) va `TZ.md` ni o'qib chiqing. Qaysi bosqichda to'xtaganimizni shu yerdan bilib olasiz va har bir muhim bosqich/vazifa tugagach, ushbu faylni yangilab qo'ying.

---

## Hozirgi Holat (Current Status)

- **Joriy bosqich:** `Bosqich 6 — Yakuniy tekshiruv, Supabase DB parol ulash va Deploy`
- **Bajarilganlar:**
  - `Bosqich 0` (TZ & Reja) ✅
  - `Bosqich 1` (Stitch Dizayn & Rasmlar) ✅
  - `Bosqich 2` (Backend + Frontend skeleti, CSS Variables Dark/Light, 3 til `uz/ru/en`) ✅
  - `Bosqich 3` (NestJS Backend API, RBAC Auth, Supabase PostgreSQL migratsiya + seed) ✅
  - `Bosqich 4` (Ommaviy Portfolio 8 bo'lim + `/[locale]/projects/[slug]`) ✅
  - `Bosqich 5` (To'liq Admin Panel: Login, Dashboard, Settings, Technologies, Experiences, Projects + TipTap + Drag & Drop, Services, Messages, Users, Profile/Change Password) ✅
- **Keyingi qadam:**
  1. `backend/.env` ga Supabase DB parolini (`[YOUR-DB-PASSWORD]`) va `SUPABASE_SERVICE_ROLE_KEY` ni qo'yib `npm --prefix backend run start:dev` ni ishga tushirish.
  2. Ixtiyoriy: `@BotFather` dan `TELEGRAM_BOT_TOKEN` va `TELEGRAM_CHAT_ID` qo'shish (kod tayyor).
  3. Deploy: Frontend → Vercel, Backend → Render/Railway (Supabase DB tayyor).
- **Supabase Loyiha:** `nomonjon-portfolio` (`pshnkacbbwnylidnvmfl`, `https://pshnkacbbwnylidnvmfl.supabase.co`, `eu-central-1`, bucket: `portfolio-media`)
- **Oxirgi yangilanish:** 2026-12-20

---

## Loyiha Haqida Qisqa Kontekst (Tezkor Eslatma)

- **Stack:** Next.js (App Router, TypeScript, Tailwind CSS) + NestJS (TypeScript) + PostgreSQL (Prisma ORM) + Supabase Storage.
- **Tillar:** `uz` (default), `ru`, `en` (URL orqali: `/uz`, `/ru`, `/en`).
- **Theme:** 2 ta rejim (Dark & Light) — faqat **CSS Variables** orqali (`[data-theme="dark"]` / `[data-theme="light"]`).
- **Bosh sahifa bo'limlari tartibi:**
  1. Header
  2. Hero
  3. Texnologiyalar (avtomatik aylanuvchi slider / marquee)
  4. Ish joyim (Experience)
  5. Loyihalarim (karta: rasm, title, desc, sayt linki, github linki -> bosilganda `/[locale]/projects/[slug]`)
  6. Xizmatlarim (Services)
  7. Bog'lanish formasi (DB + Admin panel; kelajakda Telegram bot ulashga tayyor)
  8. Footer *(saytda `/admin` ga o'tkazuvchi hech qanday tugma/havola bo'lmaydi!)*
- **Admin Panel (`/admin`):** O'zbek tilida, faqat to'g'ridan-to'g'ri URL (`/admin`) orqali kiriladi. Vaqtinchalik boshlang'ich parol `admin` (`mustChangePassword: true`), panel ichida parolni o'zgartirish (`/admin/profile`) mavjud. Drag & Drop tartiblash (`@dnd-kit`), TipTap Rich Text Editor, 3 til tablari (`UZ | RU | EN`). **Kuchli xavfsizlik:** Backend'da JWT (HttpOnly cookies) + Refresh token rotation + RBAC (`ADMIN` / `EDITOR`) + Rate Limiting + Frontend Next.js middleware/server-side tekshiruv.
- **Batafsil talablar:** [TZ.md](./TZ.md)

---

## Bosqichlar Checklist (Roadmap)

### Bosqich 0 — Rejalashtirish va Hujjatlashtirish
- [x] Talablarni yig'ish va texnologiyalarni tanlash (`Next.js + NestJS + PostgreSQL`)
- [x] Eski sayt (`https://nomonjon-alisherov-portfolio1.vercel.app/`) kontentini tahlil qilish
- [x] `TZ.md` yaratish
- [x] `PROGRESS.md` yaratish
- [x] Foydalanuvchi bilan `TZ.md` ni yakuniy tasdiqlash

### Bosqich 1 — Dizayn (Stitch + MCP / Export)
- [x] Stitch'da dizayn tayyorlash (Dark & Light theme, Desktop & Mobile, `/projects/[slug]`, `/admin`) — `stitch-design/` papkasida saqlandi
- [x] Stitch Design System (`no_monjon_portfolio_design_system.md`) o'qildi, eski sayt rasmlari (`assets-from-old-site/`, `frontend/public/images/`) barcha Stitch HTML va `backend/prisma/seed.ts` ga bog'landi
- **Muhim qoida:** Frontend dizayni va style'i `stitch-design/` bilan **1 ga 1** bo'ladi, lekin barcha kontent, 3 til va funksionallik Backend API + PostgreSQL'dan dinamik olinadi.

### Bosqich 2 — Loyiha Skeleti va Muhitni Sozlash
- [x] `docker-compose.yml` (lokal PostgreSQL) yaratish
- [x] `backend/` — NestJS loyihasini 0 dan yaratish, Prisma + PostgreSQL ulash
- [x] `frontend/` — Next.js 15 (App Router, TypeScript, Tailwind CSS v4) loyihasini 0 dan yaratish
- [x] `frontend/` — CSS Variables (`globals.css`) + Dark/Light `ThemeProvider` + 3 til (`uz`, `en`, `ru`) sozlash

### Bosqich 3 — Backend API, DB va Xavfsizlik (`backend/`)
- [x] Prisma schema (`User`, `SiteSetting`, `Technology`, `Experience`, `Project`, `Service`, `ContactMessage`) va Prisma Client generatsiyasi
- [x] Real PostgreSQL (Supabase `nomonjon-portfolio` / `pshnkacbbwnylidnvmfl`) yaratildi, migratsiya (`init_portfolio_schema`), `portfolio-media` bucket va seed ma'lumotlari muvaffaqiyatli kiritildi
- [x] `prisma/seed.ts` — boshlang'ich Admin akkaunt (`admin` parol) + eski sayt ma'lumotlari
- [x] Auth moduli: Login, Refresh, Logout, `/auth/me`, `PATCH /auth/change-password`, HttpOnly cookies, `JwtAuthGuard`, `RolesGuard` (`ADMIN` / `EDITOR`)
- [x] Xavfsizlik: `helmet`, CORS, `@nestjs/throttler`, global `ValidationPipe`
- [x] Upload moduli (Supabase Storage)
- [x] CRUD modullari: `settings`, `technologies`, `experiences`, `projects`, `services`, `messages` (+ `NotificationService` Telegram hook), `users`, `reorder` endpointlari
- [x] Swagger (`/api/docs`) hujjatlash va `nest build` tekshiruvi (0 xato)

### Bosqich 4 — Ommaviy Portfolio Frontend (`frontend/`)
- [x] Dizayn tokenlari va umumiy UI komponentlari (Stitch dizayni bilan 1 ga 1)
- [x] Header (nav, 3 til switcher, Dark/Light switcher, mobile menu) + Footer (Admin linkisiz!)
- [x] Hero bo'limi (API'dan dinamik + fallback)
- [x] Texnologiyalar bo'limi (avtomatik cheksiz aylanuvchi slider)
- [x] Ish joyim (Experience) bo'limi
- [x] Loyihalarim kartalari (rasm, title, desc, live link, GitHub link) + `/[locale]/projects/[slug]` batafsil sahifasi
- [x] Xizmatlarim bo'limi
- [x] Bog'lanish formasi (validatsiya, API'ga yuborish, honeypot, muvaffaqiyat/xato holatlari)

### Bosqich 5 — Admin Panel (`frontend/src/app/admin/`)
- [x] Next.js `middleware.ts` + server-side cookie tekshiruvi (`/admin/*`)
- [x] `/admin/login` sahifasi
- [x] Admin Layout (Sidebar, rolga qarab menyu, logout, theme, vaqtinchalik parol ogohlantirishi) va `/admin` Dashboard
- [x] `/admin/settings` — Hero, bio, kontaktlar, SEO, Footer (3 til tablari bilan)
- [x] `/admin/technologies` — CRUD + rasm yuklash + Drag & Drop tartib
- [x] `/admin/experiences` — CRUD (3 til tablari bilan) + Drag & Drop tartib
- [x] `/admin/projects` — CRUD + TipTap Rich Text Editor + rasm yuklash + live/GitHub linklar (3 til tablari bilan) + Drag & Drop tartib
- [x] `/admin/services` — CRUD (3 til tablari bilan) + Drag & Drop tartib
- [x] `/admin/messages` — Xabarlar ro'yxati, holat (`NEW`/`READ`/`ARCHIVED`), o'chirish
- [x] `/admin/users` — Faqat `ADMIN` uchun foydalanuvchilar va rollar boshqaruvi
- [x] `/admin/profile` — Parolni o'zgartirish (`admin` vaqtinchalik parolini almashtirish eslatmasi bilan)

### Bosqich 6 — Tekshiruv, SEO va Optimizatsiya
- [ ] Barcha 3 til (`uz`, `ru`, `en`) va 2 theme (`dark`, `light`) to'liq tekshiruvi
- [ ] Admin xavfsizlik tekshiruvi (`EDITOR` vs `ADMIN`, cookie/JWT muddati, unauthenticated redirect)
- [ ] SEO (`sitemap.xml`, `robots.txt`, dinamik metadata, OpenGraph)
- [ ] Mobile / Tablet / Desktop responsive tekshiruv

### Bosqich 7 — Deploy
- [x] PostgreSQL (Supabase `nomonjon-portfolio` / `pshnkacbbwnylidnvmfl`) sozlandi, migratsiya + seed bajarildi
- [ ] Backend (NestJS) deploy (Render / Railway) + env o'zgaruvchilari
- [x] Frontend (Next.js) deploy (Vercel) — https://nomonjon-portfolio-cyki.vercel.app/
- [ ] Production yakuniy tekshiruv (Backend Render URL ni Vercel `NEXT_PUBLIC_API_URL` ga ulash)

---

## Yangi Chat Uchun Tezkor Buyruq Shablonlari

Yangi chat ochganda menga shunday yozishingiz kifoya:
- *"PROGRESS.md va TZ.md ni o'qi, hozirgi bosqichdan davom etamiz."*
- *"Stitch MCP ulandi, Bosqich 1 ni boshlaymiz."*

---

## O'zgarishlar Jurnali (Changelog)

- **2026-12-14:** Loyiha talablari kelishildi, eski sayt tahlil qilindi, `TZ.md` va `PROGRESS.md` yaratildi.
- **2026-12-15:** `TZ.md` tasdiqlandi. `docker-compose.yml` va to'liq `backend/` (NestJS + Prisma + PostgreSQL + Swagger + JWT HttpOnly Auth + RBAC + barcha CRUD & Drag-and-Drop reorder API + Supabase Storage + `prisma/seed.ts`) 0 dan qurildi va `nest build` 0 xato bilan tekshirildi.
