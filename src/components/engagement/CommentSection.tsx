import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "../../lib/auth/AuthContext";
import { accountCopy } from "../../data/accountCopy";
import {
  addComment,
  deleteComment,
  editComment,
  EngagementError,
  listComments,
  reportComment,
  setCommentHidden,
  type CommentRow,
} from "../../lib/engagement";

interface CommentSectionProps {
  contentKey: string;
  onCount?: (n: number) => void;
}

const MAX = 2000;
const btn = "font-mono text-[11px] uppercase tracking-wider text-brand-text-muted transition-colors hover:text-brand-gold";

function timeAgo(iso: string, lang: "en" | "hi") {
  const secs = Math.round((new Date(iso).getTime() - Date.now()) / 1000);
  const rtf = new Intl.RelativeTimeFormat(lang === "hi" ? "hi" : "en", { numeric: "auto" });
  const steps: [number, Intl.RelativeTimeFormatUnit][] = [[60, "second"], [3600, "minute"], [86400, "hour"], [2592000, "day"], [31536000, "month"]];
  let value = secs;
  let unit: Intl.RelativeTimeFormatUnit = "second";
  for (let i = 0; i < steps.length; i++) {
    unit = steps[i][1];
    if (Math.abs(secs) < steps[i][0]) {
      value = Math.round(secs / (i === 0 ? 1 : steps[i - 1][0]));
      return rtf.format(value, unit);
    }
  }
  return rtf.format(Math.round(secs / 31536000), "year");
}

function Composer({
  placeholder,
  initial = "",
  submitLabel,
  onSubmit,
  onCancel,
  autoFocus,
}: {
  placeholder: string;
  initial?: string;
  submitLabel: string;
  onSubmit: (body: string) => Promise<void>;
  onCancel?: () => void;
  autoFocus?: boolean;
}) {
  const { language } = useAuth();
  const t = accountCopy;
  const [body, setBody] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const clean = body.trim();
    if (!clean || busy) return;
    setBusy(true);
    setError(null);
    try {
      await onSubmit(clean);
      setBody("");
    } catch (err) {
      setError(err instanceof EngagementError && err.kind === "rate" ? t.slowDown[language] : t.errGeneric[language]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-2">
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value.slice(0, MAX))}
        placeholder={placeholder}
        rows={3}
        maxLength={MAX}
        autoFocus={autoFocus}
        dir="auto"
        className="w-full resize-y rounded border border-brand-gold/25 bg-brand-bg px-3 py-2.5 text-sm text-brand-text placeholder:text-brand-text-muted focus:border-brand-gold focus:outline-none"
      />
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] text-brand-text-muted tabular-nums">
          {body.length}/{MAX}
        </span>
        <div className="flex items-center gap-4">
          {onCancel && (
            <button type="button" onClick={onCancel} className={btn}>
              {t.cancel[language]}
            </button>
          )}
          <button
            type="submit"
            disabled={busy || !body.trim()}
            className="rounded bg-brand-gold px-4 py-2 font-sans text-xs font-semibold uppercase tracking-wider text-brand-on-gold transition-all hover:brightness-110 disabled:opacity-50"
          >
            {busy ? t.working[language] : submitLabel}
          </button>
        </div>
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </form>
  );
}

