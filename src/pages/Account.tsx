import { FormEvent, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import FadeSection from "../components/Fadesection";
import ShareAppButton from "../components/account/ShareAppButton";
import { useAuth } from "../lib/auth/AuthContext";
import { accountCopy } from "../data/accountCopy";
import { getAllShareableWorks } from "../data/shareRegistry";
import { clearHistory, exportMyData, listHistory, listSaved, setSaved } from "../lib/engagement";
import { HINDI_FONT } from "../lib/fonts";
import type { ShareableWork } from "../lib/share/types";

type Tab = "saved" | "history" | "profile";

const input =
  "w-full rounded border border-brand-gold/25 bg-brand-bg px-3 py-2.5 text-sm text-brand-text focus:border-brand-gold focus:outline-none";
const ghost =
  "rounded border border-brand-gold/30 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-brand-gold transition-colors duration-500 hover:bg-brand-gold hover:text-brand-on-gold disabled:opacity-50";

function useWorkIndex() {
  return useMemo(() => {
    const map = new Map<string, ShareableWork>();
    getAllShareableWorks().forEach((w) => map.set(`${w.collectionPath}/${w.slug}`, w));
    return map;
  }, []);
}

function workRow({ k, work, meta, onRemove, removeLabel, language }: { k: string; work?: ShareableWork; meta: string; onRemove?: () => void; removeLabel?: string; language: "en" | "hi" }) {
  const hindi = work?.language === "hi";
  return (
    <li key={k} className="flex items-start justify-between gap-4 py-5">
      <div className="min-w-0 space-y-1">
        {work ? (
          <Link
            to={k}
            lang={hindi ? "hi" : "en"}
            className="block font-serif text-lg text-brand-text transition-colors duration-500 hover:text-brand-gold"
            style={hindi ? { fontFamily: HINDI_FONT, lineHeight: 1.5 } : undefined}
          >
            {work.title.trim()}
          </Link>
        ) : (
          <span className="block font-serif text-lg text-brand-text-muted">{accountCopy.noLongerAvailable[language]}</span>
        )}
        <p className="font-mono text-[10px] uppercase tracking-widest text-brand-muted-gold">
          {work?.category ? `${work.category} · ` : ""}
          {meta}
        </p>
      </div>
      {onRemove && (
        <button type="button" onClick={onRemove} className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-brand-text-muted hover:text-brand-gold">
          {removeLabel}
        </button>
      )}
    </li>
  );
}

function SavedTab() {
  const { language } = useAuth();
  const index = useWorkIndex();
  const [rows, setRows] = useState<{ content_key: string; created_at: string }[] | null>(null);
  useEffect(() => {
    listSaved().then(setRows).catch(() => setRows([]));
  }, []);
  const date = (iso: string) => new Date(iso).toLocaleDateString(language === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "short", year: "numeric" });

  if (!rows) return <p className="text-sm text-brand-text-muted">{accountCopy.working[language]}</p>;
  if (rows.length === 0) return <p className="text-sm text-brand-text-secondary">{accountCopy.nothingSaved[language]}</p>;
  return (
    <ul className="divide-y divide-brand-gold/10">
      {rows.map((r) =>
        workRow({
          k: r.content_key,
          work: index.get(r.content_key),
          meta: date(r.created_at),
          language,
          removeLabel: accountCopy.remove[language],
          onRemove: async () => {
            setRows((prev) => (prev ?? []).filter((x) => x.content_key !== r.content_key));
            try {
              await setSaved(r.content_key, false);
            } catch {
              setRows((prev) => [r, ...(prev ?? [])]);
            }
          },
        })
      )}
    </ul>
  );
}

