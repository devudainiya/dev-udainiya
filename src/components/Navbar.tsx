import { useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, LayoutGroup, AnimatePresence } from "framer-motion";
import { Menu, X, Globe, Sun, Moon, Eye, Contrast } from "lucide-react";
import { TranslationSchema } from "../data/translations";
import ArchiveScroll from "./navigation/archive/ArchiveScroll";

interface NavbarProps {
  currentLanguage: "en" | "hi";
  setLanguage: (lang: "en" | "hi") => void;
  currentTheme: "dark" | "light" | "eyeprotection" | "bw";
  setTheme: (theme: "dark" | "light" | "eyeprotection" | "bw") => void;
  t: TranslationSchema;
}

export default function Navbar({
  currentLanguage,
  setLanguage,
  currentTheme,
  setTheme,
  t,
}: NavbarProps) {

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileHindiOpen, setMobileHindiOpen] = useState(false);
  const [mobileWritingOpen, setMobileWritingOpen] = useState(false);
const [mobileVimalOpen, setMobileVimalOpen] = useState(false);

// Tracks which desktop nav item is currently hovered
const [hoveredItem, setHoveredItem] = useState<string | null>(null);
const [showArchive, setShowArchive] = useState(false);
const openTimer = useRef<number | null>(null);
const closeTimer = useRef<number | null>(null);

const navigate = useNavigate();
const location = useLocation();

  const navItems = [
  { path: "/about", label: t.navAbout },
  { path: "/articles", label: t.navWriting },
  {
    path: "/hindi",
    label: t.navHindi,
    hasDropdown: true,
  },
  { path: "/novels", label: t.navNovel },
  { path: "/contact", label: t.navContact },
];

  const handleNavClick = (path: string) => {
  navigate(path);
  setMobileMenuOpen(false);
};

  const toggleLanguage = () => {
    setLanguage(currentLanguage === "en" ? "hi" : "en");
  };
const openArchive = () => {
  if (closeTimer.current) {
    clearTimeout(closeTimer.current);
  }

  openTimer.current = window.setTimeout(() => {
    setShowArchive(true);
  }, 300);
};

const closeArchive = () => {
  if (openTimer.current) {
    clearTimeout(openTimer.current);
  }

  closeTimer.current = window.setTimeout(() => {
    setShowArchive(false);
  }, 1000);
};

const cancelClose = () => {
  if (closeTimer.current) {
    clearTimeout(closeTimer.current);
  }
};

const finishClose = () => {
  closeArchive();
};

const handleArchiveHoverStart = () => {
  setHoveredItem("/hindi");
  openArchive();
};

const handleArchiveHoverEnd = () => {
  setHoveredItem(null);
  closeArchive();
};

const handleArchiveMenuEnter = () => {
  cancelClose();
  handleArchiveHoverStart();
};