/** Public comments for one piece (reading is open to everyone; writing needs an account). */
export default function CommentSection({ contentKey: key, onCount }: CommentSectionProps) {
  const { user, isAdmin, language, openAuth, available } = useAuth();
  const t = accountCopy;
  const [rows, setRows] = useState<CommentRow[] | null>(null);
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setRows(await listComments(key));
    } catch {
      setRows([]);
    }
  }, [key]);

  useEffect(() => {
    if (!available) return;
    load();
  }, [load, available, user?.id]);

  const visibleCount = useMemo(() => (rows ?? []).filter((r) => !r.is_hidden).length, [rows]);
  useEffect(() => {
    if (rows) onCount?.(visibleCount);
  }, [rows, visibleCount, onCount]);

  if (!available) return null;

  const topLevel = (rows ?? []).filter((r) => !r.parent_id);
  const repliesOf = (id: string) => (rows ?? []).filter((r) => r.parent_id === id);

  const post = async (body: string, parentId?: string) => {
    const created = await addComment(key, body, parentId);
    setRows((prev) => [...(prev ?? []), created]);
    setReplyTo(null);
  };

  const remove = async (id: string) => {
    if (!window.confirm(t.confirmDelete[language])) return;
    try {
      await deleteComment(id);
      setRows((prev) => (prev ?? []).filter((r) => r.id !== id && r.parent_id !== id));
    } catch {
      setNotice(t.errGeneric[language]);
    }
  };

  const report = async (id: string) => {
    try {
      await reportComment(id, "reported by reader");
      setNotice(t.reported[language]);
    } catch {
      setNotice(t.errGeneric[language]);
    }
  };

  const toggleHidden = async (row: CommentRow) => {
    try {
      await setCommentHidden(row.id, !row.is_hidden);
      setRows((prev) => (prev ?? []).map((r) => (r.id === row.id ? { ...r, is_hidden: !row.is_hidden } : r)));
    } catch {
      setNotice(t.errGeneric[language]);
    }
  };

  const renderComment = (row: CommentRow, isReply = false) => {
    const mine = user?.id === row.user_id;
    return (
      <li key={row.id} className={isReply ? "mt-4 border-l border-brand-gold/20 pl-4" : "py-5"}>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-serif text-base text-brand-text">{row.author}</span>
          <time dateTime={row.created_at} className="font-mono text-[10px] text-brand-text-muted">
            {timeAgo(row.created_at, language)}
            {row.edited_at ? ` · ${t.edited[language]}` : ""}
          </time>
        </div>

        {row.is_hidden && <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-red-600">{t.hiddenNote[language]}</p>}

        {editing === row.id ? (
          <div className="mt-2">
            <Composer
              placeholder=""
              initial={row.body}
              submitLabel={t.save2[language]}
              autoFocus
              onCancel={() => setEditing(null)}
              onSubmit={async (body) => {
                await editComment(row.id, body);
                setRows((prev) => (prev ?? []).map((r) => (r.id === row.id ? { ...r, body, edited_at: new Date().toISOString() } : r)));
                setEditing(null);
              }}
            />
          </div>
        ) : (
          // Plain text only: React escapes it, so nothing a visitor types can run as code.
          <p dir="auto" className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-brand-text-secondary">
            {row.body}
          </p>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-4">
          {!isReply && user && (
            <button type="button" className={btn} onClick={() => setReplyTo(replyTo === row.id ? null : row.id)}>
              {t.reply[language]}
            </button>
          )}
          {mine && editing !== row.id && !row.is_hidden && (
            <button type="button" className={btn} onClick={() => setEditing(row.id)}>
              {t.edit[language]}
            </button>
          )}
          {(mine || isAdmin) && (
            <button type="button" className={btn} onClick={() => remove(row.id)}>
              {t.del[language]}
            </button>
          )}
          {user && !mine && (
            <button type="button" className={btn} onClick={() => report(row.id)}>
              {t.report[language]}
            </button>
          )}
          {isAdmin && (
            <button type="button" className={btn} onClick={() => toggleHidden(row)}>
              {row.is_hidden ? t.unhideComment[language] : t.hideComment[language]}
            </button>
          )}
        </div>

        {replyTo === row.id && (
          <div className="mt-3">
            <Composer
              placeholder={t.writeComment[language]}
              submitLabel={t.post[language]}
              autoFocus
              onCancel={() => setReplyTo(null)}
              onSubmit={(body) => post(body, row.id)}
            />
          </div>
        )}

        {!isReply && repliesOf(row.id).length > 0 && <ul>{repliesOf(row.id).map((r) => renderComment(r, true))}</ul>}
      </li>
    );
  };

  return (
    <section id="comments" aria-labelledby="comments-title" className="scroll-mt-28 space-y-6">
      <div className="flex items-center gap-4">
        <h2 id="comments-title" className="font-serif text-2xl tracking-wide text-brand-gold">
          {t.comments[language]}
          {rows ? <span className="ml-2 font-mono text-sm text-brand-text-muted">{visibleCount}</span> : null}
        </h2>
        <div className="h-px flex-1 bg-brand-gold/20" />
      </div>

      <p className="text-xs text-brand-text-muted">
        {t.communityNote[language]}{" "}
        <a href="/terms" className="underline underline-offset-4 hover:text-brand-gold">
          {t.agreeTerms[language]}
        </a>
        .
      </p>

      {user ? (
        <Composer placeholder={t.writeComment[language]} submitLabel={t.post[language]} onSubmit={(body) => post(body)} />
      ) : (
        <button
          type="button"
          onClick={() => openAuth("signin", t.signInToContinue[language])}
          className="w-full rounded border border-dashed border-brand-gold/40 px-4 py-4 text-sm text-brand-text-secondary transition-colors hover:border-brand-gold hover:text-brand-gold"
        >
          {t.signInToComment[language]}
        </button>
      )}

      {notice && (
        <p role="status" className="text-sm text-brand-text-secondary">
          {notice}
        </p>
      )}

      {rows && topLevel.length === 0 && <p className="text-sm text-brand-text-muted">{t.noComments[language]}</p>}
      <ul className="divide-y divide-brand-gold/10">{topLevel.map((r) => renderComment(r))}</ul>
    </section>
  );
}
