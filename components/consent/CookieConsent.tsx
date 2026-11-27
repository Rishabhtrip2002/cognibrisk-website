"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Cookie, Lock, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DENY_ALL,
  GRANT_ALL,
  saveConsent,
  useConsentRecord,
  type ConsentChoices,
  type OptionalCategory,
} from "@/lib/consent";
import { OPEN_CONSENT_EVENT } from "@/lib/consent-events";
import { categories, cookieRegistry } from "@/lib/cookies";
import { getLenis } from "@/components/animations/SmoothScroll";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

/** Accessible on/off switch (button role="switch"). */
function Toggle({
  checked,
  onChange,
  disabled,
  labelledBy,
  describedBy,
}: {
  checked: boolean;
  onChange?: (v: boolean) => void;
  disabled?: boolean;
  labelledBy: string;
  describedBy: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={cn(
        "relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border-2 transition-colors duration-300 disabled:cursor-not-allowed",
        checked ? "border-burgundy bg-burgundy" : "border-slate/50 bg-sand",
        disabled && "opacity-70",
      )}
    >
      <span
        className={cn(
          "inline-block size-5 rounded-full bg-white shadow transition-transform duration-300",
          checked ? "translate-x-[22px]" : "translate-x-0.5",
        )}
      />
      <span className="sr-only">{checked ? "On" : "Off"}</span>
    </button>
  );
}

