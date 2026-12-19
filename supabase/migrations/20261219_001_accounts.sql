-- ============================================================================
-- Accounts, likes, comments, saved posts and reading history
-- Security model:
--   * Row Level Security is ON for every table. The browser only ever holds the
--     public (publishable/anon) key; what each person can touch is decided here.
--   * Nobody can read anybody else's likes, saves or history.
--   * Comments are public to read; only the author can edit/delete their own;
--     only an admin can delete others' or hide them.
--   * Writes that must not be forged (history, moderation) go through
--     SECURITY DEFINER functions with a fixed, empty search_path.
--   * Table privileges are trimmed to the minimum (column-level where useful).
-- All objects are NEW; nothing existing (e.g. `subscribers`) is touched.
-- ============================================================================

-- ---------- helper: validate a content key like "/articles/some-slug" --------
create or replace function public.is_valid_content_key(k text)
returns boolean
language sql
immutable
set search_path = ''
as $$ select k is not null and k ~ '^/[A-Za-z0-9/_.-]{1,200}$' $$;

-- ---------- admins (nobody can read or write this from the browser) ----------
create table public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$ select exists (select 1 from public.admins a where a.user_id = (select auth.uid())) $$;
revoke execute on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------- profiles ---------------------------------------------------------
-- Only a display name is public. Email stays inside auth.users and is never copied.
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(btrim(display_name)) between 1 and 40),
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to anon, authenticated;
grant update (display_name) on public.profiles to authenticated;

create policy "display names are public"
  on public.profiles for select to anon, authenticated using (true);
create policy "people edit only their own profile"
  on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  dn text;
begin
  dn := nullif(btrim(left(coalesce(new.raw_user_meta_data ->> 'display_name', ''), 40)), '');
  insert into public.profiles (id, display_name) values (new.id, coalesce(dn, 'Reader'));
  return new;
end;
$$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- likes ------------------------------------------------------------
create table public.likes (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  content_key text not null check (public.is_valid_content_key(content_key)),
  created_at timestamptz not null default now(),
  primary key (user_id, content_key)
);
create index likes_content_key_idx on public.likes (content_key);
alter table public.likes enable row level security;
revoke all on public.likes from anon, authenticated;
grant select, delete on public.likes to authenticated;
grant insert (content_key) on public.likes to authenticated;

create policy "see only my likes"   on public.likes for select to authenticated using (user_id = (select auth.uid()));
create policy "like as myself"      on public.likes for insert to authenticated with check (user_id = (select auth.uid()));
create policy "remove my own likes" on public.likes for delete to authenticated using (user_id = (select auth.uid()));

-- Public like counts without exposing who liked what.
create or replace function public.like_counts(keys text[])
returns table (content_key text, like_count bigint)
language sql
stable
security definer
set search_path = ''
as $$
  select l.content_key, count(*)::bigint
  from public.likes l
  where l.content_key = any (keys[1:100])
  group by l.content_key
$$;
revoke execute on function public.like_counts(text[]) from public;
grant execute on function public.like_counts(text[]) to anon, authenticated;

-- ---------- saved posts ------------------------------------------------------
create table public.bookmarks (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  content_key text not null check (public.is_valid_content_key(content_key)),
  created_at timestamptz not null default now(),
  primary key (user_id, content_key)
);
create index bookmarks_user_created_idx on public.bookmarks (user_id, created_at desc);
alter table public.bookmarks enable row level security;
revoke all on public.bookmarks from anon, authenticated;
grant select, delete on public.bookmarks to authenticated;
grant insert (content_key) on public.bookmarks to authenticated;

create policy "see only my saved posts" on public.bookmarks for select to authenticated using (user_id = (select auth.uid()));
create policy "save as myself"          on public.bookmarks for insert to authenticated with check (user_id = (select auth.uid()));
create policy "unsave my own"           on public.bookmarks for delete to authenticated using (user_id = (select auth.uid()));

-- ---------- reading history --------------------------------------------------
create table public.reading_history (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  content_key text not null check (public.is_valid_content_key(content_key)),
  first_read_at timestamptz not null default now(),
  last_read_at timestamptz not null default now(),
  read_count integer not null default 1,
  primary key (user_id, content_key)
);
create index reading_history_user_last_idx on public.reading_history (user_id, last_read_at desc);
alter table public.reading_history enable row level security;
revoke all on public.reading_history from anon, authenticated;
grant select, delete on public.reading_history to authenticated;   -- read + "clear history"; no direct writes

create policy "see only my history"    on public.reading_history for select to authenticated using (user_id = (select auth.uid()));
create policy "clear my own history"   on public.reading_history for delete to authenticated using (user_id = (select auth.uid()));

