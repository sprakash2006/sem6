-- =====================================================================
-- End-Sem Academy — initial database schema
-- Run once in Supabase → SQL Editor (or `supabase db push`).
-- Safe to re-run: every object is created with IF NOT EXISTS / OR REPLACE.
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1. Only @vit.edu addresses may create accounts (enforced server-side)
-- ---------------------------------------------------------------------
create or replace function public.enforce_vit_email()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.email is null or lower(new.email) !~ '^[^@\s]+@vit\.edu$' then
    raise exception 'Only @vit.edu email addresses can register'
      using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

drop trigger if exists enforce_vit_email on auth.users;
create trigger enforce_vit_email
  before insert or update of email on auth.users
  for each row execute function public.enforce_vit_email();

-- ---------------------------------------------------------------------
-- 2. Profiles (one row per student)
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id                uuid primary key references auth.users (id) on delete cascade,
  email             text not null unique check (lower(email) ~ '^[^@\s]+@vit\.edu$'),
  full_name         text not null default '',
  prn               text,
  branch            text,
  year              text,
  role              text not null default 'student' check (role in ('student', 'admin')),
  email_verified_at timestamptz,
  last_login_at     timestamptz,
  login_count       integer not null default 0,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

-- Create the profile from the sign-up form data.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, prn, branch, year, email_verified_at)
  values (
    new.id,
    lower(new.email),
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    nullif(new.raw_user_meta_data ->> 'prn', ''),
    nullif(new.raw_user_meta_data ->> 'branch', ''),
    nullif(new.raw_user_meta_data ->> 'year', ''),
    new.email_confirmed_at
  )
  on conflict (id) do nothing;

  insert into public.activity_logs (user_id, event, metadata)
  values (new.id, 'signup', jsonb_build_object('branch', new.raw_user_meta_data ->> 'branch', 'year', new.raw_user_meta_data ->> 'year'));
  return new;
end;
$$;

-- Record when the student confirms their email with the OTP.
create or replace function public.handle_user_confirmed()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.email_confirmed_at is not null and old.email_confirmed_at is null then
    update public.profiles set email_verified_at = new.email_confirmed_at, updated_at = now() where id = new.id;
  end if;
  return new;
end;
$$;

-- ---------------------------------------------------------------------
-- 3. Learning data
-- ---------------------------------------------------------------------
create table if not exists public.lecture_progress (
  user_id         uuid not null references public.profiles (id) on delete cascade,
  lecture_key     text not null,              -- "<module_id>:<youtube_video_id>"
  course_id       text not null,
  module_id       text not null,
  video_id        text not null,
  completed       boolean not null default false,
  completed_at    timestamptz,
  watch_seconds   integer not null default 0 check (watch_seconds >= 0),
  last_watched_at timestamptz,
  updated_at      timestamptz not null default now(),
  primary key (user_id, lecture_key)
);
create index if not exists lecture_progress_course_idx on public.lecture_progress (user_id, course_id);

create table if not exists public.course_state (
  user_id      uuid not null references public.profiles (id) on delete cascade,
  course_id    text not null,
  last_module  integer not null default 0,
  last_lecture integer not null default 0,
  updated_at   timestamptz not null default now(),
  primary key (user_id, course_id)
);

create table if not exists public.lecture_notes (
  user_id     uuid not null references public.profiles (id) on delete cascade,
  lecture_key text not null,
  course_id   text not null,
  module_id   text not null,
  video_id    text not null,
  body        text not null default '' check (char_length(body) <= 20000),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  primary key (user_id, lecture_key)
);

-- ---------------------------------------------------------------------
-- 4. Activity log — every action a student takes in the app
-- ---------------------------------------------------------------------
create table if not exists public.activity_logs (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references public.profiles (id) on delete cascade,
  event      text not null check (char_length(event) <= 64),
  course_id  text,
  module_id  text,
  video_id   text,
  path       text,
  metadata   jsonb not null default '{}'::jsonb,
  session_id text,
  user_agent text,
  created_at timestamptz not null default now()
);
create index if not exists activity_logs_user_time_idx on public.activity_logs (user_id, created_at desc);
create index if not exists activity_logs_time_idx on public.activity_logs (created_at desc);
create index if not exists activity_logs_event_idx on public.activity_logs (event);

-- Triggers on auth.users that depend on the tables above
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

drop trigger if exists on_auth_user_confirmed on auth.users;
create trigger on_auth_user_confirmed
  after update of email_confirmed_at on auth.users
  for each row execute function public.handle_user_confirmed();

-- ---------------------------------------------------------------------
-- 5. Helper functions called by the app
-- ---------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create or replace function public.record_login()
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.profiles
     set last_login_at = now(), login_count = login_count + 1, updated_at = now()
   where id = auth.uid();
end;
$$;

