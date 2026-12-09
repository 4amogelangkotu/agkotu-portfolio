-- Replies sent from the admin panel. Written only by the `reply` edge function (service role);
-- admins can read them, so each message shows its reply history.

alter table public.contact_messages add column replied_at timestamptz;

create table public.contact_replies (
  id          uuid primary key default gen_random_uuid(),
  message_id  uuid not null references public.contact_messages (id) on delete cascade,
  created_at  timestamptz not null default now(),
  subject     text not null check (char_length(subject) between 1 and 200),
  body        text not null check (char_length(body) between 1 and 10000)
);

create index contact_replies_message_id_idx on public.contact_replies (message_id, created_at);

alter table public.contact_replies enable row level security;

revoke all on public.contact_replies from anon, authenticated;
grant select on public.contact_replies to authenticated;

create policy "Admins can read replies"
  on public.contact_replies for select
  to authenticated
  using ((select public.is_admin()));

-- The reply function reads the original message, records the reply and stamps replied_at
grant select, insert on public.contact_replies to service_role;
grant update (replied_at) on public.contact_messages to service_role;
