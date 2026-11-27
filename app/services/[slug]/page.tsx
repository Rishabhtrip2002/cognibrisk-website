import type { Metadata } from "next";
import { alt } from "@/lib/seo";
import { notFound } from "next/navigation";
import { CoreStage } from "@/components/three/CoreStage";
import {
  Deliverables,
  IpNote,
  OtherServices,
  ProblemSolution,
  ServiceHero,
  ServicePricing,
  ServiceStack,
  UseCases,
} from "@/components/sections/service/ServiceSections";
import { Process } from "@/components/sections/home/Process";
import { SelectedWork } from "@/components/sections/home/SelectedWork";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { getServiceDetail, serviceDetails, servicePhrases } from "@/lib/content/services";
import { caseStudies } from "@/lib/content/work";
import { services, site } from "@/lib/site";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return serviceDetails.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getServiceDetail(slug);
  if (!s) return {};
  const url = `/services/${slug}`;
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: alt(url),
    openGraph: { title: s.metaTitle, description: s.metaDescription, url, type: "website" },
  };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const s = getServiceDetail(slug);
  const base = services.find((x) => x.slug === slug);
  if (!s || !base) notFound();

  const related = caseStudies.filter((c) => c.services.includes(slug));
  const relatedOrAll = related.length ? related : caseStudies.slice(0, 2);
  const phrase = servicePhrases[slug] ?? { noun: base.short, cta: undefined };

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: base.title,
          serviceType: base.title,
          description: s.metaDescription,
          url: new URL(`/services/${slug}`, site.url).toString(),
          provider: { "@type": "Organization", name: site.name, url: site.url },
          areaServed: [
            { "@type": "Country", name: "India" },
            { "@type": "Place", name: "Worldwide" },
          ],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${base.title} deliverables`,
            itemListElement: s.deliverables.map((d) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: d.title, description: d.body },
            })),
          },
        }}
      />

      <div className="relative">
        <CoreStage shape={s.shape} />
        <ServiceHero s={s} base={base} />
      </div>
      <ProblemSolution s={s} />
      <Deliverables s={s} />
      <IpNote />
      <Process
        steps={s.process}
        eyebrow="Process"
        title="From kickoff to *launch.*"
        lead="Clear phases, fixed milestones and a working demo every two weeks."
        badge={s.pricing.timeline}
      />
      <ServiceStack s={s} />
      <UseCases s={s} />
      <SelectedWork
        items={relatedOrAll}
        eyebrow="Related work"
        title="Proof, *not promises.*"
        lead={`Recent projects involving ${phrase.noun}.`}
      />
      <ServicePricing s={s} base={base} />
      <FaqSection faqs={s.faqs} title={`${base.short}: *your questions.*`} id="service-faq" />
      <OtherServices current={slug} />
      <CtaBand title={phrase.cta} />
    </>
  );
}
