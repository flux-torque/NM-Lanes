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

## Setting Up a Fresh Project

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

### Step 3 — Run the database setup

**Option A — Single file (recommended for new projects)**

Go to Supabase → SQL Editor → paste and run:
```
supabase/migrations/000_complete_setup.sql
```

This one file creates all tables, triggers, functions, RLS policies, and storage buckets in the correct order.

---

**Option B — Run migrations individually (for understanding each step)**

Run in this exact order — do not skip any:

| # | File | What it does |
|---|------|-------------|
| 1 | `001_schema.sql` | All tables + basic triggers |
| 2 | `002_rls.sql` | RLS enabled + initial policies (some recursive) |
| 3 | `003_storage.sql` | Storage buckets + upload policies |
| 4 | `004_fix_rls.sql` | Creates `is_admin()` function, fixes recursive RLS policies |
| 5 | `005_fix_trigger.sql` | Fixes `handle_new_user` trigger (explicit schema + error handling) |
| 6 | `006_coupon_codes.sql` | Coupon codes table, RLS, and uses_count trigger |

> **Why 000 is better:** The individual migrations were written incrementally. 001+002 create known-broken versions that 004+005 then fix. 000 starts clean — correct trigger and non-recursive RLS from the first line.

### Step 4 — Configure Auth

In Supabase → Authentication → Providers → Email:
- **Confirm email**: OFF
- **Enable Email OTP**: ON
- OTP expiry: 3600 (1 hour) or leave default

In Authentication → URL Configuration:
- Site URL: `http://localhost:3000` (dev) or `https://your-domain.com` (prod)
- Redirect URLs: add `http://localhost:3000/auth/callback` and `https://your-domain.com/auth/callback`

### Step 5 — Upload preset avatars

Storage → `preset-avatars` bucket → upload the avatar files:
`avatar-01.svg` through `avatar-10.svg` (or `.png`)

### Step 6 — Set admin user

After first login via OTP:
- Go to SQL Editor and run:
```sql
update profiles set is_admin = true where id = '<your-user-id>';
```
Find your user ID: Authentication → Users → click your user → copy UUID

### Step 7 — Add trip data

Visit `/admin/trips/new` and add all trips through the UI.
No manual SQL needed for trip data.

---

## What is NOT in migrations (always manual)

| Item | Where |
|------|-------|
| Auth email OTP setting | Supabase Dashboard → Auth → Providers |
| Site URL + redirect URLs | Supabase Dashboard → Auth → URL Configuration |
| Preset avatar images | Upload manually to `preset-avatars` bucket |
| Admin user flag | SQL: `update profiles set is_admin = true where id = '...'` |
| Trip data | Via `/admin/trips/new` |

---

## File Reference

| File | Purpose |
|------|---------|
| `supabase/migrations/000_complete_setup.sql` | **Single-file setup — use this for fresh projects** |
| `supabase/migrations/001_schema.sql` | All table definitions + basic triggers |
| `supabase/migrations/002_rls.sql` | Row Level Security policies (initial, recursive version) |
| `supabase/migrations/003_storage.sql` | Storage buckets + upload policies |
| `supabase/migrations/004_fix_rls.sql` | `is_admin()` security definer function, fixes RLS recursion |
| `supabase/migrations/005_fix_trigger.sql` | Fixes `handle_new_user` trigger (schema + exception handler) |
| `supabase/migrations/006_coupon_codes.sql` | Coupon codes table, RLS policies, uses_count trigger |
| `supabase/MIGRATION.md` | This guide |
| `.env.local` | Local env vars (never commit this file) |
| `src/lib/supabase/client.ts` | Browser Supabase client |
| `src/lib/supabase/server.ts` | Server Supabase client (SSR, cookie-based) |

---

## Tables Summary

| Table | Purpose |
|-------|---------|
| `profiles` | User profiles (linked to auth.users) |
| `trips` | All trip/trek listings |
| `trip_dates` | Departure date slots per trip |
| `trip_itinerary` | Day-by-day itinerary per trip |
| `bookings` | User bookings |
| `wishlist` | User saved trips |
| `coupon_codes` | Per-trip discount codes |

## Storage Buckets Summary

| Bucket | Access | Used For |
|--------|--------|---------|
| `trip-images` | Public read, admin write | Trip card + hero images |
| `avatars` | Public read, own-folder write | User profile photos |
| `preset-avatars` | Public read, admin write | Built-in avatar options |

---

## .gitignore Check

Make sure `.env.local` is in `.gitignore` — never commit your keys.
The SQL migration files are safe to commit — they contain no secrets.
