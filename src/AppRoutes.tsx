import { Routes, Route } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import EnglishWriting from "./pages/EnglishWriting";
import HindiWriting from "./pages/HindiWriting";
import HindiStories from "./pages/HindiStories";
import HindiPoetry from "./pages/HindiPoetry";
import Novel from "./pages/Novel";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import VimalLanding from "./pages/vimal/VimalLanding";
import VimalProfile from "./pages/vimal/VimalProfile";
import VimalCollection from "./pages/vimal/VimalCollection";
import ArticleReader from "./pages/ArticleReader";
import { TranslationSchema } from "./data/translations";
import GetApp from "./pages/GetApp";

interface AppRoutesProps {
  t: TranslationSchema;
  language: "en" | "hi";
  setLanguage: (lang: "en" | "hi") => void;
}
export default function AppRoutes({ t, language, setLanguage }: AppRoutesProps) {
    const location = useLocation();
  return (
    <AnimatePresence mode="wait">
  <motion.div
    key={location.pathname}
    initial={{
      opacity: 0,
      y: 20,
    }}
    animate={{
      opacity: 1,
      y: 0,
    }}
    exit={{
      opacity: 0,
      y: -20,
    }}
    transition={{
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    }}
  >
    <Routes location={location}>
      <Route path="/" element={<Home t={t} />} />

      <Route path="/about" element={<About t={t} />} />

      <Route path="/articles" element={<EnglishWriting t={t} language={language} setLanguage={setLanguage} />} />
{/* NEW — per-article slug route, used for real shareable links + OG previews */}
<Route path="/articles/:slug" element={<ArticleReader t={t} language={language} />} />
      <Route path="/hindi" element={<HindiWriting t={t} />} />
      
      <Route
  path="/hindi/vimal"
  element={<VimalLanding t={t} />}
/>

<Route
  path="/hindi/vimal/profile"
  element={<VimalProfile t={t} />}
/>

<Route
  path="/hindi/vimal/collection"
  element={<VimalCollection t={t} />}
/>
{/* NEW — per-work slug route, deep-links straight into the reader */}
<Route
  path="/hindi/vimal/collection/:slug"
  element={<VimalCollection t={t} />}
/>

      <Route path="/hindi/stories" element={<HindiStories t={t} />} />
      {/* NEW — per-story slug route, deep-links straight into the reader */}
      <Route path="/hindi/stories/:slug" element={<HindiStories t={t} />} />

      <Route path="/hindi/poetry" element={<HindiPoetry t={t} />} />
      {/* NEW — per-poem slug route, deep-links straight into the reader */}
      <Route path="/hindi/poetry/:slug" element={<HindiPoetry t={t} />} />

      <Route path="/novels" element={<Novel t={t} />} />

      <Route path="/contact" element={<Contact t={t} />} />
<Route path="/app" element={<GetApp t={t} />} />
      {/* Catch-all — must stay last. Any path that doesn't match one of
          the routes above renders NotFound instead of a blank page. */}
      <Route path="*" element={<NotFound />} />
        </Routes>
  </motion.div>
</AnimatePresence>
  );
}
