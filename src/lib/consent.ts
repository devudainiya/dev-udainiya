/**
 * Cookie / analytics consent.
 *
 * Nothing that tracks visitors runs until they say yes. Google Analytics is loaded from
 * here, only after "Accept analytics". The choice is remembered in this browser
 * (localStorage "du-consent") and can be changed any time from the footer.
 */
const KEY = "du-consent";
const VERSION = 1;
export const CONSENT_OPEN_EVENT = "du:consent-open";
export const CONSENT_CHANGE_EVENT = "du:consent-change";

export interface ConsentRecord {
  analytics: boolean;
  v: number;
  ts: string;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function getConsent(): ConsentRecord | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ConsentRecord;
    return parsed && typeof parsed.analytics === "boolean" ? parsed : null;
  } catch {
    return null;
  }
}

let analyticsLoaded = false;

/** Loads Google Analytics (only ever called after consent). */
export function loadAnalytics(): void {
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
  if (analyticsLoaded || !id) return;
  analyticsLoaded = true;

  window.dataLayer = window.dataLayer || [];
  const w = window as unknown as { gtag?: (...a: unknown[]) => void };
  w.gtag = function gtag(...args: unknown[]) {
    (window.dataLayer as unknown[]).push(args);
  };

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);

  w.gtag("js", new Date());
  w.gtag("config", id, {
    send_page_view: false, // page views are sent by usePageMeta on every route change
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  // the page the visitor is already on
  w.gtag("event", "page_view", {
    page_path: window.location.pathname,
    page_title: document.title,
    page_location: window.location.href,
  });
}

/** Deletes Google's analytics cookies if consent is withdrawn. */
function clearAnalyticsCookies() {
  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0].trim();
    if (name === "_ga" || name.startsWith("_ga_") || name === "_gid") {
      const host = window.location.hostname;
      [host, `.${host}`, `.${host.replace(/^www\./, "")}`].forEach((d) => {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${d}`;
      });
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    }
  });
}

export function setConsent(analytics: boolean): void {
  const rec: ConsentRecord = { analytics, v: VERSION, ts: new Date().toISOString() };
  try {
    localStorage.setItem(KEY, JSON.stringify(rec));
  } catch {
    /* private mode: the choice just won't be remembered */
  }
  if (analytics) loadAnalytics();
  else clearAnalyticsCookies();
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT, { detail: rec }));
}

/** Call once when the app starts: re-enables analytics for people who already said yes. */
export function initConsent(): void {
  const c = getConsent();
  if (c?.analytics) loadAnalytics();
}

export function openConsentSettings(): void {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}
