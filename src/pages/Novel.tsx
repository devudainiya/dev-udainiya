import FadeSection from "../components/Fadesection";
import { Link } from "react-router-dom";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { Mail, Loader2, CheckCircle, AlertCircle, BookOpen, Users } from "lucide-react";
import { TranslationSchema } from "../data/translations";
import { supabase, supabaseConfigError } from "../lib/supabase";
import { motion, useReducedMotion } from "framer-motion";
import ScrollLine from "../components/ScrollLine";
import DemoChapterReader from "../components/DemoChapterReader";
import { aparibhashit, DemoChapter } from "../data/novels";

interface NovelProps {
  t: TranslationSchema;
  language?: "en" | "hi";
}

export default function Novel({ t, language = "en" }: NovelProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [openChapter, setOpenChapter] = useState<DemoChapter | null>(null);
  const closeChapter = useCallback(() => setOpenChapter(null), []);
  const hindi = aparibhashit;
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedbackMsg, setFeedbackMsg] = useState("");
  const [waitingListCount, setWaitingListCount] = useState<number | null>(null);
  const [submittingEmail, setSubmittingEmail] = useState<string | null>(null);

  const normalizeEmail = (value: string) => value.trim().toLowerCase();

  const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  // Fetch current waitlist count to provide rich Supabase feedback
  const fetchCount = async () => {
    if (supabaseConfigError) {
      console.error("Supabase configuration error:", supabaseConfigError);
      return;
    }

    try {
      const { count, error } = await supabase
        .from("subscribers")
        .select("*", { count: "exact", head: true });

      if (error) {
        console.error("Supabase waitlist count error:", error);
        return;
      }

      setWaitingListCount(count);
    } catch (error) {
      console.error("Network error while fetching waitlist count:", error);
    }
  };

  useEffect(() => {
    fetchCount();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = normalizeEmail(email);

    if (!isValidEmail(cleanEmail)) {
      setStatus("error");
      setFeedbackMsg("Please enter a valid email address.");
      return;
    }

    if (status === "loading" && submittingEmail === cleanEmail) {
      console.warn("Duplicate waitlist submission prevented:", cleanEmail);
      return;
    }

    if (supabaseConfigError) {
      console.error("Supabase configuration error:", supabaseConfigError);
      setStatus("error");
      setFeedbackMsg("Subscription setup is incomplete. Please try again later.");
      return;
    }

    setStatus("loading");
    setFeedbackMsg("");
    setSubmittingEmail(cleanEmail);

    try {
      const { error } = await supabase
        .from("subscribers")
        .insert({ email: cleanEmail });

      if (error) {
        console.error("Supabase waitlist insert error:", error);
        setStatus("error");
        setFeedbackMsg(
          error.code === "23505"
            ? "You are already on the waiting list! Thank you."
            : "Could not join the waiting list. Please try again."
        );
        return;
      }

      setStatus("success");
      setFeedbackMsg(t.novelSuccessMsg);
      setEmail("");
      await fetchCount(); // Update the count in-place
    } catch (error) {
      console.error("Network error while joining waitlist:", error);
      setStatus("error");
      setFeedbackMsg("Could not connect to the subscription service. Please try again later.");
    } finally {
      setSubmittingEmail(null);
    }
  };

  // Static chapters layout for rich content structure
  const chapters = [
    { num: "I", title: "At the Edge of the Endless Sea", status: "Completed" },
    { num: "II", title: "A Morning That Felt Like Dying Light", status: "Completed" },
    { num: "III", title: "The Wall No One Crosses", status: "Completed" },
    { num: "IV", title: "From the Edge to the Heart", status: "Drafting" },
  ];

  return (
    <div ref={pageRef} className="relative max-w-4xl mx-auto px-4 py-12 space-y-16">
      <ScrollLine targetRef={pageRef} />
      <FadeSection>
      {/* Novel Visual Header */}
      <div className="relative rounded-xl border border-brand-gold/20 bg-brand-card p-8 md:p-12 shadow-2xl overflow-hidden flex flex-col md:flex-row gap-8 items-center">
        {/* Soft atmospheric amber light */}
        <div className="absolute -top-20 -left-20 w-52 h-52 bg-brand-gold/5 rounded-full blur-3xl"></div>

        {/* Dynamic Stylized Book Cover Mockup */}
        <div className="w-48 h-72 bg-brand-bg border-2 border-brand-gold rounded-md shadow-2xl flex flex-col justify-between p-4 flex-shrink-0 group relative overflow-hidden">
          {/* Cover Border Accent */}
          <div className="absolute inset-2 border border-brand-gold/20"></div>
          
          <div className="text-center z-10 pt-4">
            <span className="font-mono text-[8px] tracking-widest text-brand-muted-gold uppercase block mb-1">
              DEV UDAINIYA
            </span>
            <div className="h-[1px] w-8 bg-brand-gold/30 mx-auto mb-4"></div>
            <p className="font-serif text-lg leading-tight font-bold text-brand-text tracking-widest">
              BEYOND
            </p>
            <p className="font-serif text-lg leading-tight font-bold text-brand-text tracking-widest">
              THE LINE
            </p>
          </div>

          <div className="text-center z-10 pb-4">
            <span className="font-mono text-[7px] tracking-widest text-brand-muted-gold uppercase block">
              BOOK ONE
            </span>
            <span className="font-sans text-[7px] text-brand-text-muted block mt-1">
              Science Fiction
            </span>
          </div>
        </div>

        {/* Title Details */}
        <div className="space-y-4 flex-grow">
          <span className="text-[10px] font-mono uppercase tracking-widest text-brand-muted-gold">
            NEW SCI-FI PROJECT
          </span>
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold tracking-wider text-brand-gold">
            {t.novelTitle}
          </h1>
          <h2 className="font-serif text-base md:text-lg text-brand-text font-medium italic tracking-wide">
            {t.novelSubtitle}
          </h2>
          <p className="font-sans text-sm text-brand-text-secondary leading-relaxed font-light">
            {t.novelDesc}
          </p>

          {/* Status Bar */}
          <div className="space-y-2 pt-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-brand-text-secondary">{t.novelStatusLabel}:</span>
              <span className="text-brand-gold font-semibold">{t.novelStatusVal}</span>
            </div>
            {/* Dynamic visual bar progress */}
            <div className="w-full h-2 bg-brand-bg border border-brand-gold/15 rounded-full overflow-hidden">
              <div className="h-full bg-brand-gold rounded-full w-1/5"></div>
            </div>
            <div className="flex justify-between text-[10px] font-mono text-brand-text-muted">
              <span>First Draft</span>
              <span>20% Drafted</span>
              <span>Ready for Review</span>
            </div>
          </div>
        </div>
      </div>
        </FadeSection>
<FadeSection>
      {/* Chapters Outline Block */}
      <div className="bg-brand-card/50 border border-brand-gold/10 rounded-lg p-6 md:p-8 space-y-6">
        <h2 className="font-serif text-xl font-semibold tracking-wide text-brand-text flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-brand-gold" />
          <span>Chapter Outline & Progress Updates</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {chapters.map((ch, idx) => (
            <div key={idx} className="bg-brand-bg/50 border border-brand-gold/10 rounded p-4 flex items-center justify-between text-xs font-mono">
              <div className="space-y-1">
                <span className="text-brand-muted-gold block">Chapter {ch.num}</span>
                <span className="text-brand-text font-sans text-sm font-light">{ch.title}</span>
              </div>
              <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${ch.status === "Completed" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-brand-gold/10 text-brand-gold border border-brand-gold/20 animate-pulse"}`}>
                {ch.status}
              </span>
            </div>
          ))}
        </div>
      </div>
      </FadeSection>
 
      {/* ───────── Second novel: अपरिभाषित (all text lives in data/novels.ts) ───────── */}
      <FadeSection>
        <div className="relative rounded-xl border border-brand-gold/20 bg-brand-card p-8 md:p-12 shadow-2xl overflow-hidden flex flex-col md:flex-row gap-8 items-center">
          <div className="absolute -bottom-20 -right-20 w-52 h-52 bg-brand-gold/5 rounded-full blur-3xl"></div>

          {/* Cover */}
          <motion.div
            whileHover={reduceMotion ? undefined : { y: -6, rotate: -1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="w-48 h-72 bg-brand-bg border-2 border-brand-gold rounded-md shadow-2xl flex flex-col justify-between p-4 flex-shrink-0 relative overflow-hidden"
          >
            <div className="absolute inset-2 border border-brand-gold/20"></div>
            <div className="text-center z-10 pt-4">
              <span className="font-mono text-[8px] tracking-widest text-brand-muted-gold uppercase block mb-1">
                DEV UDAINIYA
              </span>
              <div className="h-[1px] w-8 bg-brand-gold/30 mx-auto mb-6"></div>
              <p
                lang="hi"
                className="text-3xl leading-tight font-bold text-brand-text"
                style={{ fontFamily: '"Tiro Devanagari Hindi", "Noto Serif Devanagari", "Mukta", "Nirmala UI", serif' }}
              >
                {hindi.titleHi}
              </p>
            </div>
            <div className="text-center z-10 pb-4">
              <span className="font-sans text-[8px] text-brand-text-muted block mt-1">
                {hindi.coverGenre[language]}
              </span>
            </div>
          </motion.div>

          {/* Details */}
          <div className="space-y-4 flex-grow">
            <span className="text-[10px] font-mono uppercase tracking-widest text-brand-muted-gold">
              {hindi.tag[language]}
            </span>
            <h2
              lang="hi"
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-gold"
              style={{ fontFamily: '"Tiro Devanagari Hindi", "Noto Serif Devanagari", "Mukta", "Nirmala UI", serif' }}
            >
              {hindi.titleHi}
            </h2>
            <p className="font-serif text-base md:text-lg text-brand-text font-medium italic tracking-wide">
              {hindi.titleEn}
            </p>
            <p className="font-sans text-sm text-brand-text-secondary leading-relaxed font-light">
              {hindi.description[language]}
            </p>
            <div className="flex justify-between items-center text-xs font-mono pt-2">
              <span className="text-brand-text-secondary">{hindi.statusLabel[language]}:</span>
              <span className="text-brand-gold font-semibold">{hindi.status[language]}</span>
            </div>
          </div>
        </div>
      </FadeSection>

      <FadeSection>
        <div className="bg-brand-card/50 border border-brand-gold/10 rounded-lg p-6 md:p-8 space-y-6">
          <h2 className="font-serif text-xl font-semibold tracking-wide text-brand-text flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-brand-gold" />
            <span>{hindi.demoHeading[language]}</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {hindi.demoChapters.map((ch) => {
              const ready = ch.text.trim().length > 0;
              return (
                <button
                  key={ch.id}
                  type="button"
                  disabled={!ready}
                  aria-haspopup="dialog"
                  onClick={() => setOpenChapter(ch)}
                  className="text-left bg-brand-bg/50 border border-brand-gold/10 rounded p-4 flex items-center justify-between text-xs font-mono transition-all duration-500 enabled:hover:border-brand-gold/50 enabled:hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span className="space-y-1">
                    <span className="text-brand-muted-gold block">{ch.label[language]}</span>
                    {ch.title && (
                      <span lang="hi" className="text-brand-text text-sm font-light block">
                        {ch.title}
                      </span>
                    )}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold border border-brand-gold/30 text-brand-gold">
                    {ready ? (language === "hi" ? "पढ़ें" : "Read") : language === "hi" ? "जल्द आ रहा है" : "Coming soon"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </FadeSection>

      <DemoChapterReader
        chapter={openChapter}
        language={language}
        bookTitle={hindi.titleHi}
        onClose={closeChapter}
      />

      {/* Newsletter Signup Form */}
      <div className="bg-brand-card border border-brand-gold/30 rounded-xl p-6 md:p-10 space-y-6 max-w-2xl mx-auto shadow-xl text-center">
        <Mail className="w-8 h-8 text-brand-gold mx-auto" />
        
        <div className="space-y-2">
          <h2 className="font-serif text-xl md:text-2xl font-bold text-brand-text tracking-wide">
            {t.novelSignupTitle}
          </h2>
          <p className="font-sans text-xs md:text-sm text-brand-text-secondary font-light">
            Stay updated with Dev's writing progress and launch dates for both novels.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
          <input
            type="email"
            placeholder={t.novelEmailPlaceholder}
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            disabled={status === "loading"}
            className="flex-grow bg-brand-bg border border-brand-gold/40 focus:border-brand-gold text-brand-text rounded px-4 py-3 text-xs md:text-sm outline-none focus:ring-1 focus:ring-brand-gold transition-all font-sans"
            required
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="px-6 py-3 bg-brand-gold text-brand-on-gold hover:bg-brand-text hover:text-brand-bg transition-colors text-xs md:text-sm font-sans font-bold uppercase tracking-wider rounded flex items-center justify-center gap-2 cursor-pointer disabled:opacity-55"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Joining...</span>
              </>
            ) : (
              <span>{t.novelSubscribeBtn}</span>
            )}
          </button>
        </form>
        <p className="mt-3 text-center font-sans text-xs leading-relaxed text-brand-text-muted">
          By subscribing you agree to receive updates about my writing by email. Unsubscribe any time by writing to me. See the <Link to="/privacy" className="underline underline-offset-4 hover:text-brand-gold">Privacy Policy</Link>.
        </p>

        {/* Feedback Alerts */}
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

        {/* Real waitlist count indicator */}
        {waitingListCount !== null && waitingListCount > 0 && (
          <div className="flex items-center justify-center gap-1.5 text-xs font-mono text-brand-muted-gold pt-2">
            <Users className="w-3.5 h-3.5" />
            <span>Join {waitingListCount} other reader{waitingListCount === 1 ? "" : "s"} on the priority list.</span>
          </div>
        )}
      </div>
    </div>
  );
}
