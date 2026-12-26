import { FormEvent, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useAuth, type AuthMode } from "../../lib/auth/AuthContext";
import { accountCopy } from "../../data/accountCopy";
import { cleanDisplayName, isStrongPassword, isValidEmail } from "../../lib/auth/validation";
import { HINDI_FONT } from "../../lib/fonts";
import {
  ArrowRightIcon,
  CheckIcon,
  CloseIcon,
  EyeIcon,
  EyeOffIcon,
  FingerprintIcon,
  LockIcon,
  MailIcon,
  UserIcon,
} from "./icons";
import "./neu.css";

type Field = "name" | "email" | "password";
type Outcome = null | "success" | "confirm" | "reset";

// One field is shown at a time. "signin" has a 3rd dot for the final "signing in" moment.
const STEPS: Record<AuthMode, Field[]> = {
  signin: ["email", "password"],
  signup: ["name", "email", "password"],
  forgot: ["email"],
};

const EASE = [0.22, 1, 0.36, 1] as const;

const FIELD_ICON: Record<Field, typeof MailIcon> = { name: UserIcon, email: MailIcon, password: LockIcon };

/**
 * Sign in / Join / Forgot password in a soft-UI dialog.
 * Inspired by a "soft login" reel: raised ring with a progress arc, one field at a time,
 * step dots and a round arrow button. Colours come from your theme (gold accent, parchment / black / sepia).
 */
