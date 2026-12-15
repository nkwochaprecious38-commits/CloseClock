-- CloseClock schema. Run once in Supabase → SQL Editor. Safe to re-run.
create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text, job_title text,
  created_at timestamptz default now()
);
create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free','close','cash','billing')),
  status text not null default 'inactive',
  stripe_customer_id text, stripe_subscription_id text, current_period_end timestamptz,
  updated_at timestamptz default now()
);
-- A user may hold several module plans: one row per (user, plan)
create table if not exists public.entitlements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  plan text not null check (plan in ('close','cash','billing')),
  status text not null default 'active',
  stripe_customer_id text, stripe_subscription_id text, stripe_session_id text unique,
  current_period_end timestamptz, created_at timestamptz default now(),
  unique (user_id, plan)
);
create table if not exists public.usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind text not null, credits int not null default 1, meta jsonb default '{}', created_at timestamptz default now()
);
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null, body text, read boolean default false, created_at timestamptz default now()
);
create table if not exists public.close_periods (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null, period_end date, status text default 'open', created_at timestamptz default now()
);
create table if not exists public.close_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  period_id uuid references public.close_periods(id) on delete cascade,
  title text not null, category text default 'General', assignee text, due_date date,
  status text default 'todo' check (status in ('todo','in_progress','review','done','blocked')),
  notes text, created_at timestamptz default now(), completed_at timestamptz
);
create table if not exists public.task_comments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  task_id uuid not null references public.close_tasks(id) on delete cascade,
  body text not null, created_at timestamptz default now()
);
create table if not exists public.attachments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  entity text not null, entity_id uuid not null, path text not null, name text not null, size bigint,
  created_at timestamptz default now()
);
create table if not exists public.reconciliations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  period_id uuid references public.close_periods(id) on delete set null,
  account text not null, gl_balance numeric(18,2) not null default 0, support_balance numeric(18,2) not null default 0,
  status text default 'open', preparer text, notes text, created_at timestamptz default now()
);
create table if not exists public.recon_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  recon_id uuid not null references public.reconciliations(id) on delete cascade,
  description text not null, amount numeric(18,2) not null, side text not null default 'support' check (side in ('gl','support')),
  created_at timestamptz default now()
);
create table if not exists public.flux_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null, base_label text, compare_label text, threshold_pct numeric default 10, threshold_abs numeric default 5000,
  rows jsonb not null default '[]', created_at timestamptz default now()
);
create table if not exists public.monitor_rules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null, kind text not null check (kind in ('large_amount','duplicate','round_amount','weekend','missing_memo')),
  params jsonb default '{}', enabled boolean default true, created_at timestamptz default now()
);
create table if not exists public.monitor_runs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  source_name text, total_rows int, findings jsonb default '[]', created_at timestamptz default now()
);
create table if not exists public.cash_runs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null, date_window int default 3, bank_count int, gl_count int, matched int, match_rate numeric,
  result jsonb default '{}', created_at timestamptz default now()
);
create table if not exists public.contracts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  customer text not null, description text, total_amount numeric(18,2) not null, start_date date not null, months int not null check (months between 1 and 120),
  method text default 'straight_line', schedule jsonb default '[]', created_at timestamptz default now()
);
create table if not exists public.demo_requests (
  id uuid primary key default gen_random_uuid(),
  email text not null, name text, company text, message text, source text, created_at timestamptz default now()
);
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(), email text unique not null, created_at timestamptz default now()
);

-- ── Row Level Security ──
do $$
declare t text;
begin
  foreach t in array array['subscriptions','entitlements','usage_events','notifications','close_periods','close_tasks','task_comments','attachments','reconciliations','recon_items','flux_reports','monitor_rules','monitor_runs','cash_runs','contracts']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "own rows select" on public.%I', t);
    execute format('create policy "own rows select" on public.%I for select using (user_id = auth.uid())', t);
  end loop;
  -- user-writable tables (entitlements / subscriptions are written only by the verified Stripe webhook)
  foreach t in array array['notifications','close_periods','close_tasks','task_comments','attachments','reconciliations','recon_items','flux_reports','monitor_rules','monitor_runs','cash_runs','contracts']
  loop
    execute format('drop policy if exists "own rows insert" on public.%I', t);
    execute format('create policy "own rows insert" on public.%I for insert with check (user_id = auth.uid())', t);
    execute format('drop policy if exists "own rows update" on public.%I', t);
    execute format('create policy "own rows update" on public.%I for update using (user_id = auth.uid()) with check (user_id = auth.uid())', t);
    execute format('drop policy if exists "own rows delete" on public.%I', t);
    execute format('create policy "own rows delete" on public.%I for delete using (user_id = auth.uid())', t);
  end loop;
end $$;

-- usage_events: insert/select only. Users cannot edit or delete usage history.
drop policy if exists "own rows insert" on public.usage_events;
create policy "own rows insert" on public.usage_events for insert with check (user_id = auth.uid());

alter table public.profiles enable row level security;
drop policy if exists "profile select" on public.profiles; create policy "profile select" on public.profiles for select using (id = auth.uid());
drop policy if exists "profile update" on public.profiles; create policy "profile update" on public.profiles for update using (id = auth.uid());
drop policy if exists "profile insert" on public.profiles; create policy "profile insert" on public.profiles for insert with check (id = auth.uid());

alter table public.demo_requests enable row level security;
drop policy if exists "anyone can request demo" on public.demo_requests;
create policy "anyone can request demo" on public.demo_requests for insert to anon, authenticated with check (true);
alter table public.newsletter_subscribers enable row level security;
drop policy if exists "anyone can subscribe" on public.newsletter_subscribers;
create policy "anyone can subscribe" on public.newsletter_subscribers for insert to anon, authenticated with check (true);

-- New-user trigger: profile + free subscription row
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, company) values (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'company') on conflict do nothing;
  insert into public.subscriptions (user_id) values (new.id) on conflict do nothing;
  insert into public.notifications (user_id, title, body) values (new.id, 'Welcome to CloseClock', 'Create your first close period to get started.');
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- ── Storage: private bucket for close documents, scoped per user folder ──
insert into storage.buckets (id, name, public) values ('documents','documents', false) on conflict (id) do nothing;
drop policy if exists "docs read own" on storage.objects;
create policy "docs read own" on storage.objects for select using (bucket_id='documents' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "docs upload own" on storage.objects;
create policy "docs upload own" on storage.objects for insert with check (bucket_id='documents' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "docs delete own" on storage.objects;
create policy "docs delete own" on storage.objects for delete using (bucket_id='documents' and (storage.foldername(name))[1] = auth.uid()::text);
