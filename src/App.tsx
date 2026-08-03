import { useState, useEffect, useMemo } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AppRoutes from "./AppRoutes";
import { translations } from "./data/translations";
import Loader from "./components/Loader";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { usePageMeta } from "./hooks/usePageMeta";

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Shortened from 2200ms — this gate was blocking first paint entirely
    // and was the single largest contributor to LCP in Lighthouse. 1300ms
    // still lets the full name/tagline/bar sequence in Loader.tsx play out
    // (now tuned to finish just before this fires) without holding the
    // real page hostage for over two seconds.
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1300);

    return () => clearTimeout(timer);
  }, []);

  const [language, setLanguage] = useState<"en" | "hi">("en");
  const [theme, setTheme] = useState<"dark" | "light" | "eyeprotection" | "bw">("light");

  const t = useMemo(() => translations[language], [language]);
  const location = useLocation();
  usePageMeta(location.pathname);
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, [location.pathname, prefersReducedMotion]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    // Wrapping the loading/loaded swap in AnimatePresence so Loader's own
    // exit={{ opacity: 0 }} actually plays. It previously sat behind a
    // plain `if (loading) return <Loader />` with no AnimatePresence
    // ancestor, so that exit animation was declared but never ran — the
    // loader just hard-cut instead of fading out.
    <AnimatePresence mode="wait">
      {loading ? (
        <Loader key="loader" />
      ) : (
        <motion.div
          key="site"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: prefersReducedMotion ? 0.15 : 0.4 }}
          className="flex flex-col min-h-screen bg-brand-bg text-brand-text selection:bg-brand-gold/30 selection:text-brand-gold transition-colors duration-400"
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[300] focus:rounded focus:border focus:border-brand-gold/40 focus:bg-brand-card focus:px-3 focus:py-2 focus:text-sm focus:text-brand-gold"
          >
            Skip to content
          </a>

          <>
            {/* Paper Texture */}
            <div
              className="fixed inset-0 pointer-events-none"
              style={{
                opacity: 0.025,
                backgroundImage: `
                  radial-gradient(circle at 25% 25%, rgba(176,138,46,0.05) 1px, transparent 1px),
                  radial-gradient(circle at 75% 75%, rgba(176,138,46,0.03) 1px, transparent 1px)
                `,
                backgroundSize: "32px 32px",
              }}
            />
          </>
          <Navbar
            currentLanguage={language}
            setLanguage={setLanguage}
            currentTheme={theme}
            setTheme={setTheme}
            t={t}
          />

          <main id="main-content" className="flex-grow pt-24 pb-12 overflow-x-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{
                  opacity: 0,
                  y: 32,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -14,
                }}
                transition={{
                  duration: prefersReducedMotion ? 0.2 : 0.75,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <AppRoutes t={t} language={language} setLanguage={setLanguage} />
              </motion.div>
            </AnimatePresence>
          </main>

          <Footer t={t} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
