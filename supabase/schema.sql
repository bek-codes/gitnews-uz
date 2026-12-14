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
