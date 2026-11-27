import type { Metadata } from "next";
import { alt } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Pricing } from "@/components/sections/home/Pricing";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBand } from "@/components/sections/CtaBand";
import { homeFaqs } from "@/lib/content/home";

export const metadata: Metadata = {
  title: "Pricing: Transparent, Fixed Quotes",
  description:
    "How Cognibrisk prices software, apps, SaaS and AI projects: Fixed Price, Dedicated Team or Time & Material, with starting prices per service.",
  alternates: alt("/pricing"),
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Honest pricing. *No surprise invoices.*"
        lead="Every project gets an itemised, fixed quote with milestone payments. Here's how our engagement models and starting prices work."
        crumbs={[{ name: "Pricing", href: "/pricing" }]}
      />
      <Pricing />
      <FaqSection faqs={homeFaqs.slice(0, 4)} title="Pricing *questions.*" id="pricing-faq" />
      <CtaBand />
    </>
  );
}