function HistoryTab() {
  const { language } = useAuth();
  const index = useWorkIndex();
  const [rows, setRows] = useState<{ content_key: string; last_read_at: string; read_count: number }[] | null>(null);
  useEffect(() => {
    listHistory().then(setRows).catch(() => setRows([]));
  }, []);
  const date = (iso: string) => new Date(iso).toLocaleDateString(language === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "short", year: "numeric" });

  if (!rows) return <p className="text-sm text-brand-text-muted">{accountCopy.working[language]}</p>;
  if (rows.length === 0) return <p className="text-sm text-brand-text-secondary">{accountCopy.nothingRead[language]}</p>;
  return (
    <div className="space-y-4">
      <ul className="divide-y divide-brand-gold/10">
        {rows.map((r) =>
          workRow({
            k: r.content_key,
            work: index.get(r.content_key),
            meta: `${date(r.last_read_at)} · ${r.read_count} ${accountCopy.readTimes[language]}`,
            language,
          })
        )}
      </ul>
      <button
        type="button"
        className={ghost}
        onClick={async () => {
          await clearHistory().catch(() => undefined);
          setRows([]);
        }}
      >
        {accountCopy.clearHistory[language]}
      </button>
    </div>
  );
}

function ProfileTab() {
  const { user, displayName, language, updateDisplayName, updatePassword, signOut, deleteAccount } = useAuth();
  const t = accountCopy;
  const [name, setName] = useState(displayName);
  const [nameMsg, setNameMsg] = useState<string | null>(null);
  const [pw, setPw] = useState("");
  const [pwMsg, setPwMsg] = useState<string | null>(null);
  const [confirm, setConfirm] = useState("");
  const [delMsg, setDelMsg] = useState<string | null>(null);
  useEffect(() => setName(displayName), [displayName]);

  const saveName = async (e: FormEvent) => {
    e.preventDefault();
    const r = await updateDisplayName(name);
    setNameMsg(r.ok ? t.nameSaved[language] : r.message ?? t.errGeneric[language]);
  };
  const savePw = async (e: FormEvent) => {
    e.preventDefault();
    const r = await updatePassword(pw);
    setPwMsg(r.ok ? t.passwordChanged[language] : r.message ?? t.errGeneric[language]);
    if (r.ok) setPw("");
  };
  const del = async () => {
    const r = await deleteAccount();
    if (!r.ok) setDelMsg(r.message ?? t.errGeneric[language]);
  };

  return (
    <div className="space-y-12">
      <p className="text-sm text-brand-text-secondary">
        {t.signedInAs[language]} <span className="text-brand-text">{user?.email}</span>
      </p>

      <form onSubmit={saveName} className="max-w-md space-y-3">
        <label className="block space-y-1">
          <span className="font-mono text-[10px] uppercase tracking-widest text-brand-muted-gold">{t.displayName[language]}</span>
          <input className={input} value={name} maxLength={40} onChange={(e) => setName(e.target.value)} />
        </label>
        <button type="submit" className={ghost}>
          {t.saveName[language]}
        </button>
        {nameMsg && <p role="status" className="text-sm text-brand-text-secondary">{nameMsg}</p>}
      </form>

      <form onSubmit={savePw} className="max-w-md space-y-3">
        <label className="block space-y-1">
          <span className="font-mono text-[10px] uppercase tracking-widest text-brand-muted-gold">{t.newPassword[language]}</span>
          <input className={input} type="password" autoComplete="new-password" maxLength={72} value={pw} onChange={(e) => setPw(e.target.value)} />
          <span className="text-xs text-brand-text-muted">{t.passwordHint[language]}</span>
        </label>
        <button type="submit" className={ghost} disabled={!pw}>
          {t.changePassword[language]}
        </button>
        {pwMsg && <p role="status" className="text-sm text-brand-text-secondary">{pwMsg}</p>}
      </form>

      <div className="max-w-md space-y-2">
        <button
          type="button"
          className={ghost}
          onClick={async () => {
            if (!user) return;
            const data = await exportMyData(user.id, user.email ?? "");
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "my-devudainiya-data.json";
            a.click();
            URL.revokeObjectURL(url);
          }}
        >
          {t.downloadData[language]}
        </button>
        <p className="text-xs text-brand-text-muted">{t.downloadDataHint[language]}</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <ShareAppButton />
        <button type="button" className={ghost} onClick={() => void signOut()}>
          {t.signOut[language]}
        </button>
      </div>

      <div className="max-w-md space-y-2">
        <button type="button" className={ghost} onClick={() => void signOut(true)}>
          {t.signOutEverywhere[language]}
        </button>
        <p className="text-xs text-brand-text-muted">{t.signOutEverywhereHint[language]}</p>
      </div>

      <div className="max-w-md space-y-3 rounded border border-red-600/30 p-5">
        <h3 className="font-serif text-lg text-red-600">{t.dangerTitle[language]}</h3>
        <p className="text-sm text-brand-text-secondary">{t.dangerBody[language]}</p>
        <input className={input} placeholder={t.typeDelete[language]} value={confirm} onChange={(e) => setConfirm(e.target.value)} aria-label={t.typeDelete[language]} />
        <button
          type="button"
          disabled={confirm !== "DELETE"}
          onClick={del}
          className="rounded bg-red-700 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-white transition-opacity disabled:opacity-40"
        >
          {t.deleteForever[language]}
        </button>
        {delMsg && <p role="alert" className="text-sm text-red-600">{delMsg}</p>}
      </div>

      <p className="text-xs text-brand-text-muted">
        <a href="/privacy" className="underline underline-offset-4 hover:text-brand-gold">Privacy Policy</a> ·{" "}
        <a href="/terms" className="underline underline-offset-4 hover:text-brand-gold">Terms of Use</a>
      </p>
    </div>
  );
}

