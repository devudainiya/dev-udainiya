import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { User } from "@supabase/supabase-js";
import { authClient, authAvailable } from "./client";
import { accountCopy } from "../../data/accountCopy";
import { cleanDisplayName, isStrongPassword, isValidEmail } from "./validation";
import { LEGAL } from "../../data/legal";
import AuthModal from "../../components/account/AuthModal";

export type AuthMode = "signin" | "signup" | "forgot";
type Lang = "en" | "hi";

interface AuthResult {
  ok: boolean;
  message?: string;
  /** signup: an email confirmation is required before first sign-in */
  needsConfirmation?: boolean;
}

interface AuthState {
  language: Lang;
  available: boolean;
  loading: boolean;
  user: User | null;
  displayName: string;
  isAdmin: boolean;
  /** true after following a password-reset email link */
  recovery: boolean;
  authOpen: boolean;
  authMode: AuthMode;
  authNote: string | null;
  openAuth: (mode?: AuthMode, note?: string) => void;
  closeAuth: () => void;
  signUp: (email: string, password: string, name: string) => Promise<AuthResult>;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  /** Signs out THIS device only. Pass true to sign out every device. */
  signOut: (everywhere?: boolean) => Promise<void>;
  /** Called by the email-link page after a password-reset link is verified. */
  startRecovery: () => void;
  requestPasswordReset: (email: string) => Promise<AuthResult>;
  updatePassword: (password: string) => Promise<AuthResult>;
  updateDisplayName: (name: string) => Promise<AuthResult>;
  deleteAccount: () => Promise<AuthResult>;
}

const AuthContext = createContext<AuthState | null>(null);

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

function friendly(error: { message?: string; status?: number; code?: string } | null, lang: Lang): string {
  if (!error) return accountCopy.errGeneric[lang];
  const m = (error.message ?? "").toLowerCase();
  if (error.status === 429 || m.includes("rate limit") || m.includes("too many")) return accountCopy.errRate[lang];
  if (m.includes("email not confirmed")) return accountCopy.errNotConfirmed[lang];
  if (m.includes("invalid login") || m.includes("invalid credentials")) return accountCopy.errCredentials[lang];
  return accountCopy.errGeneric[lang];
}

