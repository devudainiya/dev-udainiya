-- Applied to the live project on 2026-12-19 (after 20261219_001_accounts.sql).
alter table public.subscribers alter column email drop default;
alter table public.subscribers alter column email set not null;
alter table public.subscribers
  add constraint subscribers_email_valid
  check (char_length(email) <= 254 and email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$');

alter table public.contact_messages
  add constraint contact_name_len    check (char_length(btrim(name))    between 1 and 120),
  add constraint contact_email_valid check (char_length(email) <= 254 and email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'),
  add constraint contact_message_len check (char_length(btrim(message)) between 1 and 5000);

-- NOT applied yet (your newsletter list has one address twice, so this would fail).
-- Run the two statements below once you have decided which duplicate row to keep:
--   delete from public.subscribers a using public.subscribers b
--     where lower(a.email) = lower(b.email) and a.ctid > b.ctid;
--   create unique index subscribers_email_unique on public.subscribers (lower(email));
