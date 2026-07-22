import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  FaWhatsapp,
  FaTelegram,
  FaFacebookF,
  FaFacebookMessenger,
  FaXTwitter,
  FaLinkedinIn,
  FaRedditAlien,
  FaPinterestP,
  FaInstagram,
  FaThreads,
} 

from "react-icons/fa6";
import { SiSubstack } from "react-icons/si";
import { Mail, Link2, Quote, Download, Share2, X, Check } from "lucide-react";
import { ShareableWork } from "../../lib/share/types";
import { useShare } from "../../hooks/useShare";
import { SharePlatform } from "../../lib/share/platforms";

interface SharePanelProps {
  work: ShareableWork;
  onClose: () => void;
}

const CLOSE_DURATION = 0.4;

const PLATFORM_ICONS: { platform: SharePlatform; icon: React.ReactNode; label: string }[] = [
  { platform: "whatsapp", icon: <FaWhatsapp />, label: "WhatsApp" },
  { platform: "telegram", icon: <FaTelegram />, label: "Telegram" },
  { platform: "facebook", icon: <FaFacebookF />, label: "Facebook" },
  { platform: "messenger", icon: <FaFacebookMessenger />, label: "Messenger" },
  { platform: "x", icon: <FaXTwitter />, label: "X" },
  { platform: "linkedin", icon: <FaLinkedinIn />, label: "LinkedIn" },
  { platform: "reddit", icon: <FaRedditAlien />, label: "Reddit" },
  { platform: "pinterest", icon: <FaPinterestP />, label: "Pinterest" },
  { platform: "threads", icon: <FaThreads />, label: "Threads" },
  { platform: "email", icon: <Mail size={16} />, label: "Email" },
];

