import { useState } from "react";
import { useAuth } from "../../lib/auth/AuthContext";
import { accountCopy } from "../../data/accountCopy";

/** Shares the website itself (native share sheet where available, otherwise copies the link). */
export default function ShareAppButton({ className = "" }: { className?: string }) {
  const { language } = useAuth();
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? window.location.origin : "";

  const share = async () => {
    const data = { title: "Dev Udainiya", text: "Essays, Hindi writing and novels by Dev Udainiya", url };
    try {
      if (navigator.share) {
        await navigator.share(data);
        return;
      }
    } catch {
      return; // the person closed the share sheet
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: nothing else to do */
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      className={`rounded border border-brand-gold/30 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-brand-gold transition-colors duration-500 hover:bg-brand-gold hover:text-brand-on-gold ${className}`}
    >
      {copied ? accountCopy.linkCopied[language] : accountCopy.shareApp[language]}
    </button>
  );
}