export default function AuthModal() {
  const { authOpen, authMode, authNote, closeAuth, language, available, signIn, signUp, requestPasswordReset } = useAuth();
  const reduce = useReducedMotion();
  const t = accountCopy;

  const [mode, setMode] = useState<AuthMode>("signin");
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [trap, setTrap] = useState(""); // honeypot: real people never see or fill this
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorTick, setErrorTick] = useState(0);
  const [outcome, setOutcome] = useState<Outcome>(null);
  const [agreed, setAgreed] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);

  const fields = STEPS[mode];
  const field = fields[Math.min(step, fields.length - 1)];

  // Fresh start every time the dialog opens.
  useEffect(() => {
    if (!authOpen) return;
    setMode(authMode);
    setStep(0);
    setValues((v) => ({ ...v, password: "" }));
    setError(null);
    setOutcome(null);
    setShowPw(false);
    setBusy(false);
    setAgreed(false);
  }, [authOpen, authMode]);

  // Keyboard + focus handling while open.
  useEffect(() => {
    if (!authOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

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
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      opener?.focus?.();
    };
  }, [authOpen, closeAuth]);

  // After a successful sign-in, show "You're in" for a moment, then close.
  useEffect(() => {
    if (outcome !== "success") return;
    const id = window.setTimeout(() => closeAuth(), 1500);
    return () => window.clearTimeout(id);
  }, [outcome, closeAuth]);

  const fail = (message: string) => {
    setError(message);
    setErrorTick((n) => n + 1);
  };

  const switchMode = (next: AuthMode) => {
    if (busy) return;
    setMode(next);
    setStep(0);
    setError(null);
    setOutcome(null);
    setValues((v) => ({ ...v, password: "" }));
  };

  const goBack = () => {
    if (busy || step === 0) return;
    setStep((s) => s - 1);
    setError(null);
  };

  const validateCurrent = (): string | null => {
    const v = values[field];
    if (field === "name") return cleanDisplayName(v) ? null : t.errName[language];
    if (field === "email") return isValidEmail(v) ? null : t.errEmail[language];
    if (mode === "signup") {
      if (!isStrongPassword(v, values.email)) return t.errPassword[language];
      if (!agreed) return t.errAgree[language];
      return null;
    }
    return v ? null : t.errCredentials[language];
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy || outcome) return;
    setError(null);

    const problem = validateCurrent();
    if (problem) return fail(problem);

    if (step < fields.length - 1) {
      setStep((s) => s + 1);
      return;
    }

    // A bot filled the hidden field: act like it worked and do nothing.
    if (trap) {
      setOutcome(mode === "forgot" ? "reset" : "confirm");
      return;
    }

    setBusy(true);
    try {
      if (mode === "signin") {
        const r = await signIn(values.email, values.password);
        if (r.ok) setOutcome("success");
        else fail(r.message ?? t.errGeneric[language]);
      } else if (mode === "signup") {
        const r = await signUp(values.email, values.password, values.name);
        if (!r.ok) fail(r.message ?? t.errGeneric[language]);
        else setOutcome(r.needsConfirmation ? "confirm" : "success");
      } else {
        const r = await requestPasswordReset(values.email);
        if (!r.ok) fail(r.message ?? t.errGeneric[language]);
        else setOutcome("reset");
      }
    } finally {
      setBusy(false);
    }
  };

  if (typeof document === "undefined") return null;

  // ---------- derived look ----------
  const total = fields.length;
  const filledHalf = values[field].length > 0 ? 0.5 : 0;
  const progress = outcome === "success" ? 1 : busy ? (total - 0.15) / total : Math.min(0.95, (step + filledHalf) / total);
  const arcAngle = progress * 330;
  const arcLength = outcome === "success" ? 1 : 0.17;

  const dotCount = mode === "forgot" || outcome === "confirm" || outcome === "reset" ? 0 : 3;
  const activeDot = (mode === "signin" && busy) || outcome === "success" ? 2 : Math.min(step, 2);

  const heading = outcome === "success"
    ? { key: "in", title: t.youreIn[language], sub: t.signedInSecurely[language] }
    : outcome === "confirm"
      ? { key: "confirm", title: t.checkEmailTitle[language], sub: t.checkEmailBody[language] }
      : outcome === "reset"
        ? { key: "reset", title: t.resetSentTitle[language], sub: t.resetSentBody[language] }
        : mode === "signin"
          ? { key: "signin", title: t.welcomeBack[language], sub: t.signInSub[language] }
          : mode === "signup"
            ? { key: "signup", title: t.createTitle[language], sub: t.createSub[language] }
            : { key: "forgot", title: t.resetTitle[language], sub: t.resetSub[language] };

  const isHi = language === "hi";
  const titleStyle = isHi ? { fontFamily: HINDI_FONT, lineHeight: 1.35 } : undefined;
  const FieldIcon = FIELD_ICON[field];
  const fieldLabel = field === "name" ? t.displayName[language] : field === "email" ? t.email[language] : t.password[language];
  const submitLabel =
    step < fields.length - 1 ? t.continueLabel[language] : mode === "signin" ? t.signIn[language] : mode === "signup" ? t.signUp[language] : t.sendReset[language];

  const fade = { duration: reduce ? 0.08 : 0.24, ease: EASE };

  return createPortal(
    <AnimatePresence>
      {authOpen && (
        <motion.div
          className="neu neu-scrim fixed inset-0 z-[450] flex items-center justify-center overflow-y-auto p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.1 : 0.35 }}
          onMouseDown={(e) => e.target === e.currentTarget && closeAuth()}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-title"
            className="neu-card relative my-auto w-full max-w-[380px] px-6 pb-7 pt-6 text-brand-text sm:px-8"
            initial={{ opacity: 0, y: reduce ? 0 : 26, scale: reduce ? 1 : 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduce ? 0 : 12, scale: reduce ? 1 : 0.985 }}
            transition={{ duration: reduce ? 0.1 : 0.55, ease: EASE }}
          >
            <button
              type="button"
              onClick={closeAuth}
              aria-label={t.close[language]}
              className="neu-raised-sm neu-press absolute right-3.5 top-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full text-brand-text-secondary transition-colors hover:text-brand-gold"
            >
              <CloseIcon size={13} />
            </button>

            {!available && <p className="py-10 text-center text-sm text-brand-text-secondary">{t.errUnavailable[language]}</p>}

            {available && (
              <>
                {/* Sign in | Join switch */}
                <div className="h-11">
                  {mode !== "forgot" && !outcome && (
                    <div className="neu-inset relative mx-auto grid h-11 w-[68%] grid-cols-2 rounded-full p-1" role="tablist">
                      <motion.div
                        aria-hidden="true"
                        className="neu-raised-sm absolute bottom-1 left-1 top-1 w-[calc(50%-4px)] rounded-full"
                        animate={{ x: mode === "signup" ? "100%" : "0%" }}
                        transition={{ duration: reduce ? 0.05 : 0.5, ease: EASE }}
                      />
                      {(["signin", "signup"] as const).map((m) => (
                        <button
                          key={m}
                          type="button"
                          role="tab"
                          aria-selected={mode === m}
                          onClick={() => switchMode(m)}
                          className={`relative z-10 rounded-full font-sans text-[13px] font-semibold transition-colors duration-300 ${
                            mode === m ? "text-brand-text" : "text-brand-text-muted"
                          }`}
                        >
                          {m === "signin" ? t.signIn[language] : t.join[language]}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* ring */}
                <div className="relative mx-auto mt-5 h-[124px] w-[124px]">
                  <div className="neu-raised absolute inset-[6px] rounded-full" />
                  <div className="neu-inset absolute inset-[26px] rounded-full" />
                  <svg
                    viewBox="0 0 124 124"
                    className={`absolute inset-0 text-brand-gold ${busy && !reduce ? "neu-spin" : ""}`}
                    aria-hidden="true"
                  >
                    <motion.g
                      initial={false}
                      animate={{ rotate: arcAngle - 90 }}
                      transition={{ duration: reduce ? 0.05 : 0.6, ease: EASE }}
                    >
                      <motion.circle
                        cx="62"
                        cy="62"
                        r="56"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        initial={false}
                        animate={{ pathLength: arcLength }}
                        transition={{ duration: reduce ? 0.05 : 0.7, ease: EASE }}
                      />
                    </motion.g>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={outcome === "success" ? "check" : outcome ? "mail" : "print"}
                        initial={{ opacity: 0, scale: reduce ? 1 : 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: reduce ? 1 : 0.9 }}
                        transition={fade}
                        className="text-brand-text"
                      >
                        {outcome === "success" ? (
                          <CheckIcon size={36} className="text-brand-gold" />
                        ) : outcome ? (
                          <MailIcon size={34} className="text-brand-gold" />
                        ) : (
                          <FingerprintIcon size={36} />
                        )}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>

                {/* heading */}
                <div className="mt-5 text-center" aria-live="polite">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={heading.key}
                      initial={{ opacity: 0, y: reduce ? 0 : 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: reduce ? 0 : -6 }}
                      transition={fade}
                    >
                      <h2 id="auth-title" className="font-serif text-[27px] font-bold leading-tight tracking-wide text-brand-text" style={titleStyle}>
                        {heading.title}
                      </h2>
                      <p className="mx-auto mt-1.5 max-w-[280px] font-sans text-sm leading-relaxed text-brand-text-muted">{heading.sub}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* form */}
                {(!outcome || outcome === "success") && (
                  <form
                    onSubmit={submit}
                    noValidate
                    className={`mt-6 transition-opacity duration-500 ${outcome === "success" ? "opacity-70" : ""}`}
                    inert={outcome === "success"}
                  >
                    {authNote && mode === "signin" && step === 0 && (
                      <p className="mb-3 text-center text-xs text-brand-text-muted">{authNote}</p>
                    )}

                    <div key={errorTick} className={error && !reduce ? "neu-shake" : ""}>
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.label
                          key={`${mode}-${field}`}
                          initial={{ opacity: 0, y: reduce ? 0 : 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: reduce ? 0 : -8 }}
                          transition={fade}
                          className="neu-inset relative flex h-[58px] items-center gap-3 rounded-full pl-5 pr-4"
                        >
                          <FieldIcon size={18} className="shrink-0 text-brand-text-muted" />
                          <span className="min-w-0 flex-1">
                            <span className="block font-sans text-[11px] font-medium leading-none text-brand-text-muted">{fieldLabel}</span>
                            <input
                              autoFocus
                              className="mt-1 block w-full bg-transparent font-sans text-base leading-tight text-brand-text outline-none placeholder:text-brand-text-muted"
                              type={field === "password" ? (showPw ? "text" : "password") : field === "email" ? "email" : "text"}
                              name={field === "name" ? "name" : field}
                              autoComplete={
                                field === "name" ? "nickname" : field === "email" ? "email" : mode === "signup" ? "new-password" : "current-password"
                              }
                              inputMode={field === "email" ? "email" : undefined}
                              maxLength={field === "name" ? 40 : field === "password" ? 72 : 254}
                              value={values[field]}
                              onChange={(e) => setValues((v) => ({ ...v, [field]: e.target.value }))}
                              aria-invalid={error ? true : undefined}
                              aria-describedby={error ? "auth-error" : undefined}
                            />
                          </span>
                          {field === "password" && (
                            <button
                              type="button"
                              onClick={() => setShowPw((s) => !s)}
                              aria-label={showPw ? t.hide[language] : t.show[language]}
                              className="shrink-0 text-brand-text-muted transition-colors hover:text-brand-gold"
                            >
                              {showPw ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
                            </button>
                          )}
                        </motion.label>
                      </AnimatePresence>
                    </div>

                    {mode === "signup" && field === "password" && (
                      <label className="mx-auto mt-2 flex max-w-[300px] cursor-pointer items-start gap-2 text-left text-xs leading-relaxed text-brand-text-muted">
                        <input
                          type="checkbox"
                          checked={agreed}
                          onChange={(e) => setAgreed(e.target.checked)}
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ accentColor: "var(--theme-gold)" }}
                        />
                        <span>
                          {t.agreePre[language]}{" "}
                          <a href="/terms" target="_blank" rel="noopener" className="text-brand-gold underline underline-offset-2">
                            {t.agreeTerms[language]}
                          </a>{" "}
                          {t.agreeAnd[language]}{" "}
                          <a href="/privacy" target="_blank" rel="noopener" className="text-brand-gold underline underline-offset-2">
                            {t.agreePrivacy[language]}
                          </a>
                          .
                        </span>
                      </label>
                    )}

                    <div className="min-h-[22px] pt-2 text-center">
                      {error ? (
                        <p id="auth-error" role="alert" className="text-xs" style={{ color: "var(--neu-err)" }}>
                          {error}
                        </p>
                      ) : field === "password" && mode === "signup" ? (
                        <p className="text-xs text-brand-text-muted">{t.passwordHint[language]}</p>
                      ) : field === "name" ? (
                        <p className="text-xs text-brand-text-muted">{t.displayNameHint[language]}</p>
                      ) : null}
                    </div>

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

                    {/* step dots */}
                    <div className="mt-2 flex h-2 items-center justify-center gap-1.5" aria-hidden={dotCount === 0}>
                      {Array.from({ length: dotCount }, (_, i) => (
                        <motion.span
                          key={i}
                          className={`block h-1.5 rounded-full ${i === activeDot ? "bg-brand-gold" : "bg-brand-text-muted/40"}`}
                          animate={{ width: i === activeDot ? 22 : 6 }}
                          transition={{ duration: reduce ? 0.05 : 0.4, ease: EASE }}
                        />
                      ))}
                    </div>

                    {/* round arrow button */}
                    <div className="mt-5 flex justify-center">
                      <button
                        type="submit"
                        disabled={busy}
                        aria-label={submitLabel}
                        title={submitLabel}
                        className="neu-raised neu-press relative flex h-16 w-16 items-center justify-center rounded-full text-brand-text disabled:cursor-wait"
                      >
                        {busy && (
                          <svg viewBox="0 0 64 64" className={`absolute inset-0 text-brand-gold ${reduce ? "" : "neu-spin"}`} aria-hidden="true">
                            <circle cx="32" cy="32" r="29" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="46 140" />
                          </svg>
                        )}
                        <ArrowRightIcon size={22} className={busy ? "opacity-40" : ""} />
                      </button>
                    </div>

                    <div className="mt-4 flex min-h-[20px] items-center justify-between text-xs text-brand-text-muted">
                      {step > 0 ? (
                        <button type="button" onClick={goBack} className="transition-colors hover:text-brand-gold">
                          ← {t.back[language]}
                        </button>
                      ) : mode === "forgot" ? (
                        <button type="button" onClick={() => switchMode("signin")} className="transition-colors hover:text-brand-gold">
                          ← {t.backToSignIn[language]}
                        </button>
                      ) : (
                        <span />
                      )}
                      {mode === "signin" && step === 1 ? (
                        <button type="button" onClick={() => switchMode("forgot")} className="transition-colors hover:text-brand-gold">
                          {t.forgot[language]}
                        </button>
                      ) : (
                        <span />
                      )}
                    </div>
                  </form>
                )}

                {(outcome === "confirm" || outcome === "reset") && (
                  <div className="mt-6 flex min-h-[250px] items-start justify-center pt-10 text-center">
                    <button
                      type="button"
                      onClick={() => switchMode("signin")}
                      className="font-mono text-xs uppercase tracking-widest text-brand-gold underline-offset-4 hover:underline"
                    >
                      {t.backToSignIn[language]}
                    </button>
                  </div>
                )}
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
