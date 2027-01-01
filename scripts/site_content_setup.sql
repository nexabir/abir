-- Run once in the Supabase SQL editor (after supabase_lock_content.sql).
-- Creates the public "site-assets" bucket for the photo and CV uploads in the control panel.
-- Anyone can read the files; only the admin account can upload, replace or delete them.

insert into storage.buckets (id, name, public)
values ('site-assets', 'site-assets', true)
on conflict (id) do nothing;

drop policy if exists "site_assets_public_read" on storage.objects;
create policy "site_assets_public_read" on storage.objects
  for select using (bucket_id = 'site-assets');

drop policy if exists "site_assets_admin_write" on storage.objects;
create policy "site_assets_admin_write" on storage.objects
  for all to authenticated
  using (bucket_id = 'site-assets' and (auth.jwt() ->> 'email') = 'nexabir@gmail.com')
  with check (bucket_id = 'site-assets' and (auth.jwt() ->> 'email') = 'nexabir@gmail.com');