create or replace function public.add_watch_time(
  p_lecture_key text, p_course_id text, p_module_id text, p_video_id text, p_seconds integer
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is null or p_seconds is null or p_seconds <= 0 or p_seconds > 120 then
    return; -- the player reports at most 15 s at a time; ignore anything implausible
  end if;
  insert into public.lecture_progress (user_id, lecture_key, course_id, module_id, video_id, watch_seconds, last_watched_at)
  values (auth.uid(), p_lecture_key, p_course_id, p_module_id, p_video_id, p_seconds, now())
  on conflict (user_id, lecture_key) do update
    set watch_seconds = public.lecture_progress.watch_seconds + excluded.watch_seconds,
        last_watched_at = now(),
        updated_at = now();
end;
$$;

-- Students may not promote themselves to admin.
create or replace function public.protect_profile_columns()
returns trigger
language plpgsql
as $$
begin
  -- current_user is 'authenticated' for direct API updates; trusted functions run as their owner.
  if current_user = 'authenticated' and not public.is_admin() then
    new.role := old.role;
    new.email := old.email;
    new.login_count := old.login_count;
    new.last_login_at := old.last_login_at;
    new.email_verified_at := old.email_verified_at;
    new.created_at := old.created_at;
  end if;
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists protect_profile_columns on public.profiles;
create trigger protect_profile_columns
  before update on public.profiles
  for each row
  execute function public.protect_profile_columns();

-- ---------------------------------------------------------------------
-- 6. Row Level Security
-- ---------------------------------------------------------------------
alter table public.profiles         enable row level security;
alter table public.lecture_progress enable row level security;
alter table public.course_state     enable row level security;
alter table public.lecture_notes    enable row level security;
alter table public.activity_logs    enable row level security;

drop policy if exists "profiles: read own or admin"   on public.profiles;
drop policy if exists "profiles: update own"          on public.profiles;
create policy "profiles: read own or admin" on public.profiles
  for select to authenticated using (id = auth.uid() or public.is_admin());
create policy "profiles: update own" on public.profiles
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists "progress: own rows"      on public.lecture_progress;
drop policy if exists "progress: admin read"    on public.lecture_progress;
create policy "progress: own rows" on public.lecture_progress
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "progress: admin read" on public.lecture_progress
  for select to authenticated using (public.is_admin());

drop policy if exists "course_state: own rows" on public.course_state;
create policy "course_state: own rows" on public.course_state
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "notes: own rows" on public.lecture_notes;
create policy "notes: own rows" on public.lecture_notes
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Logs are append-only for students: insert and read their own, never edit or delete.
drop policy if exists "logs: insert own"        on public.activity_logs;
drop policy if exists "logs: read own or admin" on public.activity_logs;
create policy "logs: insert own" on public.activity_logs
  for insert to authenticated with check (user_id = auth.uid());
create policy "logs: read own or admin" on public.activity_logs
  for select to authenticated using (user_id = auth.uid() or public.is_admin());

-- ---------------------------------------------------------------------
-- 7. Admin overview (respects RLS: admins see everyone, students see themselves)
-- ---------------------------------------------------------------------
create or replace view public.admin_user_overview
with (security_invoker = true) as
select
  p.id, p.email, p.full_name, p.prn, p.branch, p.year, p.role,
  p.email_verified_at, p.last_login_at, p.login_count, p.created_at,
  coalesce(lp.completed_lectures, 0) as completed_lectures,
  coalesce(lp.watch_seconds, 0)      as watch_seconds,
  coalesce(al.events, 0)             as events,
  al.last_event_at
from public.profiles p
left join (
  select user_id, count(*) filter (where completed) as completed_lectures, sum(watch_seconds) as watch_seconds
  from public.lecture_progress group by user_id
) lp on lp.user_id = p.id
left join (
  select user_id, count(*) as events, max(created_at) as last_event_at
  from public.activity_logs group by user_id
) al on al.user_id = p.id;

-- ---------------------------------------------------------------------
-- 8. Grants
-- ---------------------------------------------------------------------
-- Supabase grants broad default privileges; narrow them so RLS is not the only guard.
revoke all on public.profiles, public.lecture_progress, public.course_state, public.lecture_notes, public.activity_logs from anon;
revoke all on public.admin_user_overview from anon;
revoke insert, delete on public.profiles from authenticated;
revoke update, delete, truncate on public.activity_logs from authenticated;
grant usage on schema public to authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.lecture_progress, public.course_state, public.lecture_notes to authenticated;
grant select, insert on public.activity_logs to authenticated;
grant select on public.admin_user_overview to authenticated;
grant execute on function public.record_login(), public.add_watch_time(text, text, text, text, integer), public.is_admin() to authenticated;
revoke all on function public.enforce_vit_email(), public.handle_new_user(), public.handle_user_confirmed() from public, anon, authenticated;

-- ---------------------------------------------------------------------
-- 9. Make yourself an admin (run after you register and verify):
--    update public.profiles set role = 'admin' where email = 'your.name@vit.edu';
-- ---------------------------------------------------------------------
