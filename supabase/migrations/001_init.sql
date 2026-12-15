-- CloseClock schema. Run once in Supabase → SQL Editor. Safe to re-run.
create extension if not exists "pgcrypto";

create table if not exists public.cc_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text, job_title text,
  created_at timestamptz default now()
);
-- A user may hold several module plans: one row per (user, plan)
create table if not exists public.cc_entitlements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  plan text not null check (plan in ('close','cash','billing')),
  status text not null default 'active',
  stripe_customer_id text, stripe_subscription_id text, stripe_session_id text unique,
  current_period_end timestamptz, created_at timestamptz default now(),
  unique (user_id, plan)
);
create table if not exists public.cc_usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind text not null, credits int not null default 1, meta jsonb default '{}', created_at timestamptz default now()
);
create table if not exists public.cc_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null, body text, read boolean default false, created_at timestamptz default now()
);
create table if not exists public.cc_close_periods (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null, period_end date, status text default 'open', created_at timestamptz default now()
);
create table if not exists public.cc_close_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  period_id uuid references public.cc_close_periods(id) on delete cascade,
  title text not null, category text default 'General', assignee text, due_date date,
  status text default 'todo' check (status in ('todo','in_progress','review','done','blocked')),
  notes text, created_at timestamptz default now(), completed_at timestamptz
);
create table if not exists public.cc_task_comments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  task_id uuid not null references public.cc_close_tasks(id) on delete cascade,
  body text not null, created_at timestamptz default now()
);
create table if not exists public.cc_attachments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  entity text not null, entity_id uuid not null, path text not null, name text not null, size bigint,
  created_at timestamptz default now()
);
create table if not exists public.cc_reconciliations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  period_id uuid references public.cc_close_periods(id) on delete set null,
  account text not null, gl_balance numeric(18,2) not null default 0, support_balance numeric(18,2) not null default 0,
  status text default 'open', preparer text, notes text, created_at timestamptz default now()
);
create table if not exists public.cc_recon_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  recon_id uuid not null references public.cc_reconciliations(id) on delete cascade,
  description text not null, amount numeric(18,2) not null, side text not null default 'support' check (side in ('gl','support')),
  created_at timestamptz default now()
);
create table if not exists public.cc_flux_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null, base_label text, compare_label text, threshold_pct numeric default 10, threshold_abs numeric default 5000,
  rows jsonb not null default '[]', created_at timestamptz default now()
);
create table if not exists public.cc_monitor_rules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null, kind text not null check (kind in ('large_amount','duplicate','round_amount','weekend','missing_memo')),
  params jsonb default '{}', enabled boolean default true, created_at timestamptz default now()
);
create table if not exists public.cc_monitor_runs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  source_name text, total_rows int, findings jsonb default '[]', created_at timestamptz default now()
);
create table if not exists public.cc_cash_runs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null, date_window int default 3, bank_count int, gl_count int, matched int, match_rate numeric,
  result jsonb default '{}', created_at timestamptz default now()
);
create table if not exists public.cc_contracts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  customer text not null, description text, total_amount numeric(18,2) not null, start_date date not null, months int not null check (months between 1 and 120),
  method text default 'straight_line', schedule jsonb default '[]', created_at timestamptz default now()
);
create table if not exists public.cc_demo_requests (
  id uuid primary key default gen_random_uuid(),
  email text not null, name text, company text, message text, source text, created_at timestamptz default now()
);
create table if not exists public.cc_newsletter_subscribers (
  id uuid primary key default gen_random_uuid(), email text unique not null, created_at timestamptz default now()
);

-- ── Row Level Security ──
do $$
declare t text;
begin
  foreach t in array array['cc_entitlements','cc_usage_events','cc_notifications','cc_close_periods','cc_close_tasks','cc_task_comments','cc_attachments','cc_reconciliations','cc_recon_items','cc_flux_reports','cc_monitor_rules','cc_monitor_runs','cc_cash_runs','cc_contracts']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "own rows select" on public.%I', t);
    execute format('create policy "own rows select" on public.%I for select using (user_id = auth.uid())', t);
  end loop;
  -- user-writable tables (entitlements / subscriptions are written only by the verified Stripe webhook)
  foreach t in array array['cc_notifications','cc_close_periods','cc_close_tasks','cc_task_comments','cc_attachments','cc_reconciliations','cc_recon_items','cc_flux_reports','cc_monitor_rules','cc_monitor_runs','cc_cash_runs','cc_contracts']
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
drop policy if exists "own rows insert" on public.cc_usage_events;
create policy "own rows insert" on public.cc_usage_events for insert with check (user_id = auth.uid());

alter table public.cc_profiles enable row level security;
drop policy if exists "cc profile select" on public.cc_profiles; create policy "cc profile select" on public.cc_profiles for select using (id = auth.uid());
drop policy if exists "cc profile update" on public.cc_profiles; create policy "cc profile update" on public.cc_profiles for update using (id = auth.uid());
drop policy if exists "cc profile insert" on public.cc_profiles; create policy "cc profile insert" on public.cc_profiles for insert with check (id = auth.uid());

alter table public.cc_demo_requests enable row level security;
drop policy if exists "cc anyone can request demo" on public.cc_demo_requests;
create policy "cc anyone can request demo" on public.cc_demo_requests for insert to anon, authenticated with check (true);
alter table public.cc_newsletter_subscribers enable row level security;
drop policy if exists "cc anyone can subscribe" on public.cc_newsletter_subscribers;
create policy "cc anyone can subscribe" on public.cc_newsletter_subscribers for insert to anon, authenticated with check (true);

-- New-user trigger: profile + welcome notification
create or replace function public.cc_handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.cc_profiles (id, email, full_name, company) values (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'company') on conflict do nothing;
  insert into public.cc_notifications (user_id, title, body) values (new.id, 'Welcome to CloseClock', 'Create your first close period to get started.');
  return new;
end $$;
drop trigger if exists cc_on_auth_user_created on auth.users;
create trigger cc_on_auth_user_created after insert on auth.users for each row execute function public.cc_handle_new_user();

-- ── Storage: private bucket for close documents, scoped per user folder ──
insert into storage.buckets (id, name, public) values ('cc_documents','cc_documents', false) on conflict (id) do nothing;
drop policy if exists "cc docs read own" on storage.objects;
create policy "cc docs read own" on storage.objects for select using (bucket_id='cc_documents' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "cc docs upload own" on storage.objects;
create policy "cc docs upload own" on storage.objects for insert with check (bucket_id='cc_documents' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "cc docs delete own" on storage.objects;
create policy "cc docs delete own" on storage.objects for delete using (bucket_id='cc_documents' and (storage.foldername(name))[1] = auth.uid()::text);

-- ── Table privileges for the API roles (RLS above still restricts every row) ──
grant usage on schema public to anon, authenticated, service_role;
grant select on public.cc_entitlements, public.cc_usage_events to authenticated;
grant insert on public.cc_usage_events to authenticated;
grant select, insert, update, delete on
  public.cc_notifications, public.cc_close_periods, public.cc_close_tasks, public.cc_task_comments, public.cc_attachments,
  public.cc_reconciliations, public.cc_recon_items, public.cc_flux_reports, public.cc_monitor_rules, public.cc_monitor_runs,
  public.cc_cash_runs, public.cc_contracts to authenticated;
grant select, insert, update on public.cc_profiles to authenticated;
grant insert on public.cc_demo_requests, public.cc_newsletter_subscribers to anon, authenticated;
grant all on all tables in schema public to service_role;
