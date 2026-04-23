-- ============================================================
-- NOMAD LANES — RLS Fix: infinite recursion in profiles policy
-- Migration: 004_fix_rls.sql
-- Run this in Supabase SQL Editor AFTER 002_rls.sql
-- ============================================================

-- Step 1: Create a security definer function that bypasses RLS
-- This lets admin policies check admin status without self-referencing profiles
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from profiles
    where id = auth.uid() and is_admin = true
  );
$$;

-- Step 2: Drop the self-referential profiles_admin_read policy
drop policy if exists "profiles_admin_read" on profiles;

-- Step 3: Re-create it using the security definer function (no recursion)
create policy "profiles_admin_read"
  on profiles for select
  using (is_admin());

-- Step 4: Drop and re-create all other admin policies to use is_admin()

-- trips
drop policy if exists "trips_admin_all" on trips;
create policy "trips_admin_all"
  on trips for all
  using (is_admin());

-- trip_dates
drop policy if exists "trip_dates_admin_all" on trip_dates;
create policy "trip_dates_admin_all"
  on trip_dates for all
  using (is_admin());

-- trip_itinerary
drop policy if exists "trip_itinerary_admin_all" on trip_itinerary;
create policy "trip_itinerary_admin_all"
  on trip_itinerary for all
  using (is_admin());

-- bookings
drop policy if exists "bookings_admin_all" on bookings;
create policy "bookings_admin_all"
  on bookings for all
  using (is_admin());
