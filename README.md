# nomonjon-portfolio

No'monjon Alisherov — Full-Stack Personal Portfolio & Admin Panel (CMS).

## Tech Stack
- **Frontend:** Next.js 15 (App Router, TypeScript), Tailwind CSS v4 (Dark/Light CSS Variables), 3 languages (`UZ`, `EN`, `RU`), TipTap Rich Text Editor, `@dnd-kit` Drag & Drop
- **Backend:** NestJS (TypeScript), Prisma ORM, PostgreSQL (Supabase), Swagger (`/api/docs`), HttpOnly JWT + Refresh Token Rotation + RBAC (`ADMIN` / `EDITOR`), Telegram Bot Notifications

## Documentation
- Technical Specification: [`TZ.md`](./TZ.md)
- Progress & Roadmap: [`PROGRESS.md`](./PROGRESS.md)

## Quick Start
```bash
# Backend
cp backend/.env.example backend/.env
npm --prefix backend install
npm --prefix backend run prisma:generate
npm --prefix backend run start:dev

# Frontend
cp frontend/.env.example frontend/.env.local
npm --prefix frontend install
npm --prefix frontend run dev
```
