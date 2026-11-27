import type { Metadata } from "next";
import { alt } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { homeFaqs } from "@/lib/content/home";
import { serviceDetails } from "@/lib/content/services";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ: Costs, Timelines, IP & Process",
  description:
    "Answers to common questions about working with Cognibrisk: pricing, timelines, technology choices, NDAs, IP ownership, support and each of our services.",
  alternates: alt("/faq"),
};

export default function FaqPage() {
  const groups = [
    { id: "general", title: "Working with us", faqs: homeFaqs },
    ...serviceDetails.map((s) => ({
      id: s.slug,
      title: services.find((x) => x.slug === s.slug)!.title,
      faqs: s.faqs,
    })),
  ];
  const all = groups.flatMap((g) => g.faqs);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: all.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <PageHero
        eyebrow="FAQ"
        title="Everything you *wanted to ask.*"
        lead="Straight answers about cost, timelines, technology, IP and how we work."
        crumbs={[{ name: "FAQ", href: "/faq" }]}
      />
      <div className="container-page grid gap-12 pb-24 lg:grid-cols-[240px_1fr]">
        <nav aria-label="FAQ topics" className="lg:sticky lg:top-32 lg:self-start">
          <ul className="flex flex-wrap gap-2 lg:grid lg:gap-1">
            {groups.map((g) => (
              <li key={g.id}>
                <a
                  href={`#${g.id}`}
                  className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-ink/80 hover:bg-sand hover:text-burgundy lg:rounded-xl"
                >
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid gap-14">
          {groups.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="scroll-mt-28">
              <h2 id={`${g.id}-h`} className="text-h3">
                {g.title}
              </h2>
              <Accordion type="multiple" className="mt-4 border-t border-line">
                {g.faqs.map((f, i) => (
                  <AccordionItem key={f.q} value={`${g.id}-${i}`}>
                    <AccordionTrigger>{f.q}</AccordionTrigger>
                    <AccordionContent>{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          ))}
          <p className="text-slate">
            Still have a question?{" "}
            <Link
              href="/contact"
              className="font-semibold text-sky-ink underline underline-offset-4"
            >
              Ask us directly
            </Link>
            . We reply within 24 hours.
          </p>
        </div>
      </div>
      <CtaBand />
    </>
  );
}
