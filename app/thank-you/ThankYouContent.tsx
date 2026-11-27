"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";

const copy = {
  contact: {
    title: "Message received!",
    body: "Thanks for reaching out. A senior team member will reply within 24 hours (Mon–Sat).",
  },
  quote: {
    title: "Your quote request is in!",
    body: "We're reviewing your brief now. Expect a reply within 24 hours and a fixed, itemised quote in about 48.",
  },
  application: {
    title: "Application received!",
    body: "Thanks for your interest in joining Cognibrisk. If your profile matches, we'll be in touch within 7 working days.",
  },
} as const;

export function ThankYouContent() {
  const type = (useSearchParams().get("type") ?? "contact") as keyof typeof copy;
  const c = copy[type] ?? copy.contact;
  const reduced = useReducedMotion();

  return (
    <section className="container-page grid min-h-[86svh] place-items-center pt-[calc(var(--header-h)+var(--utility-h))] pb-16 text-center">
      <div className="max-w-xl">
        <svg viewBox="0 0 120 120" className="mx-auto size-28" aria-hidden="true">
          <motion.circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="#7A1F3D"
            strokeWidth="6"
            strokeLinecap="round"
            initial={reduced ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.path
            d="M38 62 L54 77 L84 45"
            fill="none"
            stroke="#F26B3A"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduced ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
        <h1 className="mt-8 text-h1">{c.title}</h1>
        <p className="mt-4 text-lead text-slate" role="status">
          {c.body}
        </p>
        <p className="mt-3 text-sm text-slate">
          We&apos;ve also sent a confirmation to your inbox. Check spam if you don&apos;t see it.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {type !== "application" && (
            <Button asChild size="lg">
              <Link href="/contact#book">
                <CalendarDays className="size-5" /> Book a call now
              </Link>
            </Button>
          )}
          <Button asChild size="lg" variant="secondary">
            <Link href="/work">
              Explore our work <ArrowUpRight className="size-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
