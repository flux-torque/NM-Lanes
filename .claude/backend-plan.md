# Nomad Lanes — Backend Integration Plan

**Stack:** Supabase (PostgreSQL + Auth + Storage) · Next.js App Router · Vercel  
**Cost:** $25/mo (Supabase Pro) · $0 Vercel Hobby · $0 Google Maps Embed  
**Region:** Supabase → Singapore (`ap-southeast-1`) — closest to India

---

## How to Read This File

- `- [ ]` = pending
- `- [x]` = completed ✅
- **Status: pending** → not started
- **Status: completed ✅** → done, move to next subphase
- Always read this file first. Find the first subphase with `Status: pending`. Start there.

---

## Phase 1 — Infrastructure + Data + Auth

> Goal: Supabase project live, all tables created, existing trip data seeded, auth working,
> public pages reading from DB instead of static file.

---

### 1.1 — Supabase Project Setup

**Status:** completed ✅

- [x] Create Supabase project — name: `nomad-lanes`, region: Singapore
- [x] Copy `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` into `.env.local`
- [x] Install Supabase client: `npm install @supabase/supabase-js @supabase/ssr`
- [x] Create `src/lib/supabase/client.ts` — browser Supabase client (singleton)
- [x] Create `src/lib/supabase/server.ts` — server Supabase client (uses cookies via `@supabase/ssr`)
- [x] Add Supabase storage domain to `next.config.ts` remotePatterns:
  `peaymensgmnstzovdmlx.supabase.co`

---

### 1.2 — Database Schema

**Status:** completed ✅

> SQL written to `supabase/migrations/001_schema.sql` — run in Supabase SQL Editor.

- [x] `profiles` table — created in migration file
- [x] `trips` table — created in migration file
- [x] `trip_dates` table — created in migration file
- [x] `trip_itinerary` table — created in migration file
- [x] `bookings` table — created in migration file
- [x] `wishlist` table — created in migration file
- [x] `handle_updated_at` trigger on profiles + bookings
- [x] `handle_new_user` trigger — auto-creates profile row on signup

---

### 1.3 — Row Level Security (RLS) Policies

**Status:** completed ✅

> SQL written to `supabase/migrations/002_rls.sql` — run in Supabase SQL Editor after 001.

- [x] RLS enabled on all 6 tables
- [x] `profiles` — own read/write + admin read all
- [x] `trips` — public read active only + admin full access
- [x] `trip_dates` — public read + admin full access
- [x] `trip_itinerary` — public read + admin full access
- [x] `bookings` — user read/insert own + admin full access
- [x] `wishlist` — user manage own only

---

### 1.4 — Storage Buckets

**Status:** completed ✅

> SQL written to `supabase/migrations/003_storage.sql` — run in Supabase SQL Editor after 002.

- [x] Bucket `trip-images` — public, admin upload only
- [x] Bucket `avatars` — public, authenticated users upload to own folder
- [x] Bucket `preset-avatars` — public, admin upload only
- [x] All storage RLS policies written
- [ ] **MANUAL STEP (do once):** Upload 10 preset avatar images to `preset-avatars` bucket
  - Named `avatar-01.png` through `avatar-10.png`
  - Can generate free avatars at https://www.dicebear.com/playground/

---

### 1.5 — Seed Existing Trip Data

**Status:** skipped ✅

> User will enter all trip data through the admin panel. No seeding required.

---

### 1.6 — Supabase Client Library

**Status:** completed ✅

- [x] `src/lib/supabase/client.ts` — browser client (for client components + hooks)
- [x] `src/lib/supabase/server.ts` — server client (for Server Components + Server Actions)
- [x] `src/lib/data/trips-db.ts` — getAllTrips, getFeaturedTrips, getTripBySlug, getAllTripSlugs
- [x] `src/lib/data/bookings-db.ts` — createBooking, getUserBookings, getAllBookings, getBookingById, updateBookingStatus
- [x] `src/lib/data/wishlist-db.ts` — getUserWishlist, toggleWishlist, isWishlisted, getWishlistedTripIds
- [x] `src/types/database.ts` — Profile, DbTrip, TripDate, TripItineraryItem, Booking, WishlistItem, CreateBookingData

