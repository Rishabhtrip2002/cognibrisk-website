import type { Metadata } from "next";
import { alt } from "@/lib/seo";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowDown, Briefcase, ChevronDown, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { CareersApply } from "./CareersApply";
import { perks, roles } from "@/lib/content/careers";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers: Build Software, Apps & AI Agents With Us",
  description:
    "Join Cognibrisk Technologies. Open roles for frontend engineers, Flutter developers, AI/ML engineers and UI/UX designers. Hybrid and remote options.",
  alternates: alt("/careers"),
};

const publishJobs = process.env.NEXT_PUBLIC_PUBLISH_JOBS === "true";

export default function CareersPage() {
  return (
    <>
      {publishJobs &&
        roles.map((r) => (
          <JsonLd
            key={r.slug}
            data={{
              "@context": "https://schema.org",
              "@type": "JobPosting",
              title: r.title,
              description: `<p>${r.summary}</p><ul>${r.responsibilities.map((x) => `<li>${x}</li>`).join("")}</ul>`,
              datePosted: r.datePosted,
              employmentType:
                r.type === "Full-time"
                  ? "FULL_TIME"
                  : r.type === "Contract"
                    ? "CONTRACTOR"
                    : "INTERN",
              hiringOrganization: { "@type": "Organization", name: site.name, sameAs: site.url },
              jobLocationType: r.location.startsWith("Remote") ? "TELECOMMUTE" : undefined,
              applicantLocationRequirements: { "@type": "Country", name: "India" },
              jobLocation: {
                "@type": "Place",
                address: { "@type": "PostalAddress", addressCountry: "IN" },
              },
              directApply: true,
            }}
          />
        ))}

      <PageHero
        eyebrow="Careers"
        title="Do the best work of your career, *on products that ship.*"
        lead="We're a small, senior team building software, apps and AI agents for ambitious businesses. Low ego, high craft, real ownership."
        crumbs={[{ name: "Careers", href: "/careers" }]}
      >
        <Button asChild size="lg">
          <Link href="#roles">
            See open roles <ArrowDown className="size-5" />
          </Link>
        </Button>
      </PageHero>

      <section aria-labelledby="perks-title" className="border-y border-line bg-ivory section-y">
        <div className="container-page">
          <SectionHeader id="perks-title" eyebrow="Why join" title="Small team. *Big ownership.*" />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {perks.map((p, i) => (
              <li
                key={p.title}
                data-reveal
                style={{ ["--d" as string]: (i % 3) * 90 }}
                className="rounded-[var(--radius-card)] border border-line bg-milk p-6"
              >
                <h3 className="text-lg">{p.title}</h3>
                <p className="mt-2 text-slate">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="roles" aria-labelledby="roles-title" className="scroll-mt-24 section-y">
        <div className="container-page">
          <SectionHeader
            id="roles-title"
            eyebrow="Open roles"
            title="Find *your seat.*"
            lead="Don't see a fit? Send a general application. We hire for talent first."
          />
          <p className="mt-4 text-xs text-slate">
            [PLACEHOLDER: sample roles, list only genuinely open positions]
          </p>
          <ul className="mt-10 grid gap-4">
            {roles.map((r) => (
              <li key={r.slug} data-reveal>
                <details className="group rounded-[var(--radius-card)] border border-line bg-ivory shadow-soft open:shadow-lift">
                  <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-6 gap-y-3 p-6 md:p-7 [&::-webkit-details-marker]:hidden">
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-xl font-semibold">{r.title}</span>
                      <span className="mt-1 block text-sm text-slate">{r.summary}</span>
                    </span>
                    <span className="flex flex-wrap gap-2 text-xs font-medium">
                      <span className="flex items-center gap-1 rounded-full bg-sand px-3 py-1.5">
                        <Briefcase className="size-3.5" aria-hidden="true" />
                        {r.team}
                      </span>
                      <span className="flex items-center gap-1 rounded-full bg-sand px-3 py-1.5">
                        <MapPin className="size-3.5" aria-hidden="true" />
                        {r.location}
                      </span>
                      <span className="flex items-center gap-1 rounded-full bg-sand px-3 py-1.5">
                        <Clock className="size-3.5" aria-hidden="true" />
                        {r.type} · {r.experience}
                      </span>
                    </span>
                    <ChevronDown
                      className="size-5 text-burgundy transition-transform duration-300 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="grid gap-8 border-t border-line p-6 md:grid-cols-2 md:p-7">
                    <div>
                      <h3 className="font-display font-semibold">What you&apos;ll do</h3>
                      <ul className="mt-3 grid list-disc gap-2 pl-5 text-slate marker:text-burgundy">
                        {r.responsibilities.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-display font-semibold">What you&apos;ll bring</h3>
                      <ul className="mt-3 grid list-disc gap-2 pl-5 text-slate marker:text-burgundy">
                        {r.requirements.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="md:col-span-2">
                      <Button asChild>
                        <Link href={`/careers?role=${r.slug}#apply`} scroll={false}>
                          Apply for this role
                        </Link>
                      </Button>
                    </div>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="apply" aria-labelledby="apply-title" className="scroll-mt-24 bg-sand py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="eyebrow">Apply</p>
            <h2 id="apply-title" className="mt-4 text-h2">
              Tell us about you.
            </h2>
            <p className="mt-4 text-slate">
              We read every application. Shortlisted candidates hear back within 7 working days. Our
              process: a short intro call, a practical (paid, if longer than 2 hours) task, and a
              conversation with the team.
            </p>
            <p className="mt-4 text-sm text-slate">
              Cognibrisk is an equal-opportunity employer. We never ask for fees from candidates.
            </p>
          </div>
          <div className="rounded-[calc(var(--radius-card)+6px)] border border-line bg-ivory p-6 shadow-soft md:p-10">
            <Suspense fallback={<div className="h-[640px]" aria-busy="true" />}>
              <CareersApply />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
