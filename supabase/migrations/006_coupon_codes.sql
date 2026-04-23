-- ============================================================
-- NOMAD LANES — Coupon Codes
-- Migration: 006_coupon_codes.sql
-- ============================================================

create table public.coupon_codes (
  id             uuid        primary key default gen_random_uuid(),
  trip_id        uuid        not null references public.trips(id) on delete cascade,
  code           text        not null,
  discount_type  text        not null check (discount_type in ('percentage', 'fixed')),
  discount_value numeric     not null check (discount_value > 0),
  max_uses       int         null,       -- null = unlimited
  uses_count     int         not null default 0,
  is_active      boolean     not null default true,
  expires_at     timestamptz null,
  created_at     timestamptz not null default now(),
  constraint coupon_trip_code_unique unique (trip_id, code)
);

alter table public.coupon_codes enable row level security;

-- Admin: full CRUD
create policy "coupon_admin_all" on public.coupon_codes
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Authenticated users: read active coupons to validate before booking
create policy "coupon_user_validate" on public.coupon_codes
  for select to authenticated
  using (is_active = true);

-- ── Trigger: auto-increment uses_count on booking insert ──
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