export default function SharePanel({ work, onClose }: SharePanelProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const share = useShare(work);

  const requestClose = () => {
    setIsOpen(false);
    window.setTimeout(onClose, prefersReducedMotion ? 50 : CLOSE_DURATION * 1000);
  };

  useEffect(() => {
    setIsOpen(true);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") requestClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
    // requestClose intentionally keeps the current animation timing snapshot.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const flash = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(null), 2200);
  };

  const handleNativeShare = async () => {
    const didShare = await share.nativeShare();
    if (didShare) requestClose();
  };

  const handlePlatform = (platform: SharePlatform) => {
    const opened = share.openPlatform(platform);
    if (!opened) flash("Could not open this share option. Copy Link is ready below");
  };

  const handleInstagram = async () => {
    const copied = await share.copy(share.instagramCaption, "caption");
    flash(
      copied
        ? "Caption copied. Download the card below to post on Instagram"
        : "Could not copy the caption. Please try Copy Link instead"
    );
  };

  const handleSubstack = async () => {
    const copied = await share.copy(share.copyLinkText, "link");
    flash(
      copied
        ? "Substack does not support direct web sharing. Link copied instead"
        : "Could not copy the link. Please try again"
    );
  };

  const handleCopyLink = async () => {
    const copied = await share.copy(share.copyLinkText, "link");
    flash(copied ? "Link copied to clipboard" : "Could not copy the link. Please try again");
  };

  const handleCopyQuote = async () => {
    const copied = await share.copy(share.copyQuoteText, "quote");
    flash(copied ? "Quote copied to clipboard" : "Could not copy the quote. Please try again");
  };

  const handleDownloadCard = async () => {
    const downloaded = await share.downloadShareCard(true);
    flash(downloaded ? "Share card downloaded" : "Could not prepare the share card");
  };

  const listVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: prefersReducedMotion ? 0 : 0.045, delayChildren: 0.55 },
    },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 8, scale: 0.9 },
    visible: { opacity: 1, y: 0, scale: 1 },
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Share ${work.title}`}
    >
      <motion.div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpen ? 1 : 0 }}
        transition={{ duration: isOpen ? 0.4 : CLOSE_DURATION, ease: "easeOut" }}
        onClick={requestClose}
      />

      <motion.div
        className="relative w-full max-w-sm overflow-hidden rounded-2xl"
        style={{
          background:
            "linear-gradient(180deg, #f7f0de 0%, #efe1bf 45%, #d8ba83 100%)",
          boxShadow: "0 24px 60px rgba(59,46,26,0.35)",
          border: "1px solid #c7a26a",
          willChange: "transform, opacity",
           transform: "translateZ(0)",  
    WebkitTransform: "translateZ(0)",
        }}
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{
          opacity: isOpen ? 1 : 0,
          scale: isOpen ? 1 : 0.92,
          y: isOpen ? 0 : 24,
        }}
        transition={{ duration: isOpen ? 0.4 : CLOSE_DURATION, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          className="origin-top"
          style={{
    willChange: "clip-path",  
    transform: "translateZ(0)",
    WebkitTransform: "translateZ(0)", 
  }}
          initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{
            clipPath: isOpen ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
          }}
          transition={{
            duration: prefersReducedMotion ? 0.15 : isOpen ? 0.55 : CLOSE_DURATION,
            delay: isOpen ? 0.12 : 0,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <div className="max-h-[80vh] overflow-y-auto px-6 py-6" style={{ color: "#2a2015" }}>
            <button
              type="button"
              onClick={requestClose}
              aria-label="Close share panel"
              className="absolute right-4 top-4 opacity-60 hover:opacity-100 transition-opacity"
            >
              <X size={18} />
            </button>

            <p className="text-center text-[10px] font-mono uppercase tracking-[0.3em] opacity-60">
              Share this {work.readMoreNoun ?? "work"}
            </p>
            <h3 className="mt-1 text-center font-serif text-xl leading-snug">{work.title}</h3>
            <div className="mx-auto mt-4 h-px w-14" style={{ backgroundColor: "#c7a26a" }} />

            {share.canNativeShare && (
              <motion.button
                type="button"
                variants={itemVariants}
                initial="hidden"
                animate={isOpen ? "visible" : "hidden"}
                transition={{ duration: 0.3 }}
                onClick={handleNativeShare}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg border py-2.5 text-xs font-mono uppercase tracking-wider transition-colors"
                style={{ borderColor: "#b08a2e", color: "#2a2015" }}
              >
                <Share2 size={14} /> Share via device
              </motion.button>
            )}

            <motion.div
              className="mt-6 grid grid-cols-4 gap-3"
              variants={listVariants}
              initial="hidden"
              animate={isOpen ? "visible" : "hidden"}
            >
              {PLATFORM_ICONS.map(({ platform, icon, label }) => (
                <motion.button
                  type="button"
                  key={platform}
                  variants={itemVariants}
                  transition={{ duration: 0.25 }}
                  onClick={() => handlePlatform(platform)}
                  aria-label={`Share on ${label}`}
                  title={label}
                  className="flex flex-col items-center gap-1.5"
                >
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-full text-sm transition-transform hover:scale-110"
                    style={{ background: "#2a2015", color: "#e8d9a8" }}
                  >
                    {icon}
                  </span>
                  <span className="text-[9px] font-mono uppercase tracking-wide opacity-60">
                    {label}
                  </span>
                </motion.button>
              ))}

              <motion.button
                type="button"
                variants={itemVariants}
                transition={{ duration: 0.25 }}
                onClick={handleInstagram}
                aria-label="Prepare for Instagram"
                title="Instagram"
                className="flex flex-col items-center gap-1.5"
              >
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full text-sm transition-transform hover:scale-110"
                  style={{ background: "#2a2015", color: "#e8d9a8" }}
                >
                  <FaInstagram />
                </span>
                <span className="text-[9px] font-mono uppercase tracking-wide opacity-60">
                  Instagram
                </span>
              </motion.button>

              <motion.button
                type="button"
                variants={itemVariants}
                transition={{ duration: 0.25 }}
                onClick={handleSubstack}
                aria-label="Prepare for Substack"
                title="Substack"
                className="flex flex-col items-center gap-1.5"
              >
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full text-sm transition-transform hover:scale-110"
                  style={{ background: "#2a2015", color: "#e8d9a8" }}
                >
                  <SiSubstack />
                </span>
                <span className="text-[9px] font-mono uppercase tracking-wide opacity-60">
                  Substack
                </span>
              </motion.button>
            </motion.div>

            <div className="mt-6 border-t" style={{ borderColor: "rgba(199,162,106,0.5)" }} />

            <div className="mt-4 space-y-2">
              <ActionRow
                icon={share.copied === "link" ? <Check size={14} /> : <Link2 size={14} />}
                label={share.copied === "link" ? "Copied!" : "Copy Link"}
                onClick={handleCopyLink}
              />
              <ActionRow
                icon={share.copied === "quote" ? <Check size={14} /> : <Quote size={14} />}
                label={share.copied === "quote" ? "Copied!" : "Copy Quote"}
                onClick={handleCopyQuote}
              />
              <ActionRow
                icon={<Download size={14} />}
                label={share.generatingCard ? "Preparing card..." : "Download Share Card"}
                onClick={handleDownloadCard}
                disabled={share.generatingCard}
              />
            </div>

            <AnimatePresence>
              {notice && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 text-center text-[11px] font-mono opacity-70"
                  aria-live="polite"
                >
                  {notice}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

function ActionRow({
  icon,
  label,
  onClick,
  disabled,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-mono uppercase tracking-wider transition-colors hover:bg-black/5 disabled:opacity-50"
      style={{ color: "#2a2015" }}
    >
      <span style={{ color: "#8a6e2f" }}>{icon}</span>
      {label}
    </button>
  );
}
