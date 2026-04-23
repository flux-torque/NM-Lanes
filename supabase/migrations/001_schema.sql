-- ============================================================
-- NOMAD LANES — SCHEMA
-- Migration: 001_schema.sql
-- Run this first in Supabase SQL Editor
-- ============================================================

-- ── profiles ────────────────────────────────────────────────
create table if not exists profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  first_name  text,
  last_name   text,
  city        text,
  avatar_url  text,
  is_admin    boolean default false,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

-- ── trips ───────────────────────────────────────────────────
create table if not exists trips (
  id                  uuid primary key default gen_random_uuid(),
  slug                text unique not null,
  title               text not null,
  destination         text,
  country             text,
  continent           text,
  duration            int,
  group_size_min      int,
  group_size_max      int,
  price_usd           numeric,
  price_inr           numeric,
  category            text,                          -- Adventure / Cultural / Beach / Mountain / City / Wildlife / Trek
  trip_type           text default 'trip',           -- 'trip' or 'trek'
  status              text default 'Available',      -- Available / Almost Full / Sold Out
  difficulty          text default 'Moderate',       -- Easy / Moderate / Challenging
  featured            boolean default false,
  is_active           boolean default true,
  description         text,
  short_description   text,
  highlights          text[],
  included            text[],
  excluded            text[],
  cover_image         text,                          -- Supabase Storage URL — card thumbnail
  hero_image          text,                          -- Supabase Storage URL — booking page big cover
  rating              numeric default 4.5,
  review_count        int default 0,
  departure_location  text,
  arrival_location    text,
  map_lat             numeric,
  map_lng             numeric,
  created_at          timestamptz default now()
);

-- ── trip_dates ───────────────────────────────────────────────
create table if not exists trip_dates (
  id              uuid primary key default gen_random_uuid(),
  trip_id         uuid references trips(id) on delete cascade,
  departure_date  date,
  return_date     date,
  label           text,
  slots_total     int,
  slots_left      int
);

-- ── trip_itinerary ───────────────────────────────────────────
create table if not exists trip_itinerary (
  id          uuid primary key default gen_random_uuid(),
  trip_id     uuid references trips(id) on delete cascade,
  day         int,
  title       text,
  description text,
  highlights  text[]
);

-- ── bookings ─────────────────────────────────────────────────
create table if not exists bookings (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid references auth.users(id) on delete cascade,
  trip_id          uuid references trips(id),
  trip_date_id     uuid references trip_dates(id),
  status           text default 'pending',  -- pending / payment_confirmed / confirmed / completed / cancelled / rejected
  member_count     int default 1,
  room_type        text,
  price_per_person numeric,
  total_price      numeric,
  pickup_label     text,
  drop_label       text,
  coupon_code      text,
  discount_amount  numeric default 0,
  notes            text,
  admin_notes      text,
  booked_at        timestamptz default now(),
  updated_at       timestamptz default now()
);

-- ── wishlist ─────────────────────────────────────────────────
create table if not exists wishlist (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid references auth.users(id) on delete cascade,
  trip_id    uuid references trips(id) on delete cascade,
  created_at timestamptz default now(),
  unique(user_id, trip_id)
);

-- ── updated_at trigger (profiles + bookings) ─────────────────
create or replace function handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger profiles_updated_at
  before update on profiles
  for each row execute function handle_updated_at();

create trigger bookings_updated_at
  before update on bookings
  for each row execute function handle_updated_at();

-- ── auto-create profile on signup ────────────────────────────
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into profiles (id)
  values (new.id)
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();
