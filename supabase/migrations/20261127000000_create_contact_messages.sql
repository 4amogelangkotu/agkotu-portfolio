-- Messages sent through the portfolio contact form.
-- Only the `contact` edge function (service role) writes here; the public site never
-- touches this table directly, so RLS is enabled with no policies for anon/authenticated.

create table public.contact_messages (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 1 and 100),
  email       text not null check (char_length(email) between 3 and 254),
  message     text not null check (char_length(message) between 10 and 5000),
  -- SHA-256 of the sender's IP plus a secret salt: enough for rate limiting, not reversible
  ip_hash     text,
  user_agent  text
);

alter table public.contact_messages enable row level security;

revoke all on public.contact_messages from anon, authenticated;

-- The edge function uses the service role: it only needs to count recent messages and insert
grant select, insert on public.contact_messages to service_role;

-- Supports the per-sender rate-limit lookup in the edge function
create index contact_messages_ip_hash_created_at_idx
  on public.contact_messages (ip_hash, created_at desc);
