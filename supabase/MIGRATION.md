# Nomad Lanes — Supabase Migration Guide

Use this file any time you need to move the project to a new Supabase account or region.

---

## Current Project

| Key | Value |
|-----|-------|
| Project Name | nomad-lanes |
| Project URL | https://peaymensgmnstzovdmlx.supabase.co |
| Region | ap-southeast-1 (Singapore) |
| Anon Key | stored in `.env.local` |

---

## Steps to Migrate to a New Project

### Step 1 — Create new Supabase project
- Go to supabase.com → New Project
- Name: `nomad-lanes`
- Region: Singapore (ap-southeast-1) — or whichever is closest
- Save the new Project URL and anon key

### Step 2 — Update environment variables

In `.env.local`:
```bash
NEXT_PUBLIC_SUPABASE_URL=https://<new-project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<new-anon-key>
```

Also update in Vercel dashboard (if deployed):
- Settings → Environment Variables → update both keys

### Step 3 — Run migrations in order

Go to new Supabase project → SQL Editor → run each file in order:

1. `supabase/migrations/001_schema.sql` — all tables + triggers
2. `supabase/migrations/002_rls.sql` — all Row Level Security policies
3. `supabase/migrations/003_storage.sql` — storage buckets + policies
4. `supabase/migrations/004_fix_rls.sql` — fixes infinite recursion in profiles RLS (REQUIRED)

### Step 4 — Configure Auth

In new Supabase project → Authentication → Providers:
- Email: enable "Enable Email OTP" ✓
- Disable "Confirm email" (OTP handles it) ✓

In Authentication → URL Configuration:
- Site URL: `http://localhost:3000` (dev) or `https://your-domain.com` (prod)
- Redirect URLs: add `http://localhost:3000/auth/callback` and `https://your-domain.com/auth/callback`

### Step 5 — Re-upload preset avatars

Storage → `preset-avatars` bucket → upload the 10 avatar files again:
`avatar-01.svg` through `avatar-10.svg`

### Step 6 — Set admin user

After first login via OTP:
- Go to SQL Editor and run:
```sql
update profiles set is_admin = true where id = '<your-user-id>';
```
Find your user ID in: Authentication → Users → click your user → copy UUID

### Step 7 — Re-enter trip data via admin panel

Visit `/admin/trips/new` and add all trips through the UI.
No manual SQL needed — all data entry is through the admin panel.

---

## What is NOT in migrations (manual steps)

| Item | Where |
|------|-------|
| Auth email OTP setting | Supabase Dashboard → Auth → Providers |
| Site URL + redirect URLs | Supabase Dashboard → Auth → URL Configuration |
| Preset avatar images | Upload manually to `preset-avatars` bucket |
| Admin user flag | SQL: `update profiles set is_admin = true where id = '...'` |
| Trip data | Via `/admin/trips/new` (no SQL needed) |

---

## File Reference

| File | Purpose |
|------|---------|
| `supabase/migrations/001_schema.sql` | All table definitions + triggers |
| `supabase/migrations/002_rls.sql` | All Row Level Security policies |
| `supabase/migrations/003_storage.sql` | Storage buckets + upload policies |
| `supabase/migrations/004_fix_rls.sql` | Fixes profiles RLS infinite recursion via is_admin() function |
| `supabase/MIGRATION.md` | This guide |
| `.env.local` | Local env vars (never commit this file) |
| `src/lib/supabase/client.ts` | Browser Supabase client |
| `src/lib/supabase/server.ts` | Server Supabase client (SSR) |

---

## .gitignore Check

Make sure `.env.local` is in `.gitignore` — never commit your keys to git.
The migration SQL files are safe to commit — they contain no secrets.
