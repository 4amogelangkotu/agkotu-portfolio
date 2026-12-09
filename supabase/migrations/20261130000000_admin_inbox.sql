-- Admin inbox: lets signed-in admins read, mark and delete contact messages.
-- Access is decided here in the database (RLS), not in the website code.

alter table public.contact_messages add column read_at timestamptz;

-- Accounts allowed to use the admin panel. Add rows manually (see README).
create table public.admins (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  created_at  timestamptz not null default now()
);

alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

-- True when the current user is listed in public.admins.
-- SECURITY DEFINER so policies can check the table without granting clients access to it.
create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- Signed-in users may only reach rows the policies below allow, and may only change read_at.
grant select, delete on public.contact_messages to authenticated;
grant update (read_at) on public.contact_messages to authenticated;

create policy "Admins can read messages"
  on public.contact_messages for select
  to authenticated
  using ((select public.is_admin()));

create policy "Admins can mark messages read"
  on public.contact_messages for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

create policy "Admins can delete messages"
  on public.contact_messages for delete
  to authenticated
  using ((select public.is_admin()));
