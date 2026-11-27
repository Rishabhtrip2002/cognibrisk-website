"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";

/**
 * Footer newsletter signup. Consent is a separate, unticked, required checkbox.
 * Server-side validation, rate limiting and double opt-in live in /api/newsletter.
 */
export function NewsletterForm() {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setError(null);

    const email = String(data.get("email") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (data.get("consent") !== "on") {
      setError("Please tick the consent box so we can email you.");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          consent: true,
          website: data.get("website"), // honeypot
        }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again in a moment.");
    }
  }

  if (status === "success") {
    return (
      <p
        role="status"
        className="flex items-start gap-2 rounded-2xl bg-white/10 p-4 text-sm text-white"
      >
        <Check className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden="true" />
        Thanks! Check your inbox to confirm your subscription.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-3" aria-describedby={`${id}-notice`}>
      <div className="flex gap-2 rounded-full border border-white/20 bg-white/5 p-1.5 focus-within:border-white/60">
        <label htmlFor={`${id}-email`} className="sr-only">
          Email address
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@company.com"
          aria-invalid={!!error || undefined}
          className="min-w-0 flex-1 bg-transparent px-4 text-[0.95rem] text-white placeholder:text-mauve/80 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-orange px-5 font-display text-sm font-semibold text-ink transition-colors hover:bg-white disabled:opacity-60"
        >
          {status === "loading" ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <ArrowRight className="size-4" aria-hidden="true" />
          )}
          Subscribe
        </button>
      </div>

      {/* Honeypot — hidden from humans and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="flex cursor-pointer items-start gap-3 text-[0.8rem] leading-relaxed text-mauve">
        <input
          name="consent"
          type="checkbox"
          required
          className="mt-0.5 size-[18px] shrink-0 cursor-pointer accent-orange"
        />
        <span id={`${id}-notice`}>
          I am 18 or older and agree to receive the Cognibrisk newsletter (about 1 email/month). We
          use only your email for this purpose. Unsubscribe anytime via the link in every email. See
          our{" "}
          <Link href="/legal/privacy-policy" className="text-white underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      <p aria-live="polite" className="min-h-5 text-[0.8rem] font-medium text-orange">
        {error}
      </p>
    </form>
  );
}
