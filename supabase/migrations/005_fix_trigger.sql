-- ============================================================
-- NOMAD LANES — Fix handle_new_user trigger
-- Migration: 005_fix_trigger.sql
-- Run in Supabase SQL Editor if getting "database error saving new user"
-- ============================================================

-- Drop and recreate the trigger function with explicit schema + error handling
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

-- Recreate trigger (drop first to avoid duplicates)
drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
