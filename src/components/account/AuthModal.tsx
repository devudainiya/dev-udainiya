import { FormEvent, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useAuth, type AuthMode } from "../../lib/auth/AuthContext";
import { accountCopy } from "../../data/accountCopy";
import { CloseIcon } from "./icons";

const field =
  "w-full rounded border border-brand-gold/25 bg-brand-bg px-3 py-2.5 text-sm text-brand-text placeholder:text-brand-text-muted focus:border-brand-gold focus:outline-none";

/**
 * Sign in / create account / forgot password, in one dialog. Opened from the
 * navbar or from any "sign in to like / save / comment" prompt.
 */
export default function AuthModal() {
  const { authOpen, authMode, authNote, closeAuth, language, available, signIn, signUp, requestPasswordReset } = useAuth();
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<AuthMode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [trap, setTrap] = useState(""); // honeypot: real people never see or fill this
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<null | "confirm" | "reset">(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstRef = useRef<HTMLInputElement>(null);
  const t = accountCopy;

  // Start fresh each time it opens.
  useEffect(() => {
    if (!authOpen) return;
    setMode(authMode);
    setPassword("");
    setError(null);
    setDone(null);
    setShowPw(false);
  }, [authOpen, authMode]);

  // Keyboard + focus handling while open.
  useEffect(() => {
    if (!authOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => firstRef.current?.focus(), 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeAuth();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const items = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>("button, input:not([tabindex='-1']), a[href]")
        ).filter((el) => !el.hasAttribute("disabled"));
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      opener?.focus?.();
    };
  }, [authOpen, closeAuth]);

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setError(null);
    setDone(null);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setError(null);

    // A bot filled the hidden field: act like it worked, do nothing.
    if (trap) {
      setDone(mode === "forgot" ? "reset" : "confirm");
      return;
    }

    setBusy(true);
    try {
      if (mode === "signin") {
        const r = await signIn(email, password);
        if (r.ok) closeAuth();
        else setError(r.message ?? t.errGeneric[language]);
      } else if (mode === "signup") {
        const r = await signUp(email, password, name);
        if (!r.ok) setError(r.message ?? t.errGeneric[language]);
        else if (r.needsConfirmation) setDone("confirm");
        else closeAuth();
      } else {
        const r = await requestPasswordReset(email);
        if (!r.ok) setError(r.message ?? t.errGeneric[language]);
        else setDone("reset");
      }
    } finally {
      setBusy(false);
    }
  };

  if (typeof document === "undefined") return null;

  const title = mode === "signin" ? t.signIn : mode === "signup" ? t.signUp : t.sendReset;

  return createPortal(
    <AnimatePresence>
      {authOpen && (
        <motion.div
          className="fixed inset-0 z-[450] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.1 : 0.3 }}
          onMouseDown={(e) => e.target === e.currentTarget && closeAuth()}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-title"
            className="relative w-full max-w-md rounded-xl border border-brand-gold/30 bg-brand-card p-7 text-brand-text shadow-2xl"
            initial={{ opacity: 0, y: reduce ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : 10 }}
            transition={{ duration: reduce ? 0.1 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              onClick={closeAuth}
              aria-label={t.close[language]}
              className="absolute right-4 top-4 rounded-full border border-brand-gold/30 p-1.5 text-brand-gold transition-colors hover:bg-brand-gold hover:text-brand-on-gold"
            >
              <CloseIcon size={14} />
            </button>

            <h2 id="auth-title" className="font-serif text-2xl tracking-wide text-brand-gold">
              {done === "confirm" ? t.checkEmailTitle[language] : done === "reset" ? t.resetSentTitle[language] : title[language]}
            </h2>

            {!available && <p className="mt-4 text-sm text-brand-text-secondary">{t.errUnavailable[language]}</p>}

            {available && done && (
              <div className="mt-4 space-y-5">
                <p className="text-sm leading-relaxed text-brand-text-secondary">
                  {done === "confirm" ? t.checkEmailBody[language] : t.resetSentBody[language]}
                </p>
                <button
                  type="button"
                  onClick={() => switchMode("signin")}
                  className="font-mono text-xs uppercase tracking-widest text-brand-gold underline-offset-4 hover:underline"
                >
                  {t.backToSignIn[language]}
                </button>
              </div>
            )}

            {available && !done && (
              <form onSubmit={submit} noValidate className="mt-4 space-y-4">
                {authNote && mode !== "forgot" && <p className="text-sm text-brand-text-secondary">{authNote}</p>}

                {mode === "signup" && (
                  <label className="block space-y-1">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-brand-muted-gold">{t.displayName[language]}</span>
                    <input
                      ref={firstRef}
                      className={field}
                      type="text"
                      name="name"
                      autoComplete="nickname"
                      maxLength={40}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    <span className="text-xs text-brand-text-muted">{t.displayNameHint[language]}</span>
                  </label>
                )}

                <label className="block space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-brand-muted-gold">{t.email[language]}</span>
                  <input
                    ref={mode === "signup" ? undefined : firstRef}
                    className={field}
                    type="email"
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    maxLength={254}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>

                {mode !== "forgot" && (
                  <label className="block space-y-1">
                    <span className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-brand-muted-gold">{t.password[language]}</span>
                      <button
                        type="button"
                        onClick={() => setShowPw((v) => !v)}
                        className="font-mono text-[10px] uppercase tracking-widest text-brand-text-muted hover:text-brand-gold"
                      >
                        {showPw ? t.hide[language] : t.show[language]}
                      </button>
                    </span>
                    <input
                      className={field}
                      type={showPw ? "text" : "password"}
                      name="password"
                      autoComplete={mode === "signup" ? "new-password" : "current-password"}
                      maxLength={72}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    {mode === "signup" && <span className="text-xs text-brand-text-muted">{t.passwordHint[language]}</span>}
                  </label>
                )}

                {/* honeypot */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={trap}
                  onChange={(e) => setTrap(e.target.value)}
                  className="absolute -left-[9999px] h-0 w-0 opacity-0"
                />

                {error && (
                  <p role="alert" className="text-sm text-red-600">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={busy}
                  className="w-full rounded bg-brand-gold px-4 py-3 font-sans text-xs font-semibold uppercase tracking-wider text-brand-on-gold transition-all duration-500 hover:brightness-110 disabled:opacity-60"
                >
                  {busy ? t.working[language] : title[language]}
                </button>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-brand-text-secondary">
                  {mode === "signin" && (
                    <>
                      <button type="button" onClick={() => switchMode("forgot")} className="hover:text-brand-gold">
                        {t.forgot[language]}
                      </button>
                      <button type="button" onClick={() => switchMode("signup")} className="text-brand-gold hover:underline">
                        {t.noAccount[language]} {t.signUp[language]}
                      </button>
                    </>
                  )}
                  {mode === "signup" && (
                    <button type="button" onClick={() => switchMode("signin")} className="text-brand-gold hover:underline">
                      {t.haveAccount[language]} {t.signIn[language]}
                    </button>
                  )}
                  {mode === "forgot" && (
                    <button type="button" onClick={() => switchMode("signin")} className="text-brand-gold hover:underline">
                      {t.backToSignIn[language]}
                    </button>
                  )}
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
