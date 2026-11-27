"use client";

import { useSyncExternalStore } from "react";
import { OPEN_CONSENT_EVENT } from "@/lib/consent-events";

/**
 * Cookie-consent store (DPDP Rules 2025 / GDPR / ePrivacy).
 * - Nothing non-essential runs until the matching category is granted.
 * - Choice + timestamp + policy version + anonymous record id are stored in a first-party cookie.
 * - Consent is re-requested when CONSENT_VERSION changes or after 12 months.
 * Bump CONSENT_VERSION whenever the Cookie Policy changes materially.
 */
export { CONSENT_VERSION, CONSENT_MAX_AGE_DAYS } from "@/lib/consent-constants";
import { CONSENT_VERSION, CONSENT_MAX_AGE_DAYS } from "@/lib/consent-constants";
const COOKIE = "cb_consent";
const CHANGE_EVENT = "cognibrisk:consent-change";

export type OptionalCategory = "functional" | "analytics" | "marketing";
export type ConsentChoices = Record<OptionalCategory, boolean>;
export type ConsentRecord = { v: string; ts: number; id: string; c: ConsentChoices };

export const DENY_ALL: ConsentChoices = { functional: false, analytics: false, marketing: false };
export const GRANT_ALL: ConsentChoices = { functional: true, analytics: true, marketing: true };

let cache: ConsentRecord | null | undefined;

function readCookie(): ConsentRecord | null {
  if (typeof document === "undefined") return null;
  const raw = document.cookie.split("; ").find((c) => c.startsWith(`${COOKIE}=`));
  if (!raw) return null;
  try {
    const rec = JSON.parse(decodeURIComponent(raw.slice(COOKIE.length + 1))) as ConsentRecord;
    const expired = Date.now() - rec.ts > CONSENT_MAX_AGE_DAYS * 864e5;
    if (rec.v !== CONSENT_VERSION || expired) return null;
    return rec;
  } catch {
    return null;
  }
}

export function getConsent(): ConsentRecord | null {
  if (cache === undefined) cache = readCookie();
  return cache;
}

export function saveConsent(
  choices: ConsentChoices,
  method: "accept_all" | "reject_all" | "custom" | "inline",
) {
  const prev = getConsent();
  const rec: ConsentRecord = {
    v: CONSENT_VERSION,
    ts: Date.now(),
    id: prev?.id ?? crypto.randomUUID(),
    c: { ...choices },
  };
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${COOKIE}=${encodeURIComponent(JSON.stringify(rec))}; Path=/; Max-Age=${
    CONSENT_MAX_AGE_DAYS * 86400
  }; SameSite=Lax${secure}`;
  cache = rec;
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: rec }));

  // Server-side consent log (anonymous id, no IP/PII). Fire-and-forget.
  void fetch("/api/consent", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id: rec.id, v: rec.v, choices: rec.c, method }),
    keepalive: true,
  }).catch(() => {});
}

function subscribe(cb: () => void) {
  window.addEventListener(CHANGE_EVENT, cb);
  return () => window.removeEventListener(CHANGE_EVENT, cb);
}

/** Current consent record (null = no valid choice yet). Always null during SSR. */
export function useConsentRecord() {
  return useSyncExternalStore(subscribe, getConsent, () => null);
}

/** true only after the visitor has explicitly granted this category. */
export function useConsent(category: OptionalCategory) {
  const rec = useConsentRecord();
  return !!rec?.c[category];
}

export function grantCategory(category: OptionalCategory) {
  const cur = getConsent()?.c ?? DENY_ALL;
  saveConsent({ ...cur, [category]: true }, "inline");
}

export function openConsentPreferences() {
  window.dispatchEvent(new CustomEvent(OPEN_CONSENT_EVENT));
}