function RecoveryForm() {
  const { updatePassword, language } = useAuth();
  const t = accountCopy;
  const [pw, setPw] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const r = await updatePassword(pw);
    setMsg(r.ok ? t.passwordChanged[language] : r.message ?? t.errGeneric[language]);
  };
  return (
    <form onSubmit={submit} className="mb-10 max-w-md space-y-3 rounded border border-brand-gold/30 p-5">
      <h2 className="font-serif text-xl text-brand-gold">{t.recoveryTitle[language]}</h2>
      <input className={input} type="password" autoComplete="new-password" maxLength={72} value={pw} onChange={(e) => setPw(e.target.value)} aria-label={t.newPassword[language]} />
      <span className="block text-xs text-brand-text-muted">{t.passwordHint[language]}</span>
      <button type="submit" className={ghost} disabled={!pw}>
        {t.changePassword[language]}
      </button>
      {msg && <p role="status" className="text-sm text-brand-text-secondary">{msg}</p>}
    </form>
  );
}

export default function Account() {
  const { user, loading, language, recovery, openAuth, available } = useAuth();
  const t = accountCopy;
  const [tab, setTab] = useState<Tab>("saved");

  const tabs: [Tab, string][] = [
    ["saved", t.tabSaved[language]],
    ["history", t.tabHistory[language]],
    ["profile", t.tabProfile[language]],
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <FadeSection>
        <h1 className="font-serif text-4xl tracking-wide text-brand-gold md:text-5xl">{t.yourAccount[language]}</h1>
      </FadeSection>

      {!available && <p className="mt-8 text-sm text-brand-text-secondary">{t.errUnavailable[language]}</p>}

      {available && loading && <p className="mt-8 text-sm text-brand-text-muted">{t.working[language]}</p>}

      {available && !loading && !user && (
        <FadeSection delay={0.1}>
          <div className="mt-10 space-y-5">
            <p className="text-brand-text-secondary">{t.signInToContinue[language]}</p>
            <div className="flex flex-wrap gap-3">
              <button type="button" className={ghost} onClick={() => openAuth("signin")}>
                {t.signIn[language]}
              </button>
              <button type="button" className={ghost} onClick={() => openAuth("signup")}>
                {t.signUp[language]}
              </button>
            </div>
          </div>
        </FadeSection>
      )}

      {available && !loading && user && (
        <div className="mt-10">
          {recovery && <RecoveryForm />}
          <div role="tablist" className="mb-8 flex gap-6 border-b border-brand-gold/15">
            {tabs.map(([id, label]) => (
              <button
                key={id}
                role="tab"
                aria-selected={tab === id}
                type="button"
                onClick={() => setTab(id)}
                className={`-mb-px border-b-2 pb-3 font-mono text-xs uppercase tracking-widest transition-colors duration-500 ${
                  tab === id ? "border-brand-gold text-brand-gold" : "border-transparent text-brand-text-muted hover:text-brand-gold"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          {tab === "saved" && <SavedTab />}
          {tab === "history" && <HistoryTab />}
          {tab === "profile" && <ProfileTab />}
        </div>
      )}
    </div>
  );
}
