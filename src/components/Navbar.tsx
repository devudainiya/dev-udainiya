import AccountButton from "./account/AccountButton";
import { useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, LayoutGroup, AnimatePresence } from "framer-motion";
import { Globe, Sun, Moon, Eye, Contrast } from "lucide-react";
import { TranslationSchema } from "../data/translations";
import ArchiveScroll from "./navigation/archive/ArchiveScroll";

interface NavbarProps {
  currentLanguage: "en" | "hi";
  setLanguage: (lang: "en" | "hi") => void;
  currentTheme: "dark" | "light" | "eyeprotection" | "bw";
  setTheme: (theme: "dark" | "light" | "eyeprotection" | "bw") => void;
  t: TranslationSchema;
}

/**
 * The mobile menu trigger — a small wax-seal monogram instead of a stock
 * hamburger/X. Opening the drawer plays as "breaking the seal on a
 * letter": the D fades away as two fine lines draw themselves into a
 * close-mark, and a faint inner ring turns. This is the first thing a
 * mobile visitor's thumb touches, so it's the one control worth making
 * unmistakably specific rather than a generic icon swap.
 */
function MobileSealToggle({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      aria-label={open ? "Close menu" : "Open menu"}
      className="relative flex h-9 w-9 items-center justify-center rounded-full border border-brand-gold/50 text-brand-gold transition-colors duration-300 hover:border-brand-gold focus:outline-none cursor-pointer"
    >
      {/* Inner ring — turns slightly as the seal "opens". Purely
          decorative, GPU-cheap (transform + opacity only). */}
      <motion.span
        animate={{ rotate: open ? 100 : 0, opacity: open ? 1 : 0.5 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-[3px] rounded-full border border-brand-gold/25"
      />

      <svg width="16" height="16" viewBox="0 0 16 16" className="relative">
        <motion.text
          x="8"
          y="11.5"
          textAnchor="middle"
          fontSize="9"
          fontFamily="serif"
          fill="currentColor"
          initial={false}
          animate={{ opacity: open ? 0 : 1, scale: open ? 0.8 : 1 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          style={{ transformOrigin: "8px 8px" }}
        >
          D
        </motion.text>

        <motion.path
          d="M3 3 L13 13"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
          initial={false}
          animate={open ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut", delay: open ? 0.1 : 0 }}
        />
        <motion.path
          d="M13 3 L3 13"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
          initial={false}
          animate={open ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut", delay: open ? 0.16 : 0 }}
        />
      </svg>
    </button>
  );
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
  { path: "/app", label: t.navApp },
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
  theme={currentTheme}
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

          <AccountButton />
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

          <AccountButton />

          {/* Seal Toggle — see MobileSealToggle above for what this does
              and why. Same setMobileMenuOpen state and toggle logic as
              before; only the visual/button markup changed. */}
          <MobileSealToggle
            open={mobileMenuOpen}
            onToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
          />
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
  {mobileMenuOpen && (
    <>
      {/* Backdrop scrim — new. Gives the drawer a focal "reading room"
          feel instead of floating over an unchanged page, and lets a tap
          outside close it. Fixed + md:hidden, so it cannot affect desktop. */}
      <motion.div
        key="mobile-drawer-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onClick={() => setMobileMenuOpen(false)}
        className="fixed top-[65px] left-0 right-0 bottom-0 bg-black/45 md:hidden"
      />
    <motion.div
      key="mobile-drawer-panel"
      initial={{
        opacity: 0,
        y: -14,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        y: -10,
      }}
      transition={{
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
  backgroundImage: `
    radial-gradient(circle at 25% 25%, rgba(176,138,46,0.025) 1px, transparent 1px),
    radial-gradient(circle at 75% 75%, rgba(176,138,46,0.02) 1px, transparent 1px)
  `,
  backgroundSize: "34px 34px",
}}
      className="absolute top-[65px] origin-top
max-h-[calc(100vh-65px)]
overflow-y-auto left-0 right-0 bg-brand-bg border-b border-brand-gold/20 px-7 pt-8 pb-12 flex flex-col space-y-7 md:hidden shadow-2xl"
    >
      <div className="pb-6 border-b border-brand-gold/15">

  <p
    className="
      text-center
      text-[10px]
      tracking-[0.42em]
      uppercase
      text-brand-muted-gold/70
      mb-2
    "
  >
    The Personal Archive
  </p>

  <h2
    className="
      font-serif
      text-[1.6rem]
      tracking-[0.08em]
      text-brand-text
      text-center
    "
  >
    Dev Udainiya
  </h2>

  <div className="mx-auto mt-3 h-px w-10 bg-brand-gold/40" />

  <p
    className="
      mt-3
      text-center
      text-[11px]
      uppercase
      tracking-[0.28em]
      text-brand-muted-gold
    "
  >
    Writer • Web Developer
  </p>

</div>
          <ul className="flex flex-col space-y-4">
            {navItems.map((item, index) => (
  <motion.li
  key={item.path}
  initial={{
    opacity: 0,
    y: 8,
  }}
  animate={{
    opacity: 1,
    y: 0,
  }}
  transition={{
    delay: index * 0.06,
    duration: 0.28,
  }}
  className="border-b border-brand-gold/5 pb-2"
>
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

        <AnimatePresence initial={false}>
  {mobileHindiOpen && (
    <motion.div
      initial={{
        height: 0,
        opacity: 0,
        y: -8,
      }}
      animate={{
        height: "auto",
        opacity: 1,
        y: 0,
      }}
      exit={{
        height: 0,
        opacity: 0,
        y: -8,
      }}
      transition={{
        duration: 0.38,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        overflow-hidden
        mt-4
        rounded-md
        border border-brand-gold/15
        bg-brand-gold/[0.03]
        px-4
        py-4
        space-y-4
        shadow-[0_4px_18px_rgba(72,50,20,0.08)]
      "
    >


    {/* My Writings */}
    <div>
      <button
        onClick={() => setMobileWritingOpen((prev) => !prev)}
        className="flex w-full items-center justify-between text-left text-sm uppercase tracking-wider text-brand-text-secondary hover:text-brand-gold transition-colors"
      >
        <span>My Writings</span>

        <motion.span
          animate={{ rotate: mobileWritingOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="text-brand-gold text-xs"
        >
          ▼
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
  {mobileWritingOpen && (
    <motion.div
      initial={{
        height: 0,
        opacity: 0,
      }}
      animate={{
        height: "auto",
        opacity: 1,
      }}
      exit={{
        height: 0,
        opacity: 0,
      }}
      transition={{
        duration: 0.28,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="overflow-hidden"
    >
      <div className="mt-3 ml-5 flex flex-col gap-3 border-l border-brand-gold/10 pl-4">

        <motion.button
          initial={{ x: -8, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.05 }}
          onClick={() => handleNavClick("/hindi/poetry")}
          className="text-left text-sm text-brand-text-secondary hover:text-brand-gold transition-colors"
        >
          Poetry
        </motion.button>

        <motion.button
          initial={{ x: -8, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.12 }}
          onClick={() => handleNavClick("/hindi/stories")}
          className="text-left text-sm text-brand-text-secondary hover:text-brand-gold transition-colors"
        >
          Stories
        </motion.button>

      </div>
    </motion.div>
  )}
</AnimatePresence>
    </div>

    {/* Vimal Legacy */}
<div>
  <button
    onClick={() => setMobileVimalOpen((prev) => !prev)}
    className="flex w-full items-center justify-between text-left text-sm uppercase tracking-wider text-brand-text-secondary hover:text-brand-gold transition-colors"
  >
    <span>Vimal Legacy</span>

    <motion.span
      animate={{ rotate: mobileVimalOpen ? 180 : 0 }}
      transition={{ duration: 0.25 }}
      className="text-brand-gold text-xs"
    >
      ▼
    </motion.span>
  </button>

  <AnimatePresence initial={false}>
  {mobileVimalOpen && (
    <motion.div
      initial={{
        height: 0,
        opacity: 0,
      }}
      animate={{
        height: "auto",
        opacity: 1,
      }}
      exit={{
        height: 0,
        opacity: 0,
      }}
      transition={{
        duration: 0.28,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="overflow-hidden"
    >
    <div className="mt-3 ml-5 flex flex-col gap-3 border-l border-brand-gold/20 pl-4">

      <motion.button
  initial={{ x: -8, opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
  transition={{ delay: 0.05 }}
  onClick={() => handleNavClick("/hindi/vimal")}
  className="text-left text-sm text-brand-text-secondary hover:text-brand-gold transition-colors"
>
  Author Profile
</motion.button>

<motion.button
  initial={{ x: -8, opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
  transition={{ delay: 0.12 }}
  onClick={() => handleNavClick("/hindi/vimal/collection")}
  className="text-left text-sm text-brand-text-secondary hover:text-brand-gold transition-colors"
>
  Collection
</motion.button>

    </div>
    </motion.div>
  )}
  </AnimatePresence>
</div>

      </motion.div>
  )}
</AnimatePresence>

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
  </motion.li>
))}
          </ul>

          {/* Mobile Theme Selector */}
          <div className="pt-4 border-t border-brand-gold/10 flex flex-col space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-brand-muted-gold">
              READING EXPERIENCE / पठन अनुभव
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
            </motion.div>
    </>
  )}
</AnimatePresence>
    </motion.nav>
  );
}