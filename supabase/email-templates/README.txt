Paste each file into Supabase: Authentication > Emails > Templates.

  confirm-signup.html  -> "Confirm signup"        Subject: Confirm your email for Dev Udainiya
  reset-password.html  -> "Reset password"        Subject: Reset your Dev Udainiya password
  magic-link.html      -> "Magic link"            Subject: Your sign-in link for Dev Udainiya
  change-email.html    -> "Change email address"  Subject: Confirm your new email for Dev Udainiya

Why: the default emails link to supabase.co while the sender is devudainiya.com. That mismatch
is a classic spam signal. These links point at your own domain (/auth/confirm), which the site
handles. Requires Authentication > URL Configuration > Site URL = https://www.devudainiya.com
