import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { EmailOtpType } from "@supabase/supabase-js";
import { authClient } from "../lib/auth/client";
import { useAuth } from "../lib/auth/AuthContext";
import { accountCopy } from "../data/accountCopy";

const ALLOWED: EmailOtpType[] = ["email", "recovery", "magiclink", "email_change", "invite"];

/**
 * Where the links in your emails land (e.g. /auth/confirm?token_hash=...&type=email).
 * The link points at YOUR domain, not supabase.co, and the one-time token is only
 * used when this page runs in a real browser, so mail scanners that pre-open links
 * cannot use it up. It also works when the email is opened on a different device.
 */
export default function AuthConfirm() {
  const { language, startRecovery, openAuth } = useAuth();
  const navigate = useNavigate();
  const t = accountCopy;
  const [state, setState] = useState<"working" | "ok" | "error">("working");
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;

    const params = new URLSearchParams(window.location.search);
    const tokenHash = params.get("token_hash");
    const rawType = params.get("type") === "signup" ? "email" : params.get("type");
    // Remove the one-time token from the address bar and browser history right away.
    window.history.replaceState({}, "", "/auth/confirm");

    if (!tokenHash || !rawType || !ALLOWED.includes(rawType as EmailOtpType)) {
      setState("error");
      return;
    }

    authClient.auth.verifyOtp({ token_hash: tokenHash, type: rawType as EmailOtpType }).then(({ error }) => {
      if (error) {
        setState("error");
        return;
      }
      if (rawType === "recovery") startRecovery();
      setState("ok");
      window.setTimeout(() => navigate("/account", { replace: true }), 1200);
    });
  }, [navigate, startRecovery]);

  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      {state === "working" && <p className="text-brand-text-secondary">{t.confirming[language]}</p>}

      {state === "ok" && (
        <div className="space-y-3">
          <h1 className="font-serif text-3xl text-brand-gold">{t.confirmedTitle[language]}</h1>
          <p className="text-brand-text-secondary">{t.confirmedBody[language]}</p>
        </div>
      )}

      {state === "error" && (
        <div className="space-y-5">
          <h1 className="font-serif text-3xl text-brand-gold">{t.linkInvalidTitle[language]}</h1>
          <p className="text-brand-text-secondary">{t.linkInvalidBody[language]}</p>
          <button
            type="button"
            onClick={() => openAuth("forgot")}
            className="rounded border border-brand-gold/30 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-brand-gold transition-colors duration-500 hover:bg-brand-gold hover:text-brand-on-gold"
          >
            {t.requestNewLink[language]}
          </button>
        </div>
      )}
    </div>
  );
}
