-- Alongside: notifications and reminders. Safe to run more than once.
create extension if not exists pg_net;
create extension if not exists pg_cron;

-- each phone that has turned notifications on
create table if not exists public.push_subs(
  endpoint text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  p256dh text not null,
  auth text not null,
  created_at timestamptz not null default now(),
  primary key (endpoint, user_id)
);
alter table public.push_subs enable row level security;
drop policy if exists "own push subs" on public.push_subs;
create policy "own push subs" on public.push_subs for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- reminders: kind = custom | checkin | milestones
create table if not exists public.reminders(
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null default 'custom',
  label text,
  at_time text,
  days text not null default '0123456',
  tz text not null default 'Europe/London',
  enabled boolean not null default true,
  last_sent_on date,
  created_at timestamptz not null default now()
);
alter table public.reminders enable row level security;
drop policy if exists "own reminders" on public.reminders;
create policy "own reminders" on public.reminders for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- server-only tables (no policies, so the app can never read them)
create table if not exists public.app_secrets(name text primary key, value text not null);
alter table public.app_secrets enable row level security;
create table if not exists public.notif_log(key text primary key, at timestamptz not null default now());
alter table public.notif_log enable row level security;

-- new message -> tell the other person's phone
create or replace function public.alongside_message_push() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  perform net.http_post(
    url := 'https://vybakmhtzbvaiplfpwxz.supabase.co/functions/v1/push',
    body := jsonb_build_object('type', 'message', 'id', new.id),
    headers := '{"Content-Type":"application/json"}'::jsonb
  );
  return new;
end $$;
drop trigger if exists alongside_message_push on public.messages;
create trigger alongside_message_push after insert on public.messages
  for each row execute function public.alongside_message_push();

-- every minute: send any reminders that are due
select cron.unschedule('alongside-tick') where exists (select 1 from cron.job where jobname = 'alongside-tick');
select cron.schedule('alongside-tick', '* * * * *', $job$
  select net.http_post(
    url := 'https://vybakmhtzbvaiplfpwxz.supabase.co/functions/v1/push',
    body := '{"type":"tick"}'::jsonb,
    headers := '{"Content-Type":"application/json"}'::jsonb
  );
$job$);

-- tidy the log once a day
select cron.unschedule('alongside-tidy') where exists (select 1 from cron.job where jobname = 'alongside-tidy');
select cron.schedule('alongside-tidy', '17 3 * * *', $job$
  delete from public.notif_log where at < now() - interval '30 days' and key like 'msg:%';
$job$);

-- this project needs explicit permissions for new tables
grant usage on schema public to service_role, authenticated;
grant select, insert, update, delete on public.push_subs, public.reminders to authenticated;
grant all on public.push_subs, public.reminders, public.app_secrets, public.notif_log to service_role;
grant select on public.messages, public.profiles, public.counters to service_role;

-- a phone belongs to one person: whoever turned notifications on there last
create or replace function public.alongside_claim_endpoint() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  delete from public.push_subs where endpoint = new.endpoint and user_id <> new.user_id;
  return new;
end $$;
drop trigger if exists alongside_claim_endpoint on public.push_subs;
create trigger alongside_claim_endpoint before insert or update on public.push_subs
  for each row execute function public.alongside_claim_endpoint();

-- Read receipts (seen ticks)
alter table public.profiles add column if not exists last_read timestamptz;
drop policy if exists "alongside update own last_read" on public.profiles;
create policy "alongside update own last_read" on public.profiles for update
  using (auth.uid() = id) with check (auth.uid() = id);
grant update (last_read) on public.profiles to authenticated;
grant select (last_read) on public.profiles to authenticated;
do $$ begin
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='profiles') then
    alter publication supabase_realtime add table public.profiles;
  end if;
end $$;
