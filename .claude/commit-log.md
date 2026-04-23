# Nomad Lanes — Commit Log

Tracks every commit from the backend integration phase onward.
Format: `[short-hash] date · scope · what changed · key files`

---

## Legend
- `chore` — infrastructure, config, tooling, no user-facing change
- `feat` — new feature or page
- `fix` — bug fix
- `refactor` — restructure without behavior change

---

## Commits

### 1. `chore(infra)` — Supabase setup: client, schema, types, config
**Scope:** Foundation  
**Files:**
- `package.json`, `package-lock.json` — added `@supabase/supabase-js`, `@supabase/ssr`
- `next.config.ts` — added Supabase storage domain to `remotePatterns`
- `src/lib/supabase/client.ts` — browser Supabase client (singleton)
- `src/lib/supabase/server.ts` — SSR Supabase client (cookie-based, for Server Components)
- `src/types/database.ts` — TypeScript interfaces: Profile, DbTrip, TripDate, TripItineraryItem, Booking, WishlistItem, CouponCode, CreateBookingData
- `supabase/migrations/001_schema.sql` — all tables + triggers (profiles, trips, trip_dates, trip_itinerary, bookings, wishlist)
- `supabase/migrations/002_rls.sql` — Row Level Security policies for all 6 tables
- `supabase/migrations/003_storage.sql` — storage buckets: trip-images, avatars, preset-avatars
- `supabase/migrations/004_fix_rls.sql` — `is_admin()` security definer function, fixes RLS infinite recursion
- `supabase/migrations/005_fix_trigger.sql` — fix `handle_new_user` trigger (explicit schema + error handling)
- `supabase/MIGRATION.md` — migration guide for new Supabase project setup
- `.claude/backend-plan.md` — full backend build plan (source of truth)

---

### 2. `feat(auth)` — OTP login, callback handler, onboarding, profile page, middleware
**Scope:** Authentication  
**Files:**
- `src/middleware.ts` — session refresh + route protection (`/my-trips`, `/profile`, `/onboarding`, `/admin`)
- `src/app/(auth)/layout.tsx` — clean centered layout (no navbar/footer) for auth pages
- `src/app/(auth)/login/page.tsx` — two-step OTP flow: email input → 6-digit code verify
- `src/app/(auth)/auth/callback/route.ts` — magic link handler → onboarding check → redirect
- `src/app/(auth)/onboarding/page.tsx` — first-login profile setup (server component, guards already-onboarded)
- `src/app/(main)/profile/page.tsx` — profile edit page (server-fetches profile, renders ProfileForm)
- `src/components/auth/AvatarPicker.tsx` — 10 preset avatars + custom upload to Supabase Storage
- `src/components/auth/OnboardingForm.tsx` — avatar + first name + city → upserts profiles table
- `src/components/auth/ProfileForm.tsx` — same form for editing, email read-only

---

### 3. `feat(data)` — Server-side DB helpers: trips, bookings, wishlist, mapper
**Scope:** Data layer  
**Files:**
- `src/lib/data/trips-db.ts` — `getAllTrips(type?)`, `getFeaturedTrips()`, `getTripBySlug(slug)`, `getAllTripSlugs()`
- `src/lib/data/bookings-db.ts` — `createBooking()`, `getUserBookings()`, `getAllBookings()`, `getBookingById()`, `updateBookingStatus()`
- `src/lib/data/wishlist-db.ts` — `getUserWishlist()`, `toggleWishlist()`, `isWishlisted()`, `getWishlistedTripIds()`
- `src/lib/data/trip-mapper.ts` — `dbTripToTrip()` converts `DbTrip` → frontend `Trip` type

---

### 4. `feat(navbar)` — Auth-aware user menu: avatar, dropdown, sign out
**Scope:** Layout  
**Files:**
- `src/components/layout/NavbarUserButton.tsx` — client component: unauthenticated shows Login button; authenticated shows avatar + first name → dropdown (Profile, My Trips, Sign Out)
- `src/components/layout/Navbar.tsx` — replaced static "Book a Trip" CTA with `NavbarUserButton`

---

### 5. `feat(public)` — All public pages and sections reading from Supabase
**Scope:** Public-facing pages  
**Files:**
- `src/app/(main)/page.tsx` — homepage uses `getFeaturedTrips()` from DB
- `src/app/(main)/trips/page.tsx` — server component fetches trips, passes to `TripsPageClient`
- `src/app/(main)/trips/TripsPageClient.tsx` — client-side filter/search UI for trips
- `src/app/(main)/treks/page.tsx` — server component fetches treks, passes to `TreksPageClient`
- `src/app/(main)/treks/TreksPageClient.tsx` — client-side filter/search UI for treks
- `src/app/(main)/trips/[slug]/page.tsx` — trip detail page: `getTripBySlug()`, Google Maps embed using `map_lat`/`map_lng`, `hero_image`, itinerary
- `src/components/sections/HeroSection.tsx` — updated for dynamic data
- `src/components/sections/FeaturedTripsSection.tsx` — renders DB-fetched featured trips
- `src/components/sections/RelatedTrips.tsx` — shows related trips from DB
- `src/app/globals.css` — font/style updates
- `src/app/layout.tsx` — root layout cleanup