-- The only way to add to history: records a read for the signed-in person.
create or replace function public.record_read(p_key text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := (select auth.uid());
begin
  if uid is null then
    raise exception 'not signed in' using errcode = '28000';
  end if;
  if not public.is_valid_content_key(p_key) then
    raise exception 'invalid content key' using errcode = '22023';
  end if;

  insert into public.reading_history (user_id, content_key)
  values (uid, p_key)
  on conflict (user_id, content_key)
  do update set last_read_at = now(), read_count = public.reading_history.read_count + 1;

  -- keep at most the 500 most recent entries per person
  delete from public.reading_history rh
  where rh.user_id = uid
    and rh.content_key in (
      select content_key from public.reading_history
      where user_id = uid order by last_read_at desc offset 500
    );
end;
$$;
revoke execute on function public.record_read(text) from public, anon;
grant execute on function public.record_read(text) to authenticated;

-- ---------- comments ---------------------------------------------------------
create table public.comments (
  id uuid primary key default gen_random_uuid(),
  content_key text not null check (public.is_valid_content_key(content_key)),
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  parent_id uuid references public.comments(id) on delete cascade,
  body text not null check (char_length(btrim(body)) between 1 and 2000),
  created_at timestamptz not null default now(),
  edited_at timestamptz,
  is_hidden boolean not null default false
);
create index comments_key_created_idx on public.comments (content_key, created_at desc);
create index comments_user_idx on public.comments (user_id);
create index comments_parent_idx on public.comments (parent_id);
alter table public.comments enable row level security;
revoke all on public.comments from anon, authenticated;
grant select on public.comments to anon, authenticated;
grant insert (content_key, body, parent_id) on public.comments to authenticated;
grant update (body) on public.comments to authenticated;
grant delete on public.comments to authenticated;

create policy "comments are public (unless hidden)"
  on public.comments for select to anon, authenticated
  using (is_hidden = false or user_id = (select auth.uid()) or public.is_admin());
create policy "comment as myself"
  on public.comments for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy "edit only my own comment"
  on public.comments for update to authenticated
  using (user_id = (select auth.uid()) and is_hidden = false)
  with check (user_id = (select auth.uid()));
create policy "delete my own comment, or any if admin"
  on public.comments for delete to authenticated
  using (user_id = (select auth.uid()) or public.is_admin());

-- Guard rails on every insert/update: spam limits, sane replies, clean text.
create or replace function public.comments_guard()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  recent_minute int;
  recent_day int;
  parent_row record;
begin
  if new.body ~ '[\x00-\x08\x0B\x0C\x0E-\x1F]' then
    raise exception 'comment contains invalid characters' using errcode = '22023';
  end if;
  new.body := btrim(new.body);

  if tg_op = 'INSERT' then
    select count(*) into recent_minute from public.comments
      where user_id = new.user_id and created_at > now() - interval '1 minute';
    if recent_minute >= 3 then
      raise exception 'slow down: too many comments in a minute' using errcode = 'P0001';
    end if;
    select count(*) into recent_day from public.comments
      where user_id = new.user_id and created_at > now() - interval '1 day';
    if recent_day >= 40 then
      raise exception 'daily comment limit reached' using errcode = 'P0001';
    end if;

    if new.parent_id is not null then
      select c.content_key, c.parent_id into parent_row from public.comments c where c.id = new.parent_id;
      if not found or parent_row.content_key <> new.content_key or parent_row.parent_id is not null then
        raise exception 'invalid reply target' using errcode = '22023';
      end if;
    end if;
    new.created_at := now();
    new.edited_at := null;
    new.is_hidden := false;
  else
    new.edited_at := now();
  end if;
  return new;
end;
$$;
revoke execute on function public.comments_guard() from public, anon, authenticated;

create trigger comments_guard_insert before insert on public.comments
  for each row execute function public.comments_guard();
create trigger comments_guard_update before update of body on public.comments
  for each row when (old.body is distinct from new.body) execute function public.comments_guard();

-- Public comment counts.
create or replace function public.comment_counts(keys text[])
returns table (content_key text, comment_count bigint)
language sql
stable
security definer
set search_path = ''
as $$
  select c.content_key, count(*)::bigint
  from public.comments c
  where c.content_key = any (keys[1:100]) and c.is_hidden = false
  group by c.content_key
$$;
revoke execute on function public.comment_counts(text[]) from public;
grant execute on function public.comment_counts(text[]) to anon, authenticated;

-- ---------- reporting & moderation ------------------------------------------
create table public.comment_reports (
  comment_id uuid not null references public.comments(id) on delete cascade,
  reporter_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  reason text not null check (char_length(btrim(reason)) between 1 and 300),
  created_at timestamptz not null default now(),
  primary key (comment_id, reporter_id)
);
alter table public.comment_reports enable row level security;
revoke all on public.comment_reports from anon, authenticated;
grant select on public.comment_reports to authenticated;
grant insert (comment_id, reason) on public.comment_reports to authenticated;
create policy "admins read reports"  on public.comment_reports for select to authenticated using (public.is_admin());
create policy "report as myself"     on public.comment_reports for insert to authenticated with check (reporter_id = (select auth.uid()));

create or replace function public.set_comment_hidden(p_comment uuid, p_hidden boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'admins only' using errcode = '42501';
  end if;
  update public.comments set is_hidden = p_hidden where id = p_comment;
end;
$$;
revoke execute on function public.set_comment_hidden(uuid, boolean) from public, anon;
grant execute on function public.set_comment_hidden(uuid, boolean) to authenticated;

-- ---------- delete my account (and everything attached to it) ---------------
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := (select auth.uid());
begin
  if uid is null then
    raise exception 'not signed in' using errcode = '28000';
  end if;
  delete from auth.users where id = uid;   -- cascades to profile, likes, saves, history, comments
end;
$$;
revoke execute on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
