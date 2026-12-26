import { Routes, Route } from "react-router-dom";
import type { Location } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

// Every page except Home loads on demand, so the first visit downloads far
// less code. They are fetched quietly while the browser is idle (below), so
// clicking around still feels instant.
const pageLoaders = {
  about: () => import("./pages/About"),
  writing: () => import("./pages/EnglishWriting"),
  article: () => import("./pages/ArticleReader"),
  hindi: () => import("./pages/HindiWriting"),
  stories: () => import("./pages/HindiStories"),
  poetry: () => import("./pages/HindiPoetry"),
  novel: () => import("./pages/Novel"),
  contact: () => import("./pages/Contact"),
  account: () => import("./pages/Account"),
  authConfirm: () => import("./pages/AuthConfirm"),
  privacy: () => import("./pages/legal/Privacy"),
  terms: () => import("./pages/legal/Terms"),
  cookies: () => import("./pages/legal/Cookies"),
  grievance: () => import("./pages/legal/Grievance"),
  refunds: () => import("./pages/legal/Refunds"),
  vimalLanding: () => import("./pages/vimal/VimalLanding"),
  vimalProfile: () => import("./pages/vimal/VimalProfile"),
  vimalCollection: () => import("./pages/vimal/VimalCollection"),
};

const About = lazy(pageLoaders.about);
const EnglishWriting = lazy(pageLoaders.writing);
const ArticleReader = lazy(pageLoaders.article);
const HindiWriting = lazy(pageLoaders.hindi);
const HindiStories = lazy(pageLoaders.stories);
const HindiPoetry = lazy(pageLoaders.poetry);
const Novel = lazy(pageLoaders.novel);
const Contact = lazy(pageLoaders.contact);
const Account = lazy(pageLoaders.account);
const AuthConfirm = lazy(pageLoaders.authConfirm);
const Privacy = lazy(pageLoaders.privacy);
const Terms = lazy(pageLoaders.terms);
const Cookies = lazy(pageLoaders.cookies);
const Grievance = lazy(pageLoaders.grievance);
const Refunds = lazy(pageLoaders.refunds);
const VimalLanding = lazy(pageLoaders.vimalLanding);
const VimalProfile = lazy(pageLoaders.vimalProfile);
const VimalCollection = lazy(pageLoaders.vimalCollection);

import { TranslationSchema } from "./data/translations";

interface AppRoutesProps {
  t: TranslationSchema;
  language: "en" | "hi";
  setLanguage: (lang: "en" | "hi") => void;
  /** Passed down by App so the page transition can freeze it during exit. */
  location: Location;
}
export default function AppRoutes({ t, language, setLanguage, location }: AppRoutesProps) {
  // Fetch the other pages in the background once the browser has nothing better to do.
  useEffect(() => {
    const warm = () => Object.values(pageLoaders).forEach((load) => void load());
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number })
      .requestIdleCallback;
    if (typeof idle === "function") {
      const id = idle.call(window, warm, { timeout: 4000 });
      return () => window.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(warm, 2500);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <Suspense fallback={<div className="min-h-[60vh]" aria-hidden="true" />}>
    <Routes location={location}>
      <Route path="/" element={<Home t={t} language={language} />} />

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

      <Route path="/novels" element={<Novel t={t} language={language} />} />

      <Route path="/contact" element={<Contact t={t} />} />
          <Route path="/account" element={<Account />} />
          <Route path="/auth/confirm" element={<AuthConfirm />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/cookies" element={<Cookies />} />
          <Route path="/grievance" element={<Grievance />} />
          <Route path="/refunds" element={<Refunds />} />

      {/* Catch-all — must stay last. Any path that doesn't match one of
          the routes above renders NotFound instead of a blank page. */}
      <Route path="*" element={<NotFound />} />
        </Routes>
    </Suspense>
  );
}
