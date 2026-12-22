import { Link } from "react-router-dom";
import { useAuth } from "../../lib/auth/AuthContext";
import { accountCopy } from "../../data/accountCopy";
import { UserIcon } from "./icons";

/** Sits in the navbar: "Sign in" when signed out, a round initial that opens the account page when signed in. */
export default function AccountButton() {
  const { user, displayName, language, openAuth, loading, available } = useAuth();
  if (!available || loading) return null;

  if (!user) {
    return (
      <button
        type="button"
        onClick={() => openAuth("signin")}
        aria-label={accountCopy.signIn[language]}
        className="flex items-center gap-1.5 rounded border border-brand-gold/30 px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-brand-gold transition-colors duration-500 hover:bg-brand-gold hover:text-brand-on-gold"
      >
        <UserIcon size={14} />
        <span className="hidden xl:inline">{accountCopy.signIn[language]}</span>
      </button>
    );
  }

  const initial = (displayName || user.email || "?").trim().charAt(0).toUpperCase();
  return (
    <Link
      to="/account"
      aria-label={accountCopy.account[language]}
      title={displayName || accountCopy.account[language]}
      className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-gold font-serif text-sm font-semibold text-brand-on-gold transition-transform duration-500 hover:scale-110"
    >
      {initial}
    </Link>
  );
}
