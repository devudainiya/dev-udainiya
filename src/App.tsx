import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AppRoutes from "./AppRoutes";
import { translations } from "./data/translations";
import Loader from "./components/Loader";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "react-router-dom";

export default function App() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  const [language, setLanguage] = useState<"en" | "hi">("en");
  const [theme, setTheme] = useState<"dark" | "light" | "eyeprotection" | "bw">("light");

  const t = translations[language];
const location = useLocation();
useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}, [location.pathname]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);



  // 👇 This is what was missing
  if (loading) {
    return <Loader />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-brand-bg text-brand-text selection:bg-brand-gold/30 selection:text-brand-gold transition-colors duration-400">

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

      <main className="flex-grow pt-24 pb-12 overflow-x-hidden">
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
  duration: 0.75,
  ease: [0.16, 1, 0.3, 1],
}}
    >
      <AppRoutes t={t} />
    </motion.div>
  </AnimatePresence>
</main>

      <Footer t={t} 
      />
    </div>
  );
}
