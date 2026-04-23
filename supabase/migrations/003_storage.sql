-- ============================================================
-- NOMAD LANES — STORAGE BUCKETS + POLICIES
-- Migration: 003_storage.sql
-- Run this third in Supabase SQL Editor
-- ============================================================

-- ── Create buckets ────────────────────────────────────────────
insert into storage.buckets (id, name, public)
values
  ('trip-images',    'trip-images',    true),
  ('avatars',        'avatars',        true),
  ('preset-avatars', 'preset-avatars', true)
on conflict (id) do nothing;

-- ── trip-images: only admins can upload/delete ────────────────
create policy "trip_images_public_read"
  on storage.objects for select
  using (bucket_id = 'trip-images');

create policy "trip_images_admin_insert"
  on storage.objects for insert
  with check (
    bucket_id = 'trip-images'
    and exists (
      select 1 from profiles
      where id = auth.uid() and is_admin = true
    )
  );

create policy "trip_images_admin_update"
  on storage.objects for update
  using (
    bucket_id = 'trip-images'
    and exists (
      select 1 from profiles
      where id = auth.uid() and is_admin = true
    )
  );

create policy "trip_images_admin_delete"
  on storage.objects for delete
  using (
    bucket_id = 'trip-images'
    and exists (
      select 1 from profiles
      where id = auth.uid() and is_admin = true
    )
  );

-- ── avatars: authenticated users upload to own folder ─────────
create policy "avatars_public_read"
  on storage.objects for select
  using (bucket_id = 'avatars');

create policy "avatars_auth_insert"
  on storage.objects for insert
  with check (
    bucket_id = 'avatars'
    and auth.uid() is not null
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "avatars_auth_update"
  on storage.objects for update
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "avatars_auth_delete"
  on storage.objects for delete
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- ── preset-avatars: public read, admin upload ─────────────────
create policy "preset_avatars_public_read"
  on storage.objects for select
  using (bucket_id = 'preset-avatars');

create policy "preset_avatars_admin_insert"
  on storage.objects for insert
  with check (
    bucket_id = 'preset-avatars'
    and exists (
      select 1 from profiles
      where id = auth.uid() and is_admin = true
    )
  );
