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
import VimalPage from "./pages/VimalPage";

import { TranslationSchema } from "./data/translations";

interface AppRoutesProps {
  t: TranslationSchema;
}

export default function AppRoutes({ t }: AppRoutesProps) {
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

      <Route path="/articles" element={<EnglishWriting t={t} />} />

      <Route path="/hindi" element={<HindiWriting t={t} />} />
      
      <Route path="/hindi/vimal" element={<VimalPage t={t} />} />

      <Route path="/hindi/stories" element={<HindiStories t={t} />} />

      <Route path="/hindi/poetry" element={<HindiPoetry t={t} />} />

      <Route path="/novels" element={<Novel t={t} />} />

      <Route path="/contact" element={<Contact t={t} />} />
        </Routes>
  </motion.div>
</AnimatePresence>
  );
}