function CategoryRow({
  id,
  checked,
  onChange,
}: {
  id: (typeof categories)[number];
  checked: boolean;
  onChange?: (v: boolean) => void;
}) {
  const uid = useId();
  const [open, setOpen] = useState(false);
  const list = cookieRegistry[id.id];
  return (
    <li className="rounded-2xl border border-line bg-ivory p-4">
      <div className="flex items-start gap-4">
        <div className="flex-1">
          <p id={`${uid}-t`} className="flex items-center gap-2 font-display font-semibold">
            {id.title}
            {id.locked && (
              <span className="inline-flex items-center gap-1 rounded-full bg-sand px-2 py-0.5 text-[11px] font-medium text-slate">
                <Lock className="size-3" aria-hidden="true" /> Always on
              </span>
            )}
          </p>
          <p id={`${uid}-d`} className="mt-1 text-sm text-slate">
            {id.description}
          </p>
        </div>
        <Toggle
          checked={checked}
          onChange={onChange}
          disabled={id.locked}
          labelledBy={`${uid}-t`}
          describedBy={`${uid}-d`}
        />
      </div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`${uid}-list`}
        onClick={() => setOpen(!open)}
        className="mt-3 inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-sky-ink"
      >
        {open ? "Hide" : "Show"} cookies ({list.length})
        <ChevronDown
          className={cn("size-3.5 transition-transform", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>
      {open && (
        <ul id={`${uid}-list`} className="mt-2 grid gap-2 text-xs">
          {list.length === 0 && <li className="text-slate">None in use.</li>}
          {list.map((c) => (
            <li key={c.name} className="rounded-xl bg-milk p-3">
              <span className="font-semibold">{c.name}</span> · {c.provider} · {c.duration}
              <span className="mt-0.5 block text-slate">{c.purpose}</span>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

/**
 * Cookie banner + preferences centre.
 * - Shown until a valid choice exists (re-shown on policy-version change or after 12 months).
 * - Accept All / Reject All have identical size & prominence; nothing is pre-ticked.
 * - Non-modal banner: never blocks the page. Preferences open in an accessible dialog.
 * - Reopened from any "Cookie Settings" link (footer) so withdrawal is as easy as consent.
 */
export function CookieConsent() {
  const rec = useConsentRecord();
  const reduced = useReducedMotion();
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [draft, setDraft] = useState<ConsentChoices>(DENY_ALL);

  const openPrefs = () => {
    setDraft(rec?.c ?? DENY_ALL);
    setPrefsOpen(true);
  };

  useEffect(() => {
    const h = () => {
      setDraft(rec?.c ?? DENY_ALL);
      setPrefsOpen(true);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, h);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, h);
  }, [rec]);

  useEffect(() => {
    const l = getLenis();
    if (prefsOpen) l?.stop();
    else l?.start();
  }, [prefsOpen]);

  // Rendered on the server too, so it paints with the first frame (no late pop-in / LCP shift).
  // Returning visitors with valid consent never see it: the boot script adds html.cb-consented.
  const showBanner = !rec && !prefsOpen;

  const decide = (choices: ConsentChoices, method: Parameters<typeof saveConsent>[1]) => {
    saveConsent(choices, method);
    setPrefsOpen(false);
  };

  return (
    <>
      <AnimatePresence>
        {showBanner && (
          <motion.section
            role="region"
            aria-label="Cookie consent"
            aria-describedby="cookie-banner-text"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.4, ease }}
            className="cookie-banner fixed inset-x-3 bottom-3 z-[90] animate-[banner-in_0.5s_var(--ease-out-expo)_both] rounded-[var(--radius-card)] border border-line bg-ivory p-5 shadow-[0_24px_60px_-20px_rgb(78_16_39/0.45)] sm:right-auto sm:bottom-5 sm:left-5 sm:max-w-[420px] sm:p-6"
          >
            <div className="flex items-center gap-3">
              <span
                className="grid size-10 place-items-center rounded-full bg-sand text-burgundy"
                aria-hidden="true"
              >
                <Cookie className="size-5" />
              </span>
              <h2 className="font-display text-lg font-semibold">Your privacy, your choice</h2>
            </div>
            <p id="cookie-banner-text" className="mt-3 text-sm leading-relaxed text-slate">
              We use strictly necessary cookies to run this site. With your permission we&apos;d
              also like to use analytics cookies to improve it, and load maps and booking tools when
              you need them. Nothing optional runs until you choose. Change your mind anytime via{" "}
              <strong className="font-semibold text-ink">Cookie Settings</strong> in the footer.{" "}
              <Link
                href="/legal/cookie-policy"
                className="text-sky-ink underline underline-offset-2"
              >
                Cookie Policy
              </Link>{" "}
              ·{" "}
              <Link
                href="/legal/privacy-policy"
                className="text-sky-ink underline underline-offset-2"
              >
                Privacy Policy
              </Link>
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2">
              {/* Equal size & visual weight for Accept and Reject */}
              <Button
                variant="dark"
                size="sm"
                className="w-full"
                onClick={() => decide(DENY_ALL, "reject_all")}
              >
                Reject all
              </Button>
              <Button
                variant="dark"
                size="sm"
                className="w-full"
                onClick={() => decide(GRANT_ALL, "accept_all")}
              >
                Accept all
              </Button>
              <Button
                variant="secondary"
                size="sm"
                className="col-span-2 w-full"
                onClick={openPrefs}
              >
                Customise
              </Button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <Dialog.Root open={prefsOpen} onOpenChange={setPrefsOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[95] bg-ink/40 backdrop-blur-sm" />
          <Dialog.Content
            data-lenis-prevent
            className="fixed inset-x-3 bottom-3 z-[96] max-h-[88svh] overflow-y-auto rounded-[var(--radius-card)] border border-line bg-milk p-5 shadow-lift sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:w-[560px] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <Dialog.Title className="font-display text-xl font-semibold">
                  Cookie preferences
                </Dialog.Title>
                <Dialog.Description className="mt-1 text-sm text-slate">
                  Choose which optional cookies we may use. You can change or withdraw consent at
                  any time; it applies from that moment on.
                </Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close cookie preferences"
                  className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-ivory"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </Dialog.Close>
            </div>

            <ul className="mt-6 grid gap-3">
              {categories.map((c) => (
                <CategoryRow
                  key={c.id}
                  id={c}
                  checked={c.locked ? true : draft[c.id as OptionalCategory]}
                  onChange={c.locked ? undefined : (v) => setDraft((d) => ({ ...d, [c.id]: v }))}
                />
              ))}
            </ul>

            {rec && (
              <p className="mt-4 text-xs text-slate">
                Current choice saved {new Date(rec.ts).toLocaleDateString("en-IN")} · policy version{" "}
                {rec.v} · consent ID <span className="font-mono">{rec.id.slice(0, 8)}</span>
              </p>
            )}

            <div className="mt-6 grid gap-2 sm:grid-cols-3">
              <Button variant="dark" size="sm" onClick={() => decide(DENY_ALL, "reject_all")}>
                Reject all
              </Button>
              <Button variant="dark" size="sm" onClick={() => decide(GRANT_ALL, "accept_all")}>
                Accept all
              </Button>
              <Button variant="secondary" size="sm" onClick={() => decide(draft, "custom")}>
                Save my choices
              </Button>
            </div>
            <p className="mt-4 text-xs text-slate">
              Details in our{" "}
              <Link
                href="/legal/cookie-policy"
                className="underline underline-offset-2"
                onClick={() => setPrefsOpen(false)}
              >
                Cookie Policy
              </Link>
              .
            </p>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
