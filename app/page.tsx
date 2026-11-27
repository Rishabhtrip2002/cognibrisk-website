import type { Metadata } from "next";
import { alt } from "@/lib/seo";
import { CoreStage } from "@/components/three/CoreStage";
import { Hero } from "@/components/sections/home/Hero";
import { LogoMarquee } from "@/components/sections/home/LogoMarquee";
import { Services } from "@/components/sections/home/Services";
import { AIShowcase } from "@/components/sections/home/AIShowcase";
import { SelectedWork } from "@/components/sections/home/SelectedWork";
import { Process } from "@/components/sections/home/Process";
import { WhyUs } from "@/components/sections/home/WhyUs";
import { TechStack } from "@/components/sections/home/TechStack";
import { Industries } from "@/components/sections/home/Industries";
import { Testimonials } from "@/components/sections/home/Testimonials";
import { Pricing } from "@/components/sections/home/Pricing";
import { BlogPreview } from "@/components/sections/home/BlogPreview";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBand } from "@/components/sections/CtaBand";
import { homeFaqs } from "@/lib/content/home";

export const metadata: Metadata = {
  title: { absolute: "Cognibrisk Technologies | Software, App & AI Agent Development Company" },
  description:
    "AI-first product engineering studio in India. We build custom software, mobile apps, SaaS, websites, AI chatbots, AI voice agents and automations, on time and on a fixed quote.",
  alternates: alt("/"),
};

export default function HomePage() {
  return (
    <>
      {/* Hero → services share one sticky 3D layer so the Neural Core can morph per service */}
      <div className="relative">
        <CoreStage />
        <Hero />
        <LogoMarquee />
        <Services />
      </div>
      <AIShowcase />
      <SelectedWork />
      <Process />
      <WhyUs />
      <TechStack />
      <Industries />
      <Testimonials />
      <Pricing />
      <FaqSection faqs={homeFaqs} />
      <BlogPreview />
      <CtaBand />
    </>
  );
}
