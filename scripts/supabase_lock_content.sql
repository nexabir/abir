-- Lock the site tables so that only the admin account can write.
-- Run this in Supabase: SQL Editor -> New query -> paste this file -> Run.
-- It changes policies only. It does not change any data.
--
-- Why: today any signed-in user (including a new sign-up) can change
-- site_content and blogs, because the old policy allowed the whole
-- "authenticated" role. This script limits writes to nexabir@gmail.com.
--
-- After you run this script, also turn off new sign-ups in the Supabase
-- dashboard: Authentication -> Sign In / Providers -> turn off
-- "Allow new users to sign up" -> Save.

alter table public.site_content enable row level security;
alter table public.blogs enable row level security;

-- 1. Remove every old policy on these two tables.
do $$
declare p record;
begin
  for p in
    select tablename, policyname
    from pg_policies
    where schemaname = 'public'
      and tablename in ('site_content', 'blogs')
  loop
    execute format('drop policy %I on public.%I', p.policyname, p.tablename);
  end loop;
end $$;

-- 2. Anyone can read the site content and the blog posts.
create policy "public_read_site_content" on public.site_content
  for select to anon, authenticated
  using (true);

create policy "public_read_blogs" on public.blogs
  for select to anon, authenticated
  using (true);

-- 3. Only the admin account (nexabir@gmail.com) can insert, update or delete.
create policy "admin_write_site_content" on public.site_content
  for all to authenticated
  using ((auth.jwt() ->> 'email') = 'nexabir@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'nexabir@gmail.com');

create policy "admin_write_blogs" on public.blogs
  for all to authenticated
  using ((auth.jwt() ->> 'email') = 'nexabir@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'nexabir@gmail.com');
