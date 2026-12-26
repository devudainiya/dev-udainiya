import { Link } from "react-router-dom";
import { useState } from "react";
import { Mail, Copy, Check, Loader2, CheckCircle, AlertCircle, Send } from "lucide-react";
import { TranslationSchema } from "../data/translations";
import { supabase, supabaseConfigError } from "../lib/supabase";

interface ContactProps {
  t: TranslationSchema;
}

type FormStatus = "idle" | "loading" | "success" | "error";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact({ t }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const emailAddress = "devudainiya@outlook.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // ---- contact form state ----
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedbackMsg, setFeedbackMsg] = useState("");
  const [lastSubmissionKey, setLastSubmissionKey] = useState<string | null>(null);

  const normalizeEmail = (value: string) => value.trim().toLowerCase();
  const isValidEmail = (value: string) => EMAIL_PATTERN.test(value);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const cleanName = name.trim();
    const cleanEmail = normalizeEmail(email);
    const cleanMessage = message.trim();

    // ---- validation ----
    if (!cleanName) {
      setStatus("error");
      setFeedbackMsg("Please enter your name.");
      return;
    }
    if (!isValidEmail(cleanEmail)) {
      setStatus("error");
      setFeedbackMsg("Please enter a valid email address.");
      return;
    }
    if (!cleanMessage || cleanMessage.length < 10) {
      setStatus("error");
      setFeedbackMsg("Please write a message of at least 10 characters.");
      return;
    }

    // ---- duplicate-submit guard (prevents double-click / accidental resend) ----
    const submissionKey = `${cleanEmail}::${cleanMessage}`;
    if (status === "loading" || (status === "success" && submissionKey === lastSubmissionKey)) {
      return;
    }

    if (supabaseConfigError) {
      console.error("Supabase configuration error:", supabaseConfigError);
      setStatus("error");
      setFeedbackMsg("Message service is temporarily unavailable. Please email me directly instead.");
      return;
    }

    setStatus("loading");
    setFeedbackMsg("");

    try {
      // Safe insert: the anon key can only INSERT into this table (see
      // the RLS policy in supabase/contact_messages.sql) — it can never
      // read, update, or delete rows, so no visitor's message or email
      // is ever exposed back to the client. created_at is set by the
      // database default (now()), never trusted from the client.
      const { error } = await supabase.from("contact_messages").insert({
        name: cleanName,
        email: cleanEmail,
        message: cleanMessage,
      });

      if (error) {
        console.error("Supabase contact insert error:", error);
        if (error.code === "23505") {
          // Unique constraint on (email, message) — the exact same
          // message from the exact same email was already submitted.
          setStatus("error");
          setFeedbackMsg("You've already sent this exact message — I'll get back to you soon!");
        } else {
          setStatus("error");
          setFeedbackMsg("Could not send your message. Please try again or email me directly.");
        }
        return;
      }

      setStatus("success");
      setFeedbackMsg("Message sent — thank you! I reply within 48 hours.");
      setLastSubmissionKey(submissionKey);
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      console.error("Network error while sending contact message:", err);
      setStatus("error");
      setFeedbackMsg("Could not connect to the message service. Please try again later.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 py-12 text-center">
      <div className="w-full max-w-xl mx-auto space-y-10 bg-brand-card border border-brand-gold/20 rounded-xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
        {/* Decorative corner accents */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-brand-gold/40"></div>
        <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-brand-gold/40"></div>
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-brand-gold/40"></div>
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-brand-gold/40"></div>

        <div className="space-y-3">
          <Mail className="w-8 h-8 text-brand-gold mx-auto" />
          <h1 className="font-serif text-3xl md:text-4xl font-bold tracking-widest text-brand-gold uppercase">
            {t.contactTitle}
          </h1>
          <div className="w-12 h-[1px] bg-brand-gold/30 mx-auto"></div>
        </div>

        <p className="font-sans text-sm md:text-base text-brand-text-secondary font-light leading-relaxed">
          {t.contactTagline}
        </p>

        {/* Email Display Card */}
        <div className="bg-brand-bg/80 border border-brand-gold/10 rounded-lg p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left space-y-1">
            <span className="text-[10px] font-mono text-brand-muted-gold uppercase tracking-wider block">
              {t.contactEmailLabel}
            </span>
            <a
              href={`mailto:${emailAddress}`}
              className="font-serif text-lg md:text-xl text-brand-text hover:text-brand-gold transition-colors duration-200 break-all"
            >
              {emailAddress}
            </a>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-2 border border-brand-gold/30 hover:border-brand-gold text-xs font-mono tracking-wider text-brand-gold hover:text-brand-text rounded bg-transparent transition-all duration-300 cursor-pointer w-full sm:w-auto justify-center"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="flex-grow h-px bg-brand-gold/15"></div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-brand-muted-gold/70">or</span>
          <div className="flex-grow h-px bg-brand-gold/15"></div>
        </div>

        {/* Contact Form */}
        <div className="text-left space-y-4">
          <h2 className="font-serif text-lg text-brand-text tracking-wide text-center">Send a Message</h2>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={status === "loading"}
              className="w-full bg-brand-bg border border-brand-gold/40 focus:border-brand-gold text-brand-text rounded px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-brand-gold transition-all font-sans"
              required
            />
            <input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === "loading"}
              className="w-full bg-brand-bg border border-brand-gold/40 focus:border-brand-gold text-brand-text rounded px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-brand-gold transition-all font-sans"
              required
            />
            <textarea
              placeholder="Your message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={status === "loading"}
              rows={4}
              className="w-full bg-brand-bg border border-brand-gold/40 focus:border-brand-gold text-brand-text rounded px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-brand-gold transition-all font-sans resize-none"
              required
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full px-6 py-3 bg-brand-gold text-brand-on-gold hover:bg-brand-text hover:text-brand-bg transition-colors text-xs md:text-sm font-sans font-bold uppercase tracking-wider rounded flex items-center justify-center gap-2 cursor-pointer disabled:opacity-55"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        <p className="mt-3 text-center font-sans text-xs leading-relaxed text-brand-text-muted">
          I use your name, email and message only to reply to you. See the <Link to="/privacy" className="underline underline-offset-4 hover:text-brand-gold">Privacy Policy</Link>.
        </p>

          {status === "success" && (
            <div className="flex items-center justify-center gap-2 text-emerald-400 font-sans text-xs md:text-sm bg-emerald-500/5 border border-emerald-500/20 py-2.5 px-4 rounded-md">
              <CheckCircle className="w-4 h-4 flex-shrink-0" />
              <span>{feedbackMsg}</span>
            </div>
          )}

          {status === "error" && (
            <div className="flex items-center justify-center gap-2 text-red-400 font-sans text-xs md:text-sm bg-red-500/5 border border-red-500/20 py-2.5 px-4 rounded-md">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{feedbackMsg}</span>
            </div>
          )}
        </div>

        {/* Muted instruction block */}
        <div className="pt-2">
          <span className="text-[10px] font-mono text-brand-muted-gold/50 uppercase tracking-widest block">
            REPLY GUARANTEED WITHIN 48 HOURS
          </span>
        </div>
      </div>
    </div>
  );
}
