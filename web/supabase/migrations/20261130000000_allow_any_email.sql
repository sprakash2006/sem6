-- =====================================================================
-- Open registration to any email address (previously @vit.edu only).
-- Run once in Supabase → SQL Editor (or `supabase db push`). Safe to re-run.
-- =====================================================================

-- Stop rejecting non-@vit.edu sign-ups and email changes.
drop trigger if exists enforce_vit_email on auth.users;
drop function if exists public.enforce_vit_email();

-- Drop the @vit.edu check on profiles.email, whatever Postgres named it.
do $$
declare c record;
begin
  for c in
    select con.conname
    from pg_constraint con
    join pg_class rel on rel.oid = con.conrelid
    join pg_namespace ns on ns.oid = rel.relnamespace
    where ns.nspname = 'public' and rel.relname = 'profiles' and con.contype = 'c'
      and pg_get_constraintdef(con.oid) ilike '%vit%'
  loop
    execute format('alter table public.profiles drop constraint %I', c.conname);
  end loop;
end $$;
