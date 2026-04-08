-- Dharmik V1 Database Schema
-- Run this in the Supabase SQL Editor (https://supabase.com/dashboard/project/tlqvivmurdhyhjnmmjhs/sql)

-- ==========================================
-- 1. PROFILES — user preferences
-- ==========================================
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  device_id text unique not null,  -- anonymous device fingerprint for V1 (no auth)
  religion text not null default 'hindu',
  community text not null default 'general',
  city text not null default 'Jaipur',
  state text not null default 'Rajasthan',
  language text not null default 'hi',
  is_onboarded boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ==========================================
-- 2. BOOKMARKS — saved items
-- ==========================================
create table if not exists public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  device_id text not null,
  item_id text not null,
  item_type text not null,  -- 'aarti', 'chalisa', 'mantra', 'katha', 'festival'
  created_at timestamptz not null default now(),
  unique(device_id, item_id, item_type)
);

-- ==========================================
-- 3. STREAKS — daily engagement tracking
-- ==========================================
create table if not exists public.streaks (
  id uuid primary key default gen_random_uuid(),
  device_id text unique not null,
  current_streak int not null default 0,
  longest_streak int not null default 0,
  total_days int not null default 0,
  last_visit date not null default current_date,
  created_at timestamptz not null default now()
);

-- ==========================================
-- 4. NOTIFICATION_PREFERENCES
-- ==========================================
create table if not exists public.notification_preferences (
  id uuid primary key default gen_random_uuid(),
  device_id text unique not null,
  daily_panchang boolean not null default true,
  festival_reminder boolean not null default true,
  vrat_reminder boolean not null default true,
  morning_mantra boolean not null default false,
  evening_aarti boolean not null default false,
  created_at timestamptz not null default now()
);

-- ==========================================
-- 5. SAMAGRI_CHECKLIST — per-festival item tracking
-- ==========================================
create table if not exists public.samagri_checklist (
  id uuid primary key default gen_random_uuid(),
  device_id text not null,
  festival_id text not null,
  item_name text not null,
  is_checked boolean not null default false,
  created_at timestamptz not null default now(),
  unique(device_id, festival_id, item_name)
);

-- ==========================================
-- 6. SHARE_LOGS — track shares for analytics
-- ==========================================
create table if not exists public.share_logs (
  id uuid primary key default gen_random_uuid(),
  device_id text,
  content_type text not null,  -- 'blessing', 'aarti', 'mantra', 'festival'
  content_id text not null,
  share_platform text,  -- 'whatsapp', 'native', 'clipboard'
  created_at timestamptz not null default now()
);

-- ==========================================
-- Indexes
-- ==========================================
create index if not exists idx_bookmarks_device on public.bookmarks(device_id);
create index if not exists idx_samagri_device_festival on public.samagri_checklist(device_id, festival_id);
create index if not exists idx_share_logs_device on public.share_logs(device_id);
create index if not exists idx_share_logs_created on public.share_logs(created_at);

-- ==========================================
-- Row-Level Security (RLS)
-- For V1 we use device_id (anonymous). Enable RLS but allow all for now.
-- When auth is added later, policies will filter by auth.uid()
-- ==========================================
alter table public.profiles enable row level security;
alter table public.bookmarks enable row level security;
alter table public.streaks enable row level security;
alter table public.notification_preferences enable row level security;
alter table public.samagri_checklist enable row level security;
alter table public.share_logs enable row level security;

-- Permissive policies for V1 (anonymous access with anon key)
create policy "Allow all for profiles" on public.profiles for all using (true) with check (true);
create policy "Allow all for bookmarks" on public.bookmarks for all using (true) with check (true);
create policy "Allow all for streaks" on public.streaks for all using (true) with check (true);
create policy "Allow all for notification_preferences" on public.notification_preferences for all using (true) with check (true);
create policy "Allow all for samagri_checklist" on public.samagri_checklist for all using (true) with check (true);
create policy "Allow all for share_logs" on public.share_logs for all using (true) with check (true);

-- ==========================================
-- Updated_at trigger for profiles
-- ==========================================
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger on_profiles_updated
  before update on public.profiles
  for each row execute function public.handle_updated_at();
