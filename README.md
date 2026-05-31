# Personal Portfolio — Baqer Qasim

Next.js portfolio with **Prisma**, **Supabase (PostgreSQL)**, **shadcn/ui**, and secure contact API.

## Quick start

1. Copy `.env.example` to `.env` and fill Supabase credentials.
2. `npm install`
3. `npm run db:push`
4. `npm run db:seed`
5. `npm run dev` → [http://localhost:3000](http://localhost:3000)

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run db:push` | Sync Prisma schema to Supabase |
| `npm run db:seed` | Seed projects, skills, social links |

## Documentation

- **Arabic change report:** [TAQRIR-AR.md](./TAQRIR-AR.md)
- **Legacy static site:** [legacy/](./legacy/)

## Deploy on Vercel

1. Import repo: `https://github.com/eng-baqer24/personal-web`
2. **Root Directory:** leave empty (project root)
3. **Framework Preset:** `Next.js` (not "Other")
4. **Output Directory:** leave empty (do not set `.next` or `out`)
5. **Environment Variables** (Project → Settings → Environment Variables):
   - `DATABASE_URL`
   - `DIRECT_URL`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` (or `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`)
   - `RATE_LIMIT_SECRET`
   - `RESEND_API_KEY` — from [resend.com](https://resend.com)
   - `CONTACT_TO_EMAIL` — your inbox for contact form messages
   - `RESEND_FROM_EMAIL` — sender (use `onboarding@resend.dev` until you verify a domain)
6. Redeploy after saving settings

`vercel.json` in the repo forces the correct Next.js build command.

## Stack

Next.js 16 · TypeScript · Tailwind CSS v4 · Prisma 7 · Supabase · Zod · react-hook-form · shadcn-style UI
