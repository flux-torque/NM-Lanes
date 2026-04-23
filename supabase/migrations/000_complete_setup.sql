-- ============================================================
-- NOMAD LANES — COMPLETE SETUP (single-file version)
-- Run this in a fresh Supabase project SQL Editor instead of
-- running migrations 001–006 individually.
-- Last updated: 2026-04-23
-- ============================================================

-- ════════════════════════════════════════════════════════════
-- SECTION 1 — TABLES
-- ════════════════════════════════════════════════════════════

-- ── profiles ────────────────────────────────────────────────
create table if not exists public.profiles (
  id          uuid        primary key references auth.users(id) on delete cascade,
  first_name  text,
  last_name   text,
  city        text,
  avatar_url  text,
  is_admin    boolean     not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ── trips ────────────────────────────────────────────────────
create table if not exists public.trips (
  id                  uuid        primary key default gen_random_uuid(),
  slug                text        unique not null,
  title               text        not null,
  destination         text,
  country             text,
  continent           text,
  duration            int,
  group_size_min      int,
  group_size_max      int,
  price_usd           numeric,
  price_inr           numeric,
  category            text,
  trip_type           text        not null default 'trip',     -- 'trip' | 'trek'
  status              text        not null default 'Available',-- Available | Almost Full | Sold Out
  difficulty          text        not null default 'Moderate', -- Easy | Moderate | Challenging
  featured            boolean     not null default false,
  is_active           boolean     not null default true,
  description         text,
  short_description   text,
  highlights          text[],
  included            text[],
  excluded            text[],
  cover_image         text,
  hero_image          text,
  rating              numeric     default 4.5,
  review_count        int         default 0,
  departure_location  text,
  arrival_location    text,
  map_lat             numeric,
  map_lng             numeric,
  created_at          timestamptz not null default now()
);

-- ── trip_dates ───────────────────────────────────────────────
create table if not exists public.trip_dates (
  id              uuid    primary key default gen_random_uuid(),
  trip_id         uuid    not null references public.trips(id) on delete cascade,
  departure_date  date,
  return_date     date,
  label           text,
  slots_total     int,
  slots_left      int
);

-- ── trip_itinerary ───────────────────────────────────────────
create table if not exists public.trip_itinerary (
  id          uuid    primary key default gen_random_uuid(),
  trip_id     uuid    not null references public.trips(id) on delete cascade,
  day         int,
  title       text,
  description text,
  highlights  text[]
);

-- ── bookings ─────────────────────────────────────────────────
create table if not exists public.bookings (
  id               uuid        primary key default gen_random_uuid(),
  user_id          uuid        not null references auth.users(id) on delete cascade,
  trip_id          uuid        not null references public.trips(id),
  trip_date_id     uuid        references public.trip_dates(id),
  status           text        not null default 'pending',
  member_count     int         not null default 1,
  room_type        text,
  price_per_person numeric,
  total_price      numeric,
  pickup_label     text,
  drop_label       text,
  coupon_code      text,
  discount_amount  numeric     default 0,
  notes            text,
  admin_notes      text,
  booked_at        timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

-- ── wishlist ─────────────────────────────────────────────────
create table if not exists public.wishlist (
  id         uuid        primary key default gen_random_uuid(),
  user_id    uuid        not null references auth.users(id) on delete cascade,
  trip_id    uuid        not null references public.trips(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(user_id, trip_id)
);

-- ── coupon_codes ─────────────────────────────────────────────
create table if not exists public.coupon_codes (
  id             uuid        primary key default gen_random_uuid(),
  trip_id        uuid        not null references public.trips(id) on delete cascade,
  code           text        not null,
  discount_type  text        not null check (discount_type in ('percentage', 'fixed')),
  discount_value numeric     not null check (discount_value > 0),
  max_uses       int         null,
  uses_count     int         not null default 0,
  is_active      boolean     not null default true,
  expires_at     timestamptz null,
  created_at     timestamptz not null default now(),
  constraint coupon_trip_code_unique unique (trip_id, code)
);


-- ════════════════════════════════════════════════════════════
-- SECTION 2 — TRIGGERS (handle_updated_at, handle_new_user)
-- ════════════════════════════════════════════════════════════

-- ── updated_at ───────────────────────────────────────────────
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute function public.handle_updated_at();

create trigger bookings_updated_at
  before update on public.bookings
  for each row execute function public.handle_updated_at();

-- ── auto-create profile on new user signup ───────────────────
-- NOTE: uses explicit schema + set search_path + exception handler
-- to avoid "database error saving new user" on Supabase
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id)
  values (new.id)
  on conflict (id) do nothing;
  return new;
exception
  when others then
    -- Never block auth user creation even if profile insert fails
    return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ── auto-increment coupon uses_count on booking insert ───────
create or replace function public.handle_coupon_used()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.coupon_code is not null then
    update public.coupon_codes
    set uses_count = uses_count + 1
    where trip_id = new.trip_id
      and lower(code) = lower(new.coupon_code);
  end if;
  return new;
end;
$$;

create trigger on_booking_with_coupon
  after insert on public.bookings
  for each row execute function public.handle_coupon_used();


-- ════════════════════════════════════════════════════════════
-- SECTION 3 — is_admin() FUNCTION (must come before RLS)
-- ════════════════════════════════════════════════════════════

create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and is_admin = true
  );
$$;


-- ════════════════════════════════════════════════════════════
-- SECTION 4 — ROW LEVEL SECURITY
-- ════════════════════════════════════════════════════════════

alter table public.profiles        enable row level security;
alter table public.trips           enable row level security;
alter table public.trip_dates      enable row level security;
alter table public.trip_itinerary  enable row level security;
alter table public.bookings        enable row level security;
alter table public.wishlist        enable row level security;
alter table public.coupon_codes    enable row level security;

-- ── profiles ─────────────────────────────────────────────────
create policy "profiles_own_all" on public.profiles
  for all
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "profiles_admin_read" on public.profiles
  for select
  using (public.is_admin());

-- ── trips ─────────────────────────────────────────────────────
create policy "trips_public_read" on public.trips
  for select
  using (is_active = true);

create policy "trips_admin_all" on public.trips
  for all
  using (public.is_admin())
  with check (public.is_admin());

-- ── trip_dates ────────────────────────────────────────────────
create policy "trip_dates_public_read" on public.trip_dates
  for select
  using (true);

create policy "trip_dates_admin_all" on public.trip_dates
  for all
  using (public.is_admin())
  with check (public.is_admin());

-- ── trip_itinerary ────────────────────────────────────────────
create policy "trip_itinerary_public_read" on public.trip_itinerary
  for select
  using (true);

create policy "trip_itinerary_admin_all" on public.trip_itinerary
  for all
  using (public.is_admin())
  with check (public.is_admin());

-- ── bookings ──────────────────────────────────────────────────
create policy "bookings_own_read" on public.bookings
  for select
  using (auth.uid() = user_id);

create policy "bookings_own_insert" on public.bookings
  for insert
  with check (auth.uid() = user_id);

create policy "bookings_admin_all" on public.bookings
  for all
  using (public.is_admin())
  with check (public.is_admin());

-- ── wishlist ──────────────────────────────────────────────────
create policy "wishlist_own_all" on public.wishlist
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ── coupon_codes ──────────────────────────────────────────────
create policy "coupon_admin_all" on public.coupon_codes
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "coupon_user_validate" on public.coupon_codes
  for select to authenticated
  using (is_active = true);


-- ════════════════════════════════════════════════════════════
-- SECTION 5 — STORAGE BUCKETS + POLICIES
-- ════════════════════════════════════════════════════════════

insert into storage.buckets (id, name, public)
values
  ('trip-images',    'trip-images',    true),
  ('avatars',        'avatars',        true),
  ('preset-avatars', 'preset-avatars', true)
on conflict (id) do nothing;

-- trip-images: public read, admin write
create policy "trip_images_public_read" on storage.objects
  for select using (bucket_id = 'trip-images');

create policy "trip_images_admin_insert" on storage.objects
  for insert with check (bucket_id = 'trip-images' and public.is_admin());

create policy "trip_images_admin_update" on storage.objects
  for update using (bucket_id = 'trip-images' and public.is_admin());

create policy "trip_images_admin_delete" on storage.objects
  for delete using (bucket_id = 'trip-images' and public.is_admin());

-- avatars: public read, authenticated user uploads to own folder
create policy "avatars_public_read" on storage.objects
  for select using (bucket_id = 'avatars');

create policy "avatars_auth_insert" on storage.objects
  for insert with check (
    bucket_id = 'avatars'
    and auth.uid() is not null
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "avatars_auth_update" on storage.objects
  for update using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "avatars_auth_delete" on storage.objects
  for delete using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- preset-avatars: public read, admin upload
create policy "preset_avatars_public_read" on storage.objects
  for select using (bucket_id = 'preset-avatars');

create policy "preset_avatars_admin_insert" on storage.objects
  for insert with check (bucket_id = 'preset-avatars' and public.is_admin());


-- ════════════════════════════════════════════════════════════
-- DONE — manual steps still required:
-- 1. Auth → Providers → Email: disable "Confirm email", enable OTP
-- 2. Auth → URL Configuration: set Site URL + redirect URLs
-- 3. Storage → preset-avatars: upload avatar-01.svg … avatar-10.svg
-- 4. After first login: UPDATE profiles SET is_admin = true WHERE id = '<your-uuid>';
-- ════════════════════════════════════════════════════════════
