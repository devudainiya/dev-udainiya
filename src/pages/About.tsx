import { BookOpen, Award, FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { TranslationSchema } from "../data/translations";
import FadeSection from "../components/Fadesection";

interface AboutProps {
  t: TranslationSchema;
}

export default function About({ t }: AboutProps) {
  const navigate = useNavigate();
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-16">
      {/* Page Title */}
      <div className="text-center space-y-2">
        <h1 className="font-serif text-3xl md:text-4xl font-bold tracking-widest text-brand-gold uppercase">
          {t.aboutTitle}
        </h1>
        <div className="w-12 h-[2px] bg-brand-gold mx-auto"></div>
      </div>

      {/* Section 1: Who I Am */}
      <FadeSection>
      <section className="bg-brand-card border border-brand-gold/10 rounded-lg p-6 md:p-10 space-y-6 shadow-xl">
        <div className="flex items-center space-x-3 text-brand-gold">
          <Award className="w-6 h-6" />
          <h2 className="font-serif text-xl md:text-2xl font-semibold tracking-wide">
            {t.aboutS1Title}
          </h2>
        </div>
        <p className="font-sans text-brand-text-secondary leading-relaxed text-sm md:text-base font-light space-y-4">
          {t.aboutS1Body}
        </p>
      </section>
      </FadeSection>

      {/* Section 2: What I Write */}
      <FadeSection>
      <section className="bg-brand-card border border-brand-gold/10 rounded-lg p-6 md:p-10 space-y-6 shadow-xl">
        <div className="flex items-center space-x-3 text-brand-gold">
          <FileText className="w-6 h-6" />
          <h2 className="font-serif text-xl md:text-2xl font-semibold tracking-wide">
            {t.aboutS2Title}
          </h2>
        </div>
        <p className="font-sans text-brand-text-secondary leading-relaxed text-sm md:text-base font-light mb-6">
          {t.aboutS2Body}
        </p>
        <div className="flex flex-wrap gap-4 pt-4 border-t border-brand-gold/10">
          <button
            onClick={() => navigate("/articles")}
            className="px-4 py-2 text-xs font-mono tracking-wider text-brand-gold border border-brand-gold/30 rounded hover:bg-brand-gold/10 hover:text-brand-text transition-all duration-300 cursor-pointer"
          >
            {t.navWriting} (English) →
          </button>
          <button
            onClick={() => navigate("/hindi/stories")}
            className="px-4 py-2 text-xs font-mono tracking-wider text-brand-gold border border-brand-gold/30 rounded hover:bg-brand-gold/10 hover:text-brand-text transition-all duration-300 cursor-pointer"
          >
            {t.navHindi} (हिन्दी) →
          </button>
        </div>
      </section>
      </FadeSection>

      {/* Section 3: Currently Working On */}
      <section className="bg-brand-card border border-brand-gold/15 rounded-lg p-6 md:p-10 space-y-6 shadow-xl relative overflow-hidden">
        {/* Soft atmospheric gradient behind */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full blur-2xl"></div>
        
        <div className="flex items-center space-x-3 text-brand-gold">
          <BookOpen className="w-6 h-6" />
          <h2 className="font-serif text-xl md:text-2xl font-semibold tracking-wide">
            {t.aboutS3Title}
          </h2>
        </div>
        <div className="space-y-4">
          <h3 className="font-serif text-lg text-brand-text font-medium tracking-wider">
            {t.novelTitle}
          </h3>
          <p className="font-sans text-brand-text-secondary leading-relaxed text-sm md:text-base font-light">
            {t.aboutS3Body}
          </p>
          <div className="pt-4">
            <button
              onClick={() => navigate("/novels")}
              className="px-6 py-2.5 bg-brand-gold text-brand-on-gold text-xs font-sans font-semibold tracking-widest uppercase rounded hover:bg-brand-text hover:text-brand-bg transition-colors duration-300 shadow-md cursor-pointer"
            >
              Learn More & Join Waitlist
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
