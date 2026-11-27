import type { Metadata } from "next";
import { alt } from "@/lib/seo";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  ShoppingBag,
  Truck,
  UtensilsCrossed,
  Check,
} from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { industryDetails } from "@/lib/content/industries";
import { services } from "@/lib/site";
import { slugify } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Industries We Serve: Healthcare, FinTech, EdTech & More",
  description:
    "Software, apps and AI agents for healthcare, fintech, edtech, e-commerce, real estate, logistics, hospitality and manufacturing.",
  alternates: alt("/industries"),
};

const icons = {
  heart: HeartPulse,
  landmark: Landmark,
  graduation: GraduationCap,
  bag: ShoppingBag,
  building: Building2,
  truck: Truck,
  utensils: UtensilsCrossed,
  factory: Factory,
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Deep context in *the sectors we serve.*"
        lead="Every industry has its own workflows, regulations and customer expectations. We bring patterns that already work, so you don't pay for us to learn."
        crumbs={[{ name: "Industries", href: "/industries" }]}
      >
        <nav aria-label="Jump to industry">
          <ul className="flex flex-wrap gap-2">
            {industryDetails.map((i) => (
              <li key={i.name}>
                <a
                  href={`#${slugify(i.name)}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-line bg-ivory px-4 text-sm font-medium hover:border-burgundy/40"
                >
                  {i.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <section aria-label="Industries" className="container-page grid gap-6 pb-24">
        {industryDetails.map((ind, idx) => {
          const Icon = icons[ind.icon];
          const svc = services.filter((s) => ind.services.includes(s.slug));
          return (
            <article
              key={ind.name}
              id={slugify(ind.name)}
              data-reveal
              className="grid scroll-mt-28 gap-8 rounded-[calc(var(--radius-card)+6px)] border border-line bg-ivory p-7 shadow-soft md:grid-cols-[0.9fr_1.1fr] md:p-10"
            >
              <div>
                <span
                  className={
                    idx % 2
                      ? "grid size-14 place-items-center rounded-2xl bg-sand text-burgundy"
                      : "grid size-14 place-items-center rounded-2xl bg-burgundy text-white"
                  }
                  aria-hidden="true"
                >
                  <Icon className="size-6" />
                </span>
                <h2 className="mt-6 text-h3">{ind.name}</h2>
                <p className="mt-2 text-slate">{ind.blurb}</p>
                <p className="mt-6 rounded-2xl bg-milk p-4 text-[0.95rem]">
                  <span className="font-semibold">The challenge: </span>
                  {ind.challenge}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold tracking-[0.12em] text-slate uppercase">
                  What we build
                </h3>
                <ul className="mt-4 grid gap-3">
                  {ind.solutions.map((s) => (
                    <li key={s} className="flex gap-3">
                      <Check className="mt-0.5 size-5 shrink-0 text-burgundy" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-8 text-sm font-semibold tracking-[0.12em] text-slate uppercase">
                  Relevant services
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {svc.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line px-4 text-sm font-medium transition-colors hover:border-burgundy hover:bg-burgundy hover:text-white"
                      >
                        {s.short} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </section>
      <CtaBand title="Don't see your industry? *Let's talk anyway.*" />
    </>
  );
}
