import type { Metadata } from "next";
import { alt } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { WorkGrid } from "./WorkGrid";
import { caseStudies } from "@/lib/content/work";

export const metadata: Metadata = {
  title: "Our Work: Case Studies in Software, Apps & AI",
  description:
    "Case studies from Cognibrisk Technologies: telehealth apps, lending SaaS, AI voice agents, headless commerce and more. Filter by service or industry.",
  alternates: alt("/work"),
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Work"
        title="Products we've *designed, built and scaled.*"
        lead="A selection of recent projects. Every engagement is different; the standard of craft isn't."
        crumbs={[{ name: "Work", href: "/work" }]}
      />
      <section aria-label="Case studies" className="container-page pb-24">
        <WorkGrid items={caseStudies} />
        <p className="mt-12 text-xs text-slate">
          [PLACEHOLDER: case studies & metrics, to be replaced with real, client-approved projects].
          Results are specific to each client and not a guarantee of future outcomes.
        </p>
      </section>
      <CtaBand />
    </>
  );
}
