-- ============================================================
-- GitHub Yangiliklari — Supabase (PostgreSQL) sxemasi
-- Bu faylni Supabase SQL Editor'da bir marta ishga tushiring.
-- ============================================================

create extension if not exists "pgcrypto";

create table if not exists public.repos (
  id uuid primary key default gen_random_uuid(),
  repo_full_name text unique not null,
  github_url text not null,
  title_uz text not null,
  summary_uz text not null,
  why_useful_uz text not null,
  language text,
  stars integer not null default 0,
  tags text[] not null default '{}',
  trending_date date not null default current_date,
  created_at timestamptz not null default now()
);

-- Lenta uchun tez saralash indekslari
create index if not exists repos_created_at_idx
  on public.repos (created_at desc);

create index if not exists repos_trending_date_idx
  on public.repos (trending_date desc);

-- Teglar bo'yicha filtrlashni tezlashtirish
create index if not exists repos_tags_idx
  on public.repos using gin (tags);

-- Xavfsizlik: jadval faqat o'qish uchun ochiq.
alter table public.repos enable row level security;

drop policy if exists "Ommaviy o'qish (repos)" on public.repos;

create policy "Ommaviy o'qish (repos)"
  on public.repos
  for select
  to anon, authenticated
  using (true);

-- RLS siyosatidan tashqari, PostgREST uchun jadval huquqlari ham kerak.
grant usage on schema public to anon, authenticated;
grant select on table public.repos to anon, authenticated;

-- Ommaviy foydalanuvchilarga yozishni butunlay taqiqlash (himoya qatlami).
revoke insert, update, delete on table public.repos from anon, authenticated;

-- Kunlik yig'uvchi service_role orqali yozadi.
grant usage on schema public to service_role;
grant all privileges on table public.repos to service_role;

-- Eslatma: yozish (insert) faqat service_role kaliti orqali amalga oshiriladi.
-- Service role RLS'ni chetlab o'tadi, alohida insert policy kerak emas.

-- ============================================================
-- Foydalanuvchi xatcho'plari
-- Har bir foydalanuvchi faqat o'z yozuvlarini ko'radi va o'zgartiradi.
-- ============================================================

create table if not exists public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  repo_full_name text not null,
  created_at timestamptz not null default now(),
  unique (user_id, repo_full_name)
);

create index if not exists bookmarks_user_idx
  on public.bookmarks (user_id, created_at desc);

alter table public.bookmarks enable row level security;

revoke all on table public.bookmarks from anon, authenticated;
grant select, insert, delete on table public.bookmarks to authenticated;

drop policy if exists "O'z xatcho'plarini o'qish" on public.bookmarks;
create policy "O'z xatcho'plarini o'qish"
  on public.bookmarks
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "O'z xatcho'pini qo'shish" on public.bookmarks;
create policy "O'z xatcho'pini qo'shish"
  on public.bookmarks
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "O'z xatcho'pini o'chirish" on public.bookmarks;
create policy "O'z xatcho'pini o'chirish"
  on public.bookmarks
  for delete
  to authenticated
  using (auth.uid() = user_id);

-- ============================================================
-- Repo izohlari
-- Hammaga ochiq o'qiladi; yozish va o'chirish faqat egasiga.
-- ============================================================

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  author_name text not null,
  repo_full_name text not null,
  content text not null check (char_length(content) between 1 and 1000),
  created_at timestamptz not null default now()
);

create index if not exists comments_repo_idx
  on public.comments (repo_full_name, created_at desc);

alter table public.comments enable row level security;

grant usage on schema public to anon, authenticated;
grant select on table public.comments to anon, authenticated;
grant insert, delete on table public.comments to authenticated;

drop policy if exists "Izohlarni ommaviy o'qish" on public.comments;
create policy "Izohlarni ommaviy o'qish"
  on public.comments
  for select
  to anon, authenticated
  using (true);

drop policy if exists "O'z nomidan izoh yozish" on public.comments;
create policy "O'z nomidan izoh yozish"
  on public.comments
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "O'z izohini o'chirish" on public.comments;
create policy "O'z izohini o'chirish"
  on public.comments
  for delete
  to authenticated
  using (auth.uid() = user_id);
