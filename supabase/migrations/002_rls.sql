-- ============================================================
-- NOMAD LANES — ROW LEVEL SECURITY
-- Migration: 002_rls.sql
-- Run this second in Supabase SQL Editor
-- ============================================================

-- ── Enable RLS on all tables ─────────────────────────────────
alter table profiles        enable row level security;
alter table trips           enable row level security;
alter table trip_dates      enable row level security;
alter table trip_itinerary  enable row level security;
alter table bookings        enable row level security;
alter table wishlist        enable row level security;

-- ── profiles ─────────────────────────────────────────────────
-- User can read and write their own profile
create policy "profiles_own_all"
  on profiles for all
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Admin can read all profiles (for booking management)
create policy "profiles_admin_read"
  on profiles for select
  using (
    exists (
      select 1 from profiles
      where id = auth.uid() and is_admin = true
    )
  );

-- ── trips ─────────────────────────────────────────────────────
-- Anyone (including unauthenticated) can read active trips
create policy "trips_public_read"
  on trips for select
  using (is_active = true);

-- Admin has full access to all trips (including inactive)
create policy "trips_admin_all"
  on trips for all
  using (
    exists (
      select 1 from profiles
      where id = auth.uid() and is_admin = true
    )
  );

-- ── trip_dates ────────────────────────────────────────────────
-- Anyone can read trip dates
create policy "trip_dates_public_read"
  on trip_dates for select
  using (true);

-- Admin full access
create policy "trip_dates_admin_all"
  on trip_dates for all
  using (
    exists (
      select 1 from profiles
      where id = auth.uid() and is_admin = true
    )
  );

-- ── trip_itinerary ────────────────────────────────────────────
-- Anyone can read itineraries
create policy "trip_itinerary_public_read"
  on trip_itinerary for select
  using (true);

-- Admin full access
create policy "trip_itinerary_admin_all"
  on trip_itinerary for all
  using (
    exists (
      select 1 from profiles
      where id = auth.uid() and is_admin = true
    )
  );

-- ── bookings ──────────────────────────────────────────────────
-- User can read their own bookings
create policy "bookings_own_read"
  on bookings for select
  using (auth.uid() = user_id);

-- User can create their own bookings
create policy "bookings_own_insert"
  on bookings for insert
  with check (auth.uid() = user_id);

-- Admin full access to all bookings
create policy "bookings_admin_all"
  on bookings for all
  using (
    exists (
      select 1 from profiles
      where id = auth.uid() and is_admin = true
    )
  );

-- ── wishlist ──────────────────────────────────────────────────
-- User can manage their own wishlist
create policy "wishlist_own_all"
  on wishlist for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
