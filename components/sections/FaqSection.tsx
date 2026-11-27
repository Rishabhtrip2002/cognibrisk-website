import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { JsonLd } from "@/components/seo/JsonLd";

type Faq = { q: string; a: string };

/** FAQ accordion + FAQPage JSON-LD. Reused on the home page and every service page. */
export function FaqSection({
  faqs,
  title = "Questions, *answered.*",
  id = "faq",
}: {
  faqs: Faq[];
  title?: string;
  id?: string;
}) {
  return (
    <section aria-labelledby={`${id}-title`} className="section-y">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeader
            id={`${id}-title`}
            eyebrow="FAQ"
            title={title}
            lead="Can't find what you're looking for? We reply within 24 hours."
          />
          <Link
            data-reveal
            href="/contact"
            className="mt-8 inline-flex min-h-11 items-center gap-1.5 link-underline font-display font-semibold text-burgundy"
          >
            Ask us anything <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <Accordion type="single" collapsible defaultValue="item-0" className="border-t border-line">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
