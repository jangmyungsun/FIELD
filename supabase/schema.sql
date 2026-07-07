-- FIELD v1.0 service schema
-- Run this in Supabase SQL Editor.

create table if not exists public.field_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  date date not null,
  pace text default 'Normal',
  state jsonb default '{}'::jsonb,
  nourishment jsonb default '{}'::jsonb,
  body text[] default '{}',
  work jsonb default '{}'::jsonb,
  learning text[] default '{}',
  observation text default '',
  alignment text default '',
  tomorrow text[] default '{}',
  is_public boolean default false,
  published_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.field_logs enable row level security;

drop policy if exists "public reads public logs" on public.field_logs;
create policy "public reads public logs"
on public.field_logs for select
using (is_public = true);

drop policy if exists "owner reads own logs" on public.field_logs;
create policy "owner reads own logs"
on public.field_logs for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "owner inserts own logs" on public.field_logs;
create policy "owner inserts own logs"
on public.field_logs for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "owner updates own logs" on public.field_logs;
create policy "owner updates own logs"
on public.field_logs for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "owner deletes own logs" on public.field_logs;
create policy "owner deletes own logs"
on public.field_logs for delete
to authenticated
using (auth.uid() = user_id);

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  if new.is_public = true and (old.is_public is distinct from true) then
    new.published_at = now();
  end if;
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_field_logs_updated_at on public.field_logs;
create trigger set_field_logs_updated_at
before update on public.field_logs
for each row execute function public.set_updated_at();
