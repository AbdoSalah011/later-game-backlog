-- LATER — Supabase schema
-- Run this in the Supabase SQL Editor for a new project.

create table if not exists public.library_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  game_id integer not null,
  status text not null check (status in ('backlog', 'played')),
  added_at timestamptz not null default now(),
  played_at timestamptz,
  unique (user_id, game_id)
);

alter table public.library_entries enable row level security;

create policy "Users can view their own library entries"
  on public.library_entries for select
  using (auth.uid() = user_id);

create policy "Users can insert their own library entries"
  on public.library_entries for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own library entries"
  on public.library_entries for update
  using (auth.uid() = user_id);

create policy "Users can delete their own library entries"
  on public.library_entries for delete
  using (auth.uid() = user_id);

create index if not exists library_entries_user_status_idx
  on public.library_entries (user_id, status, added_at desc);