export function AuthProvider({ language, children }: { language: Lang; children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(authAvailable);
  const [displayName, setDisplayName] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [recovery, setRecovery] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>("signin");
  const [authNote, setAuthNote] = useState<string | null>(null);
  const lastUserId = useRef<string | null>(null);

  // 1) Follow the session (including finishing email-confirm / reset links).
  useEffect(() => {
    if (!authAvailable) return;
    let active = true;

    authClient.auth.getSession().then(({ data }) => {
      if (!active) return;
      setUser(data.session?.user ?? null);
      setLoading(false);
    });

    const { data: sub } = authClient.auth.onAuthStateChange((event, session) => {
      // Keep this callback synchronous: no awaiting Supabase calls in here.
      setUser(session?.user ?? null);
      if (event === "PASSWORD_RECOVERY") setRecovery(true);
      if (event === "SIGNED_OUT") setRecovery(false);
    });

    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  // 2) Whenever the signed-in person changes, load their public name + admin flag.
  useEffect(() => {
    const id = user?.id ?? null;
    if (id === lastUserId.current) return;
    lastUserId.current = id;
    if (!id) {
      setDisplayName("");
      setIsAdmin(false);
      return;
    }
    let active = true;
    (async () => {
      const [{ data: profile }, { data: admin }] = await Promise.all([
        authClient.from("profiles").select("display_name").eq("id", id).maybeSingle(),
        authClient.rpc("is_admin"),
      ]);
      if (!active) return;
      setDisplayName(profile?.display_name ?? "");
      setIsAdmin(admin === true);
    })();
    return () => {
      active = false;
    };
  }, [user]);

  const openAuth = useCallback((mode: AuthMode = "signin", note?: string) => {
    setAuthMode(mode);
    setAuthNote(note ?? null);
    setAuthOpen(true);
  }, []);
  const closeAuth = useCallback(() => setAuthOpen(false), []);

  const redirectTo = typeof window !== "undefined" ? `${window.location.origin}/account` : undefined;

  const signUp = useCallback<AuthState["signUp"]>(
    async (email, password, name) => {
      if (!authAvailable) return { ok: false, message: accountCopy.errUnavailable[language] };
      const cleanEmail = email.trim().toLowerCase();
      const cleanName = cleanDisplayName(name);
      if (!isValidEmail(cleanEmail)) return { ok: false, message: accountCopy.errEmail[language] };
      if (!cleanName) return { ok: false, message: accountCopy.errName[language] };
      if (!isStrongPassword(password, cleanEmail)) return { ok: false, message: accountCopy.errPassword[language] };
      const { data, error } = await authClient.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: { display_name: cleanName, accepted_terms_version: LEGAL.version, age_confirmed: true },
          emailRedirectTo: redirectTo,
        },
      });
      if (error) return { ok: false, message: friendly(error, language) };
      // With "confirm email" on, no session is returned until the link is opened.
      return { ok: true, needsConfirmation: !data.session };
    },
    [language, redirectTo]
  );

  const signIn = useCallback<AuthState["signIn"]>(
    async (email, password) => {
      if (!authAvailable) return { ok: false, message: accountCopy.errUnavailable[language] };
      const cleanEmail = email.trim().toLowerCase();
      if (!isValidEmail(cleanEmail) || !password) return { ok: false, message: accountCopy.errCredentials[language] };
      const { error } = await authClient.auth.signInWithPassword({ email: cleanEmail, password });
      if (error) return { ok: false, message: friendly(error, language) };
      return { ok: true };
    },
    [language]
  );

  const signOut = useCallback(async (everywhere = false) => {
    // "local" ends only this browser's session; "global" ends it on every device.
    await authClient.auth.signOut({ scope: everywhere ? "global" : "local" });
    setUser(null);
    setRecovery(false);
  }, []);

  const startRecovery = useCallback(() => setRecovery(true), []);

  const requestPasswordReset = useCallback<AuthState["requestPasswordReset"]>(
    async (email) => {
      if (!authAvailable) return { ok: false, message: accountCopy.errUnavailable[language] };
      const cleanEmail = email.trim().toLowerCase();
      if (!isValidEmail(cleanEmail)) return { ok: false, message: accountCopy.errEmail[language] };
      const { error } = await authClient.auth.resetPasswordForEmail(cleanEmail, { redirectTo });
      // Same answer whether or not the address has an account (no account enumeration).
      if (error && (error.status === 429 || /rate limit/i.test(error.message))) {
        return { ok: false, message: accountCopy.errRate[language] };
      }
      return { ok: true };
    },
    [language, redirectTo]
  );

  const updatePassword = useCallback<AuthState["updatePassword"]>(
    async (password) => {
      if (!isStrongPassword(password, user?.email ?? "")) return { ok: false, message: accountCopy.errPassword[language] };
      const { error } = await authClient.auth.updateUser({ password });
      if (error) return { ok: false, message: friendly(error, language) };
      setRecovery(false);
      return { ok: true };
    },
    [language, user]
  );

  const updateDisplayName = useCallback<AuthState["updateDisplayName"]>(
    async (name) => {
      const clean = cleanDisplayName(name);
      if (!clean || !user) return { ok: false, message: accountCopy.errName[language] };
      const { error } = await authClient.from("profiles").update({ display_name: clean }).eq("id", user.id);
      if (error) return { ok: false, message: friendly(error, language) };
      setDisplayName(clean);
      return { ok: true };
    },
    [language, user]
  );

  const deleteAccount = useCallback<AuthState["deleteAccount"]>(async () => {
    const { error } = await authClient.rpc("delete_my_account");
    if (error) return { ok: false, message: friendly(error, language) };
    await authClient.auth.signOut();
    setUser(null);
    return { ok: true };
  }, [language]);

  const value = useMemo<AuthState>(
    () => ({
      language,
      available: authAvailable,
      loading,
      user,
      displayName,
      isAdmin,
      recovery,
      authOpen,
      authMode,
      authNote,
      openAuth,
      closeAuth,
      signUp,
      signIn,
      signOut,
      startRecovery,
      requestPasswordReset,
      updatePassword,
      updateDisplayName,
      deleteAccount,
    }),
    [language, loading, user, displayName, isAdmin, recovery, authOpen, authMode, authNote, openAuth, closeAuth, signUp, signIn, signOut, startRecovery, requestPasswordReset, updatePassword, updateDisplayName, deleteAccount]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
      <AuthModal />
    </AuthContext.Provider>
  );
}