const handleArchiveMenuLeave = () => {
  handleArchiveHoverEnd();
};

  return (
    <motion.nav
  initial={{ y: -60, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{
    type: "spring",
    stiffness: 400,
    damping: 24,
}}
  className="fixed top-0 left-0 right-0 z-50 bg-brand-bg/95 backdrop-blur-md border-b border-brand-gold/20 px-4 md:px-8 py-4 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo / Author Name */}
        <button
          onClick={() => handleNavClick("/")}
          className="text-left cursor-pointer focus:outline-none"
        >
          <span className="font-serif text-lg md:text-xl font-bold tracking-widest text-brand-gold hover:text-brand-text transition-colors duration-300">
            DEV UDAINIYA
          </span>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <LayoutGroup>
  <ul className="flex items-center space-x-[2.25rem]">

  {navItems.map((item) => (

    <li
  key={item.path}
  className="relative"
      onMouseEnter={() => {
  setHoveredItem(item.path);

  if (item.path === "/hindi") {
    handleArchiveHoverStart();
  }
}}

onMouseLeave={() => {
  setHoveredItem(null);

  if (item.path === "/hindi") {
    handleArchiveHoverEnd();
  }
}}
    >

      <motion.button

        onClick={() => handleNavClick(item.path)}

        whileHover={{
          scale: 1.12,
          y: -3,
        }}

        transition={{
  type: "spring",
  stiffness: 260,
  damping: 28,
  mass: 0.9,
}}

        animate={{
          opacity:
            hoveredItem && hoveredItem !== item.path
              ? 0.72
              : 1,
        }}

        className={`relative px-3 py-2 rounded-full font-sans text-xs tracking-wider uppercase font-medium transition-all duration-300 cursor-pointer ${
  location.pathname === item.path
    ? "bg-brand-gold/5 text-brand-gold"
    : "text-brand-text-secondary hover:text-brand-gold hover:bg-brand-gold/5"
}`}
      >

        <>
  <div className="flex items-center gap-1">

  <span>{item.label}</span>
  

</div>

  {(location.pathname === item.path || hoveredItem === item.path) && (
    <motion.div
      layoutId="navbar-underline"
      className="absolute left-0 right-0 bottom-0 h-[1.5px] rounded-full bg-brand-gold"
      transition={{
  type: "spring",
  stiffness: 260,
  damping: 30,
  mass: 0.9,
}}
    />
  )}
        </>
        
      </motion.button>
      {item.path === "/hindi" && (
  <ArchiveScroll
  isOpen={showArchive}
  onClose={finishClose}
  onNavigate={handleNavClick}
  onMenuEnter={handleArchiveMenuEnter}
  onMenuLeave={handleArchiveMenuLeave}
/>
)}

    </li>

  ))}

</ul>
</LayoutGroup>

          {/* Theme Selector segmented bar */}
          <div className="flex items-center border border-brand-gold/30 rounded p-0.5 bg-brand-card/40">
            <button
              onClick={() => setTheme("dark")}
              className={`p-1.5 rounded text-xs transition-all duration-200 cursor-pointer ${
                currentTheme === "dark"
                  ? "bg-brand-gold text-brand-bg shadow-sm"
                  : "text-brand-text-secondary hover:text-brand-gold"
              }`}
              title="Dark Theme"
            >
              <Moon className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setTheme("light")}
              className={`p-1.5 rounded text-xs transition-all duration-200 cursor-pointer ${
                currentTheme === "light"
                  ? "bg-brand-gold text-brand-bg shadow-sm"
                  : "text-brand-text-secondary hover:text-brand-gold"
              }`}
              title="Light Theme"
            >
              <Sun className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setTheme("eyeprotection")}
              className={`p-1.5 rounded text-xs transition-all duration-200 cursor-pointer ${
                currentTheme === "eyeprotection"
                  ? "bg-brand-gold text-brand-bg shadow-sm"
                  : "text-brand-text-secondary hover:text-brand-gold"
              }`}
              title="Eye Protection Theme"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setTheme("bw")}
              className={`p-1.5 rounded text-xs transition-all duration-200 cursor-pointer ${
                currentTheme === "bw"
                  ? "bg-brand-gold text-brand-bg shadow-sm"
                  : "text-brand-text-secondary hover:text-brand-gold"
              }`}
              title="Black & White Theme"
            >
              <Contrast className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Language Toggle Button */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-medium tracking-wide uppercase border border-brand-gold/40 rounded hover:bg-brand-gold/10 text-brand-gold hover:text-brand-text transition-all duration-300 cursor-pointer"
            title={currentLanguage === "en" ? "Switch to Hindi" : "अंग्रेज़ी में बदलें"}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{currentLanguage === "en" ? "HI" : "EN"}</span>
          </button>
        </div>

        {/* Mobile Navigation controls */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Quick Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 px-2.5 py-1 text-xs font-mono border border-brand-gold/30 rounded text-brand-gold hover:bg-brand-gold/10 transition-all cursor-pointer"
          >
            <Globe className="w-3 h-3" />
            <span>{currentLanguage === "en" ? "HI" : "EN"}</span>
          </button>

          {/* Hamburger Icon */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-brand-text-secondary hover:text-brand-text focus:outline-none cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-brand-gold" />
            ) : (
              <Menu className="w-6 h-6 text-brand-gold" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="absolute top-[65px] left-0 right-0 bg-brand-bg border-b border-brand-gold/20 p-6 flex flex-col space-y-5 md:hidden shadow-2xl transition-all">
          <ul className="flex flex-col space-y-4">
            {navItems.map((item) => (
  <li key={item.path} className="border-b border-brand-gold/5 pb-2">
    {item.path === "/hindi" ? (
      <>
        <button
          onClick={() => setMobileHindiOpen((prev) => !prev)}
          className="w-full flex items-center justify-between text-left font-sans text-sm tracking-wider uppercase font-medium text-brand-text-secondary hover:text-brand-text transition-colors"
        >
          <span>{item.label}</span>

          <motion.span
            animate={{ rotate: mobileHindiOpen ? 180 : 0 }}
            transition={{ duration: 0.25 }}
            className="text-brand-gold"
          >
            ▼
          </motion.span>
        </button>

        {mobileHindiOpen && (
          <div className="mt-3 ml-4 space-y-2">
            <button
              onClick={() => handleNavClick("/hindi")}
              className="block text-sm text-brand-text-secondary hover:text-brand-gold"
            >
              My Writings
            </button>

            <button
              onClick={() => handleNavClick("/hindi/vimal")}
              className="block text-sm text-brand-text-secondary hover:text-brand-gold"
            >
              Vimal Legacy
            </button>
          </div>
        )}
      </>
    ) : (
      <button
        onClick={() => handleNavClick(item.path)}
        className={`w-full text-left font-sans text-sm tracking-wider uppercase font-medium ${
          location.pathname === item.path
            ? "text-brand-gold"
            : "text-brand-text-secondary hover:text-brand-text"
        }`}
      >
        {item.label}
      </button>
    )}
  </li>
))}
          </ul>

          {/* Mobile Theme Selector */}
          <div className="pt-4 border-t border-brand-gold/10 flex flex-col space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-brand-muted-gold">
              Select Theme / थीम चुनें
            </span>
            <div className="grid grid-cols-4 gap-2">
              <button
                onClick={() => setTheme("dark")}
                className={`flex flex-col items-center justify-center gap-1 p-2 rounded border transition-all cursor-pointer ${
                  currentTheme === "dark"
                    ? "border-brand-gold bg-brand-gold/10 text-brand-gold"
                    : "border-brand-gold/15 text-brand-text-secondary hover:border-brand-gold/30"
                }`}
              >
                <Moon className="w-4 h-4" />
                <span className="text-[9px] font-mono">Dark</span>
              </button>
              <button
                onClick={() => setTheme("light")}
                className={`flex flex-col items-center justify-center gap-1 p-2 rounded border transition-all cursor-pointer ${
                  currentTheme === "light"
                    ? "border-brand-gold bg-brand-gold/10 text-brand-gold"
                    : "border-brand-gold/15 text-brand-text-secondary hover:border-brand-gold/30"
                }`}
              >
                <Sun className="w-4 h-4" />
                <span className="text-[9px] font-mono">Light</span>
              </button>
              <button
                onClick={() => setTheme("eyeprotection")}
                className={`flex flex-col items-center justify-center gap-1 p-2 rounded border transition-all cursor-pointer ${
                  currentTheme === "eyeprotection"
                    ? "border-brand-gold bg-brand-gold/10 text-brand-gold"
                    : "border-brand-gold/15 text-brand-text-secondary hover:border-brand-gold/30"
                }`}
              >
                <Eye className="w-4 h-4" />
                <span className="text-[8px] font-mono">EyeCare</span>
              </button>
              <button
                onClick={() => setTheme("bw")}
                className={`flex flex-col items-center justify-center gap-1 p-2 rounded border transition-all cursor-pointer ${
                  currentTheme === "bw"
                    ? "border-brand-gold bg-brand-gold/10 text-brand-gold"
                    : "border-brand-gold/15 text-brand-text-secondary hover:border-brand-gold/30"
                }`}
              >
                <Contrast className="w-4 h-4" />
                <span className="text-[9px] font-mono">B&W</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.nav>
  );
}

