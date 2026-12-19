# Accounts: what is live, and what you still must do

## Already done in your Supabase project (mqcfjhaocopldcinkyxg)
- New tables with Row Level Security: profiles, likes, bookmarks, reading_history,
  comments, comment_reports, admins. Details: supabase/migrations/.
- Verified with 38 automated attack tests (rolled back, no test data left).

## You must do these in the Supabase dashboard (they cannot be set from code)
1. Authentication -> Emails -> SMTP Settings: turn on a CUSTOM SMTP provider
   (e.g. Resend, Brevo, Amazon SES). Supabase's built-in email only delivers to your
   own team and is heavily rate-limited, so without this strangers never receive
   their confirmation emails and cannot finish signing up.
2. Authentication -> URL Configuration:
   Site URL = https://www.devudainiya.com
   Redirect URLs = https://www.devudainiya.com/** and http://localhost:3000/**
3. Authentication -> Sign In / Providers -> Email: keep "Confirm email" ON and set
   minimum password length to 10. Turn on "Prevent use of leaked passwords" (needs Pro).
4. Authentication -> Attack Protection: enable CAPTCHA (Cloudflare Turnstile is free).
   The site does not send a CAPTCHA token yet; ask for this as the next step before enabling it.
5. Vercel -> Settings -> Environment Variables: VITE_SUPABASE_URL and
   VITE_SUPABASE_ANON_KEY (the PUBLISHABLE key only; never the service_role / secret key).
6. After you create your own account on the site, make yourself the moderator
   (Supabase -> SQL editor):
     insert into public.admins (user_id)
     select id from auth.users where email = 'YOUR_EMAIL_HERE';
7. Free Supabase projects pause after 7 days without activity (yours was paused and had to be
   woken up). A paused project means no logins and no newsletter signups. Upgrade to Pro,
   or keep the project active.

## Security headers
vercel.json now sends HSTS, nosniff, frame blocking and a Content-Security-Policy in
REPORT-ONLY mode. After a week of normal use with no console warnings, change the key
"Content-Security-Policy-Report-Only" to "Content-Security-Policy" to enforce it.
