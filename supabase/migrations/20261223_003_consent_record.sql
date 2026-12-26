-- Applied to the live project on 2026-12-23.
-- Server-side record of consent at sign-up (terms version, time, 18+ confirmation).
-- The three consent columns are private: only id, display_name and created_at stay publicly readable.
alter table public.profiles
  add column if not exists terms_version text,
  add column if not exists terms_accepted_at timestamptz,
  add column if not exists age_confirmed boolean not null default false;

revoke select on public.profiles from anon, authenticated;
grant select (id, display_name, created_at) on public.profiles to anon, authenticated;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  dn text;
  tv text;
  aged boolean;
begin
  dn := nullif(btrim(left(coalesce(new.raw_user_meta_data ->> 'display_name', ''), 40)), '');
  tv := nullif(btrim(left(coalesce(new.raw_user_meta_data ->> 'accepted_terms_version', ''), 20)), '');
  if tv is not null and tv !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' then
    tv := null;
  end if;
  aged := coalesce(new.raw_user_meta_data ->> 'age_confirmed', '') = 'true';

  insert into public.profiles (id, display_name, terms_version, terms_accepted_at, age_confirmed)
  values (new.id, coalesce(dn, 'Reader'), tv, case when tv is not null then now() end, aged);
  return new;
end;
$$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
