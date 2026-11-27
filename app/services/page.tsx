import type { Metadata } from "next";
import { alt } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SplitText } from "@/components/animations/SplitText";
import { TiltCard } from "@/components/animations/TiltCard";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { Process } from "@/components/sections/home/Process";
import { serviceGroups, services, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services: Software, Apps, SaaS & AI Agents",
  description:
    "Explore Cognibrisk's services: custom software, websites, SaaS, mobile apps, AI automations, AI chatbots and AI voice agents, delivered by one senior team.",
  alternates: alt("/services"),
};

export default function ServicesIndex() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: services.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: new URL(`/services/${s.slug}`, site.url).toString(),
            name: s.title,
          })),
        }}
      />
      <section className="container-page pt-[calc(var(--header-h)+var(--utility-h)+2rem)] pb-16">
        <Breadcrumbs items={[{ name: "Services", href: "/services" }]} className="hero-fade" />
        <p className="hero-fade mt-10 eyebrow">Services</p>
        <SplitText
          as="h1"
          mode="hero"
          text="Everything you need to *build, launch and scale.*"
          className="mt-4 max-w-4xl text-h1"
        />
        <p
          className="hero-fade mt-6 max-w-2xl text-lead text-slate"
          style={{ ["--d" as string]: 400 }}
        >
          Seven services, one senior team. Start with the one you need today and add the rest as you
          grow, with no hand-offs between agencies.
        </p>
      </section>

      {serviceGroups.map((g) => (
        <section key={g.id} aria-labelledby={`grp-${g.id}`} className="container-page pb-16">
          <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
            <h2 id={`grp-${g.id}`} className="text-h3">
              {g.label}
            </h2>
            <p className="text-sm text-slate">{g.blurb}</p>
          </div>
          <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services
              .filter((s) => s.group === g.id)
              .map((s, i) => (
                <li key={s.slug} data-reveal style={{ ["--d" as string]: i * 90 }}>
                  <TiltCard className="h-full rounded-[var(--radius-card)]" max={5}>
                    <Link
                      href={`/services/${s.slug}`}
                      data-cursor="Explore"
                      className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-ivory p-7 shadow-soft transition-shadow duration-500 hover:shadow-lift"
                    >
                      <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-burgundy to-burgundy-deep text-white">
                        <ServiceIcon name={s.icon} className="size-5" />
                      </span>
                      <h3 className="mt-6 text-xl">{s.title}</h3>
                      <p className="mt-2 text-slate">{s.tagline}</p>
                      <ul className="mt-5 mb-6 flex flex-wrap gap-1.5" aria-label="Capabilities">
                        {s.tags.map((t) => (
                          <li
                            key={t}
                            className="rounded-full border border-line bg-milk px-3 py-1 text-xs font-medium"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                      <span className="mt-auto flex items-center justify-between border-t border-line pt-4 text-sm">
                        <span className="text-slate">
                          From <span className="font-semibold text-ink">{s.startingFrom}</span>
                        </span>
                        <ArrowUpRight
                          className="size-5 text-burgundy transition-transform group-hover:rotate-45"
                          aria-hidden="true"
                        />
                      </span>
                    </Link>
                  </TiltCard>
                </li>
              ))}
          </ul>
        </section>
      ))}

      <Process />
      <CtaBand />
    </>
  );
}
