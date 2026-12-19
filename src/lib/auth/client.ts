import { createClient } from "@supabase/supabase-js";
import { supabaseConfigError } from "../supabase";

/**
 * The client used for everything account-related. It is separate from the
 * original `supabase` client (which stays exactly as it was for the newsletter
 * signup) so adding logins cannot change how that form behaves.
 *
 * It only ever holds the PUBLIC publishable/anon key. What a signed-in person
 * may read or write is enforced by Row Level Security inside the database, not
 * by anything in this file. There is no service key anywhere in the website.
 */
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const authAvailable = !supabaseConfigError;

export const authClient = createClient(
  url ?? "https://missing-supabase-url.supabase.co",
  key ?? "missing-supabase-anon-key",
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true, // finishes email-confirmation / password-reset links
      flowType: "pkce", // the safer redirect flow (a one-time code, never a token in the URL)
      storageKey: "du-auth",
    },
  }
);