---

### 1.7 — Auth: Login + Callback + Middleware

**Status:** completed ✅

- [x] `src/middleware.ts` — session refresh + route protection (/my-trips, /profile, /onboarding)
- [x] `src/app/(auth)/layout.tsx` — clean centered layout (no navbar/footer)
- [x] `src/app/(auth)/login/page.tsx` — email input → OTP code → verify → redirect
- [x] `src/app/(auth)/auth/callback/route.ts` — magic link handler → onboarding check → redirect
- [ ] **MANUAL STEP:** In Supabase Dashboard → Authentication → Providers → Email:
  - Confirm email: OFF
  - OTP expiry: 3600 (1 hour) or leave default

---

### 1.8 — Onboarding + Profile Pages

**Status:** completed ✅

- [x] `src/components/auth/AvatarPicker.tsx` — 10 DiceBear presets + upload own to Supabase Storage
- [x] `src/components/auth/OnboardingForm.tsx` — avatar + name + city → upsert profiles
- [x] `src/components/auth/ProfileForm.tsx` — same form for editing, email read-only
- [x] `src/app/(auth)/onboarding/page.tsx` — server component, guards already-onboarded users
- [x] `src/app/(main)/profile/page.tsx` — fetches profile server-side, renders ProfileForm

---

### 1.9 — Navbar Auth State

**Status:** completed ✅

- [x] `src/components/layout/NavbarUserButton.tsx` — client component, loads auth state on mount
  - Unauthenticated: Login button → /login
  - Authenticated: avatar + first name → dropdown (Profile, My Trips, Sign out)
  - Sign out: clears session → redirect to /
- [x] Updated `src/components/layout/Navbar.tsx` — replaced "Book a Trip" CTA with NavbarUserButton

---

### 1.10 — Public Pages: Read from DB

**Status:** completed ✅

- [x] Update `src/app/(main)/page.tsx` — uses getFeaturedTrips()
- [x] Update `src/app/(main)/trips/page.tsx` — uses getAllTrips('trip')
- [x] Update `src/app/(main)/treks/page.tsx` — uses getAllTrips('trek')
- [x] Update `src/app/(main)/trips/[slug]/page.tsx` — uses getTripBySlug(slug), Google Maps embed, hero_image
- [x] generateStaticParams pulls slugs from DB via browser client
- [x] trip-mapper.ts: dbTripToTrip() converts DbTrip → Trip

---

### 1.11 — Wishlist: Move from localStorage to Supabase

**Status:** completed ✅

- [x] Rewrote `src/hooks/useWishlist.ts` — Supabase browser client, accepts initialIds, toggle redirects to /login if unauthenticated, optimistic update + DB sync
- [x] Updated `src/components/common/TripCard.tsx` — uses useWishlist internally by trip.id; isWishlisted/onWishlistToggle props override when provided
- [x] Updated `src/components/sections/TripSidebar.tsx` — uses isWishlisted(trip.id) + toggle(trip.id)
- [x] Updated `src/components/sections/MyTripsClient.tsx` — useWishlist(initialIds) for reactive wishlist tab

---

### 1.12 — Bookings: Move from localStorage to Supabase

**Status:** completed ✅

- [x] Updated `src/components/sections/TripSidebar.tsx` — handleBookNow uses browser Supabase client; auth check + redirect if not logged in; inserts booking row; navigates to /my-trips on success
- [x] Rewrote `src/components/sections/MyTripsClient.tsx` — accepts initialBookings: Booking[]; BookingTicket uses DB Booking type; all 6 status styles; removed edit/localStorage dependency
- [x] Rewrote `src/app/(main)/my-trips/page.tsx` — server-side: auth check, getUserWishlist, getUserBookings, passes data as props to MyTripsClient
- [x] Updated `src/lib/data/bookings-db.ts` — getUserBookings joins duration + category from trips

