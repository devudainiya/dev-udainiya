import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { TranslationSchema } from "../data/translations";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

import { HeroSearchBar } from "../components/navigation/archive/Herosearchbar";
import SplitReveal from "../components/SplitReveal";
import CursorGlow from "../components/CursorGlow";
import FadeSection from "../components/Fadesection";
import ScrollCue from "../components/home/ScrollCue";
import PhraseScene, { PhraseLink } from "../components/home/PhraseScene";
import LatestWork from "../components/home/LatestWork";
import NovelShelf from "../components/home/NovelShelf";
import ExploreRows from "../components/home/ExploreRows";
import { homeCopy } from "../data/homeCopy";


interface HomeProps {
  t: TranslationSchema;
  language?: "en" | "hi";
}

export default function Home({ t, language = "en" }: HomeProps) {
  const navigate = useNavigate();
  const reduce = useReducedMotion();

  // The hero drifts up and softens as you scroll away from it.
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroProgress, [0, 1], [0, -70]);
  const heroFade = useTransform(heroProgress, [0, 0.75, 1], [1, 0.15, 0.15]);

  // The bio ("I write stories. I study power. I build systems.") is walked
  // through one sentence at a time in the pinned scene below the hero.
  const phrases = (t.homeBio.match(/[^.।!?]+[.।!?]?/g) ?? []).map((p) => p.trim()).filter(Boolean);
  // ✏️ Where each sentence leads, by position: 1st → Novel, 2nd → Writing, 3rd → About.
  const phraseLinks: PhraseLink[] = [
    { to: "/novels", label: t.navNovel },
    { to: "/articles", label: t.navWriting },
    { to: "/about", label: t.navAbout },
  ];

  return (
    <div className="relative">
    <section
      ref={heroRef}
      className="relative flex flex-col items-center justify-center min-h-[calc(100svh-6rem)] px-4 text-center overflow-hidden"
    >
      {/* Premium Background */}
      <div className="absolute inset-0 -z-10">

        {/* Paper Texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(176,138,46,.12) .5px, transparent .5px)",
            backgroundSize: "26px 26px",
          }}
        />

        {/* Animated Glow */}
        <div
          className="absolute top-24 left-1/2 -translate-x-1/2
          w-[700px]
          h-[700px]
          rounded-full
          animate-goldGlow
          bg-brand-gold/10
          blur-[120px]"
        />

        {/* Soft light that follows a mouse pointer (hidden on touch / reduced motion) */}
        <CursorGlow />

        {/* Corner Decorations */}
        <div className="absolute left-8 top-8 w-14 h-14 border-l border-t border-brand-gold/20"></div>
        <div className="absolute right-8 top-8 w-14 h-14 border-r border-t border-brand-gold/20"></div>
        <div className="absolute left-8 bottom-8 w-14 h-14 border-l border-b border-brand-gold/20"></div>
        <div className="absolute right-8 bottom-8 w-14 h-14 border-r border-b border-brand-gold/20"></div>

      </div>

      <motion.div
        style={reduce ? undefined : { y: heroY, opacity: heroFade }}
        className="relative max-w-2xl mx-auto space-y-8 z-10"
      >

        <SplitReveal
          as="h1"
          text={t.homeTitle}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium tracking-wide text-brand-gold drop-shadow-sm"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="font-mono text-xs md:text-sm tracking-widest text-brand-muted-gold uppercase"
        >
          {t.homeSubtitle}
        </motion.p>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 80 }}
          transition={{ delay: 1.1, duration: 1 }}
          className="h-px bg-brand-gold/30 mx-auto"
        />

        {/* Search — sits below the name/subtitle/divider group and above
            the bio quote, per the requested placement. delay=2 so it
            appears a beat after everything else has settled. */}
        <HeroSearchBar
          delay={2}
          onSearch={(query) => {
            navigate(`/articles?search=${encodeURIComponent(query)}`);
          }}
          onResultSelect={(result) => {
            if (result.external) {
              window.location.href = result.path;
              return;
            }
            navigate(result.path);
          }}
        />

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="font-sans text-lg md:text-xl text-brand-text-secondary leading-relaxed font-light italic"
        >
          "{t.homeBio}"
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6"
        >
          <button
            onClick={() => navigate("/articles")}
            className="w-full sm:w-auto px-10 py-3.5 bg-brand-gold text-brand-on-gold font-sans font-semibold tracking-wider text-xs uppercase rounded transition-all duration-500 hover:scale-105 hover:shadow-xl shadow-brand-gold/20"
          >
            {t.btnReadWork}
          </button>

          <button
            onClick={() => navigate("/about")}
            className="w-full sm:w-auto px-10 py-3.5 border border-brand-gold/50 text-brand-gold rounded transition-all duration-500 hover:scale-105 hover:border-brand-text hover:text-brand-text"
          >
            {t.btnAboutMe}
          </button>
        </motion.div>

      </motion.div>

      <ScrollCue language={language} />
    </section>

    <PhraseScene phrases={phrases} links={phraseLinks} language={language} />
    <LatestWork language={language} />
    <NovelShelf t={t} language={language} />
    <ExploreRows t={t} language={language} />

    <section className="max-w-3xl mx-auto px-4 py-28 text-center space-y-10">
      <FadeSection>
        <p
          className="font-serif text-3xl md:text-5xl text-brand-gold leading-snug"
          style={language === "hi" ? { lineHeight: 1.5 } : undefined}
        >
          {homeCopy.closingLine[language]}
        </p>
      </FadeSection>
      <FadeSection delay={0.15}>
        <button
          onClick={() => navigate("/contact")}
          className="px-10 py-3.5 bg-brand-gold text-brand-on-gold font-sans font-semibold tracking-wider text-xs uppercase rounded transition-all duration-500 hover:scale-105"
        >
          {t.navContact}
        </button>
      </FadeSection>
    </section>
    </div>
  );
}
