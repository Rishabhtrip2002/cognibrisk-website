"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useConsentRecord } from "@/lib/consent";
import { firstPartyCookiesToClear } from "@/lib/cookies";

const GA_ID = process.env.NEXT_PUBLIC_GA4_ID;
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
  }
}

function inject(id: string, src: string, inline?: string) {
  if (document.getElementById(id)) return;
  const s = document.createElement("script");
  s.id = id;
  s.async = true;
  if (inline) s.text = inline;
  else s.src = src;
  document.head.appendChild(s);
}

function clearCookies(prefixes: string[]) {
  const host = location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const c of document.cookie.split("; ")) {
    const name = c.split("=")[0]!;
    if (!prefixes.some((p) => name.startsWith(p))) continue;
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; Path=/${d ? `; Domain=${d}` : ""}`;
    }
  }
}

/**
 * Loads GA4 and Microsoft Clarity ONLY after analytics consent, pushes Consent Mode v2 updates on
 * every change, and on withdrawal sets consent to denied and deletes their first-party cookies.
 */
export function Analytics() {
  const rec = useConsentRecord();
  const pathname = usePathname();
  const loaded = useRef(false);
  const analytics = !!rec?.c.analytics;
  const marketing = !!rec?.c.marketing;
  const functional = !!rec?.c.functional;

  useEffect(() => {
    if (!rec) return;
    const g = (v: boolean) => (v ? "granted" : "denied");
    window.gtag?.("consent", "update", {
      analytics_storage: g(analytics),
      ad_storage: g(marketing),
      ad_user_data: g(marketing),
      ad_personalization: g(marketing),
      functionality_storage: g(functional),
      personalization_storage: g(functional),
    });

    if (analytics) {
      if (GA_ID) {
        inject("ga4-src", `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
        if (!loaded.current) {
          window.gtag?.("js", new Date());
          // 13-month cookie lifetime; IP anonymisation is default in GA4
          window.gtag?.("config", GA_ID, { cookie_expires: 34_190_000, send_page_view: false });
        }
      }
      if (CLARITY_ID) {
        inject(
          "clarity-src",
          "",
          `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","${CLARITY_ID}");`,
        );
        window.clarity?.("consent");
      }
      loaded.current = true;
    } else if (
      loaded.current ||
      document.cookie.includes("_ga") ||
      document.cookie.includes("_clck")
    ) {
      // Withdrawal: stop collection and remove cookies. A reload fully unloads the scripts.
      window.clarity?.("consent", false);
      clearCookies(firstPartyCookiesToClear.analytics ?? []);
    }
  }, [rec, analytics, marketing, functional]);

  // SPA page views (only when analytics is granted and GA is loaded)
  useEffect(() => {
    if (analytics && GA_ID && window.gtag) {
      window.gtag("event", "page_view", {
        page_path: pathname,
        page_location: location.href,
        page_title: document.title,
      });
    }
  }, [pathname, analytics]);

  return null;
}