---

## Phase 2 — Admin Panel

> Goal: Admin can log in, manage all trips (create/edit/delete with image uploads),
> manage all bookings (view + change status). No code edits needed to update the site.

---

### 2.1 — Admin Layout + Dashboard

**Status:** completed ✅

- [x] `src/app/admin/layout.tsx` — dark sidebar, is_admin check, redirects to / if not admin
- [x] `src/components/admin/AdminSignOut.tsx` — client sign out button
- [x] `src/app/admin/page.tsx` — redirects to /admin/dashboard
- [x] `src/app/admin/dashboard/page.tsx` — stat cards (trips/bookings counts), recent bookings table, quick links

---

### 2.2 — Admin: Trip Listing

**Status:** completed ✅

- [x] `src/app/admin/trips/page.tsx` — table with cover image, title, type, status, active toggle, edit/view actions
- [x] `src/components/admin/AdminTripRow.tsx` — client component with active toggle (instant DB update)

---

### 2.3 — Image Upload Component

**Status:** completed ✅

- [x] `src/components/admin/ImageUpload.tsx` — drag-drop + click browse, preview, Supabase Storage upload, 5MB limit

---

### 2.4 — Admin: Trip Form (Create + Edit)

**Status:** completed ✅

- [x] `src/components/admin/TripForm.tsx` — all 7 sections: Basic Info, Pricing, Location+Map, Media (ImageUpload), Content (chip lists), Date Slots, Itinerary; upserts trips + trip_dates + trip_itinerary
- [x] `src/app/admin/trips/new/page.tsx` — empty form
- [x] `src/app/admin/trips/[id]/edit/page.tsx` — pre-fills from DB

---

### 2.5 — Admin: Booking Management

**Status:** completed ✅

- [x] `src/components/admin/BookingStatusChanger.tsx` — status transition buttons per current status, admin notes, Supabase direct update
- [x] `src/app/admin/bookings/page.tsx` — filterable table by status, all bookings with guest/trip/amount/status
- [x] `src/app/admin/bookings/[id]/page.tsx` — full detail view with BookingStatusChanger

---

### 2.6 — Admin: Set First Admin User

**Status:** pending — MANUAL STEP REQUIRED

- [ ] Log in with your email via OTP at `/login`
- [ ] In Supabase Dashboard → SQL Editor, run:
  ```sql
  update profiles set is_admin = true where id = (select id from auth.users where email = 'your@email.com');
  ```
- [ ] Visit `/admin` → should land on dashboard

---

### 2.7 — Final QA + Production Build

**Status:** pending

- [ ] `npm run type-check` — 0 errors
- [ ] `npm run lint` — 0 warnings
- [ ] `npm run build` — clean build
- [ ] End-to-end verification:
  - [ ] New user → OTP login → onboarding → profile saved
  - [ ] Trip cards load from Supabase on `/trips`
  - [ ] Booking saved to DB → appears in `/admin/bookings`
  - [ ] Admin changes status → user sees update in `/my-trips`
  - [ ] Admin creates new trip → appears on `/trips` immediately
  - [ ] Admin deactivates trip → disappears from public pages
  - [ ] Wishlist persists after logout + re-login
- [ ] Deploy to Vercel — add env vars in Vercel dashboard:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## Environment Variables Required

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
```

## Key Files Reference

| File | Purpose |
|------|---------|
| `src/lib/supabase/client.ts` | Browser Supabase client |
| `src/lib/supabase/server.ts` | Server Supabase client (SSR) |
| `src/lib/data/trips-db.ts` | Trip DB queries |
| `src/lib/data/bookings-db.ts` | Booking DB queries |
| `src/lib/data/wishlist-db.ts` | Wishlist DB queries |
| `src/middleware.ts` | Auth + admin route protection |
| `scripts/seed-trips.ts` | One-time data seed script |
| `.claude/backend-plan.md` | This file — source of truth for build progress |
