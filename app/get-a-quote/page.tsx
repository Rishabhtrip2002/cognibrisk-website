import type { Metadata } from "next";
import { alt } from "@/lib/seo";
import { Suspense } from "react";
import { CheckCircle2, FileSignature, Lock, Timer } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { QuoteForm } from "@/components/forms/QuoteForm";

export const metadata: Metadata = {
  title: "Get a Quote: Fixed, Itemised Pricing in 48 Hours",
  description:
    "Tell us about your software, app, SaaS or AI project and get a fixed, itemised quote, usually within 48 hours. Takes about 2 minutes.",
  alternates: alt("/get-a-quote"),
};

const next = [
  {
    Icon: Timer,
    title: "Reply within 24 hours",
    body: "A senior team member reviews your brief, with no sales scripts.",
  },
  {
    Icon: FileSignature,
    title: "NDA on request",
    body: "We can sign your NDA before you share anything sensitive.",
  },
  {
    Icon: CheckCircle2,
    title: "Fixed quote in ~48 hours",
    body: "Scope, milestones, timeline and an itemised price.",
  },
  {
    Icon: Lock,
    title: "Your data stays private",
    body: "Used only to prepare your quote. Never sold or shared.",
  },
];

export default function QuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Get a quote"
        title="Tell us what you're building. *We'll price it.*"
        lead="Five quick steps, about 2 minutes. You'll get a fixed, itemised quote, not a vague range."
        crumbs={[{ name: "Get a Quote", href: "/get-a-quote" }]}
      />
      <section
        aria-label="Quote request"
        className="container-page grid gap-10 pb-24 lg:grid-cols-[1.35fr_0.65fr]"
      >
        <div className="rounded-[calc(var(--radius-card)+6px)] border border-line bg-ivory p-6 shadow-lift md:p-10">
          <Suspense fallback={<div className="h-[520px]" aria-busy="true" />}>
            <QuoteForm />
          </Suspense>
        </div>
        <aside className="grid content-start gap-3">
          <h2 className="font-display text-lg font-semibold">What happens next</h2>
          <ol className="grid gap-3">
            {next.map(({ Icon, title, body }, i) => (
              <li
                key={title}
                className="flex gap-4 rounded-[var(--radius-card)] border border-line bg-ivory p-5"
              >
                <span
                  className="grid size-10 shrink-0 place-items-center rounded-xl bg-sand text-burgundy"
                  aria-hidden="true"
                >
                  <Icon className="size-5" />
                </span>
                <span>
                  <span className="block font-display font-semibold">
                    {i + 1}. {title}
                  </span>
                  <span className="text-sm text-slate">{body}</span>
                </span>
              </li>
            ))}
          </ol>
        </aside>
      </section>
    </>
  );
}