---

### 6. `feat(wishlist)` — Migrate wishlist from localStorage to Supabase
**Scope:** Wishlist  
**Files:**
- `src/hooks/useWishlist.ts` — full rewrite: Supabase browser client; accepts `initialIds?` for SSR hydration; `toggle()` redirects to `/login` if unauthenticated; optimistic state update + DB sync; Set-based for O(1) lookups
- `src/components/common/TripCard.tsx` — heart icon now uses `useWishlist()` hook internally with `trip.id` (UUID); falls back to prop overrides when provided

---

### 7. `feat(bookings)` — Supabase booking flow, my-trips server page, sidebar + MyTripsClient rewrite
**Scope:** Booking system + coupon sidebar  
**Files:**
- `src/components/sections/TripSidebar.tsx` — `handleBookNow` uses browser Supabase client (auth check → insert booking → redirect `/my-trips`); full coupon system: DB validation against `coupon_codes` table (trip-specific, checks expiry + max-uses), `ABHINAVYADAV` prank code (+30% price), applied coupon recalculates dynamically on member count / room type change
- `src/components/sections/MyTripsClient.tsx` — complete rewrite: accepts `initialBookings: Booking[]` + `initialWishlistedTrips: Trip[]`; `BookingTicket` reads from DB Booking type; all 6 status styles; `getRoomLabel()` helper
- `src/app/(main)/my-trips/page.tsx` — server component: auth check, parallel `getUserWishlist` + `getUserBookings`, maps to props for `MyTripsClient`

---

### 8. `feat(admin)` — Admin panel: layout, dashboard, trip CRUD, booking management
**Scope:** Admin panel  
**Files:**
- `src/app/admin/layout.tsx` — dark sidebar shell: `is_admin` guard (redirects to `/` if not admin), `AdminNav` + `AdminSignOut`
- `src/app/admin/page.tsx` — redirect to `/admin/dashboard`
- `src/app/admin/dashboard/page.tsx` — stat cards (total trips, bookings, pending count), recent bookings table, quick links
- `src/app/admin/trips/page.tsx` — trips table: cover image, title, type, status, active toggle, edit/view actions
- `src/app/admin/trips/new/page.tsx` — empty trip form for creating new trip
- `src/app/admin/bookings/page.tsx` — bookings list: status filter tabs, guest name (separate profiles query — no direct FK), trip name, date, amount, status badge, manage link
- `src/app/admin/bookings/[id]/page.tsx` — booking detail: `BookingStatusChanger`, guest info, trip info, full booking breakdown
- `src/components/admin/AdminNav.tsx` — client nav with `usePathname()` for active sidebar state; links to Dashboard, Trips, Bookings
- `src/components/admin/AdminSignOut.tsx` — client sign-out button
- `src/components/admin/AdminTripRow.tsx` — client component: active toggle with instant DB update
- `src/components/admin/BookingStatusChanger.tsx` — status transition buttons per current status + admin notes textarea; updates `bookings` table
- `src/components/admin/ImageUpload.tsx` — drag-drop + click upload; 5MB limit; preview + clear; uploads to Supabase Storage bucket
- `src/components/admin/TripForm.tsx` — full create/edit form (7 sections): Basic Info, Pricing, Location + live Map preview, Media (2× ImageUpload), Content (chip lists), Date Slots, Itinerary builder; upserts `trips` + `trip_dates` + `trip_itinerary`

---

### 9. `feat(coupons)` — Per-trip coupon codes: DB migration, admin manager, trip edit integration
**Scope:** Coupon system  
**Files:**
- `supabase/migrations/006_coupon_codes.sql` — `coupon_codes` table (code, discount_type, discount_value, max_uses, uses_count, is_active, expires_at); RLS: admin full CRUD, authenticated users can read active codes; trigger `handle_coupon_used` auto-increments `uses_count` on booking insert
- `src/components/admin/CouponCodeManager.tsx` — admin UI per trip: lists existing codes with usage stats + status pills (Active / Exhausted / Expired); add form (code, type %, fixed INR, max uses, expiry); toggle active/inactive; delete; `refreshKey` pattern for re-fetch
- `src/app/admin/trips/[id]/edit/page.tsx` — added `CouponCodeManager` section below `TripForm` for managing trip-specific coupons

---

### 10. `chore(tracking)` — Add commit log, update backend plan
**Scope:** Internal tracking  
**Files:**
- `.claude/commit-log.md` — this file; records all commits from backend phase onward with scope, description, and key files
- `.claude/plan.md` — updated phase completion status

---

## Running Total
| # | Commit | Scope |
|---|--------|-------|
| 1 | chore(infra) | Supabase setup |
| 2 | feat(auth) | OTP auth + onboarding |
| 3 | feat(data) | DB helpers |
| 4 | feat(navbar) | Auth-aware nav |
| 5 | feat(public) | Public pages from DB |
| 6 | feat(wishlist) | Wishlist to Supabase |
| 7 | feat(bookings) | Booking flow + coupon sidebar |
| 8 | feat(admin) | Admin panel |
| 9 | feat(coupons) | Coupon system |
| 10 | chore(tracking) | Commit log |
