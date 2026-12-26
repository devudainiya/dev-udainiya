import { useEffect, useState } from "react";

import {
  FaGithub,
  FaLinkedin,
  FaMedium,
} from "react-icons/fa6";

import { FiMail } from "react-icons/fi";

import { TranslationSchema } from "../data/translations";
import { Link } from "react-router-dom";
import { openConsentSettings } from "../lib/consent";

interface FooterProps {
  t: TranslationSchema;
}

export default function Footer({ t, }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const quotes = [
    "Stories shape people.",
    "Every page carries a piece of the heart.",
    "Writing turns silence into meaning.",
    "A good story lingers long after the last line.",
    "Words have the power to change the world.",
  ];
  const initialQuoteIndex = Math.floor(Math.random() * quotes.length);
  const [quoteIndex, setQuoteIndex] = useState<number>(initialQuoteIndex);

  useEffect(() => {
    setQuoteIndex(Math.floor(Math.random() * quotes.length));
  }, []);

  return (
   <footer className="bg-brand-bg border-t border-brand-gold/10 py-12 px-4 mt-auto">
  <div className="max-w-3xl mx-auto text-center space-y-6">

    {/* Quote */}
    <p className="font-serif italic text-brand-text-secondary text-sm md:text-base">
      “{quotes[quoteIndex]}”
    </p>

    {/* Social Icons */}
    <div className="flex justify-center items-center gap-8 text-brand-gold">

      <a 
  href="https://github.com/devudainiya" 
  target="_blank" 
  rel="noopener noreferrer"
  aria-label="GitHub profile"
>
  <FaGithub aria-hidden="true" />
</a>

      <a
        href="https://www.linkedin.com/in/dev-udainiya-a9a72841b/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="linkedin profile"
      >
        <FaLinkedin aria-hidden="true" />
      </a>

      <a
        href="https://medium.com/@devudainiya"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Medium profile"
        className="hover:text-brand-text transition-all duration-300 hover:scale-110"
      >
        <FaMedium size={20} aria-hidden="true" />
      </a>

      <a
        href="mailto:devudainiya@outlook.com"
        aria-label="Email Dev Udainiya"
        className="hover:text-brand-text transition-all duration-300 hover:scale-110"
      >
        <FiMail size={20} aria-hidden="true" />
      </a>

    </div>

    {/* Divider */}
    <div className="w-24 h-px bg-brand-gold/20 mx-auto"></div>

    {/* Copyright */}
    <p className="font-mono text-xs text-brand-text-muted">
      © {currentYear} Dev Udainiya - All rights reserved.
    </p>

    {/* Tech */}
    <p className="font-mono text-[11px] tracking-widest uppercase text-brand-muted-gold">
      Made with React & TypeScript
    </p>

  </div>
      <nav aria-label="Legal" className="mx-auto mt-6 flex max-w-3xl flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 font-mono text-[11px] uppercase tracking-wider text-brand-text-muted">
        <Link to="/privacy" className="hover:text-brand-gold">Privacy</Link>
        <Link to="/terms" className="hover:text-brand-gold">Terms</Link>
        <Link to="/cookies" className="hover:text-brand-gold">Cookies</Link>
        <Link to="/grievance" className="hover:text-brand-gold">Grievance</Link>
        <Link to="/refunds" className="hover:text-brand-gold">Refunds</Link>
        <button type="button" onClick={openConsentSettings} className="uppercase tracking-wider hover:text-brand-gold">Cookie settings</button>
      </nav>
</footer>
  );
}
