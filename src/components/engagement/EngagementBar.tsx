import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../../lib/auth/AuthContext";
import { accountCopy } from "../../data/accountCopy";
import { fetchCounts, fetchMyState, setLiked, setSaved } from "../../lib/engagement";
import { BookmarkIcon, CommentIcon, HeartIcon } from "../account/icons";
import ShareButton from "../share/ShareButton";
import type { ShareableWork } from "../../lib/share/types";

interface EngagementBarProps {
  work: ShareableWork;
  contentKey: string;
  /** Live comment total from the comment section (falls back to the stored count). */
  commentCount?: number;
}

const pill =
  "inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all duration-500";

/** Like · Save · Comments · Share for one piece of writing. */
export default function EngagementBar({ work, contentKey: key, commentCount }: EngagementBarProps) {
  const { user, language, openAuth, available } = useAuth();
  const t = accountCopy;
  const [likes, setLikes] = useState(0);
  const [stored, setStored] = useState(0);
  const [liked, setLikedState] = useState(false);
  const [saved, setSavedState] = useState(false);
  const [busy, setBusy] = useState(false);

  // public counts (everyone)
  useEffect(() => {
    if (!available) return;
    let active = true;
    fetchCounts([key]).then((c) => {
      if (!active) return;
      setLikes(c.likes[key] ?? 0);
      setStored(c.comments[key] ?? 0);
    });
    return () => {
      active = false;
    };
  }, [key, available]);

  // my own like/save state (signed in only)
  useEffect(() => {
    if (!user) {
      setLikedState(false);
      setSavedState(false);
      return;
    }
    let active = true;
    fetchMyState([key]).then((s) => {
      if (!active) return;
      setLikedState(s.liked.has(key));
      setSavedState(s.saved.has(key));
    });
    return () => {
      active = false;
    };
  }, [key, user]);

  const requireSignIn = useCallback(() => openAuth("signin", t.signInToContinue[language]), [openAuth, t, language]);

  const toggleLike = async () => {
    if (!user) return requireSignIn();
    if (busy) return;
    const next = !liked;
    setBusy(true);
    setLikedState(next);
    setLikes((n) => Math.max(0, n + (next ? 1 : -1)));
    try {
      await setLiked(key, next);
    } catch {
      setLikedState(!next); // roll back
      setLikes((n) => Math.max(0, n + (next ? -1 : 1)));
    } finally {
      setBusy(false);
    }
  };

  const toggleSave = async () => {
    if (!user) return requireSignIn();
    if (busy) return;
    const next = !saved;
    setBusy(true);
    setSavedState(next);
    try {
      await setSaved(key, next);
    } catch {
      setSavedState(!next);
    } finally {
      setBusy(false);
    }
  };

  const comments = commentCount ?? stored;
  const on = "border-brand-gold bg-brand-gold text-brand-on-gold";
  const off = "border-brand-gold/30 text-brand-gold hover:border-brand-gold";

  return (
    <div className="flex flex-wrap items-center gap-3" role="group" aria-label="Reactions">
      <button type="button" onClick={toggleLike} aria-pressed={liked} className={`${pill} ${liked ? on : off}`}>
        <HeartIcon filled={liked} size={16} />
        <span>{liked ? t.liked[language] : t.like[language]}</span>
        <span className="tabular-nums opacity-80">{likes}</span>
      </button>

      <button type="button" onClick={toggleSave} aria-pressed={saved} className={`${pill} ${saved ? on : off}`}>
        <BookmarkIcon filled={saved} size={16} />
        <span>{saved ? t.saved[language] : t.save[language]}</span>
      </button>

      <a href="#comments" className={`${pill} ${off}`}>
        <CommentIcon size={16} />
        <span>{t.comments[language]}</span>
        <span className="tabular-nums opacity-80">{comments}</span>
      </a>

      <ShareButton work={work} />
    </div>
  );
}
