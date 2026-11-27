import type { Metadata } from "next";
import { alt } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, ImageIcon, Quote } from "lucide-react";
import { CaseArt } from "@/components/brand/CaseArt";
import { SplitText } from "@/components/animations/SplitText";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { caseStudies, getCaseStudy } from "@/lib/content/work";
import { services, site } from "@/lib/site";
import { techIcon } from "@/lib/tech-icons";

type Params = { slug: string };
export const dynamicParams = false;
export const generateStaticParams = (): Params[] => caseStudies.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const c = getCaseStudy((await params).slug);
  if (!c) return {};
  return {
    title: `${c.title} | Case Study`,
    description: c.summary,
    alternates: alt(`/work/${c.slug}`),
    openGraph: { title: c.title, description: c.summary, type: "article" },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();
  const idx = caseStudies.indexOf(c);
  const prev = caseStudies[(idx - 1 + caseStudies.length) % caseStudies.length]!;
  const next = caseStudies[(idx + 1) % caseStudies.length]!;
  const svc = services.filter((s) => c.services.includes(s.slug));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: c.title,
          description: c.summary,
          author: { "@type": "Organization", name: site.name },
          publisher: {
            "@type": "Organization",
            name: site.name,
            logo: { "@type": "ImageObject", url: new URL("/logo.svg", site.url).toString() },
          },
          mainEntityOfPage: new URL(`/work/${c.slug}`, site.url).toString(),
          about: c.industry,
        }}
      />

      <article>
        <header className="container-page pt-[calc(var(--header-h)+var(--utility-h)+2rem)]">
          <Breadcrumbs
            items={[
              { name: "Work", href: "/work" },
              { name: c.industry, href: `/work/${c.slug}` },
            ]}
            className="hero-fade"
          />
          <p className="hero-fade mt-10 eyebrow">Case study · {c.industry}</p>
          <SplitText as="h1" mode="hero" text={c.title} className="mt-4 max-w-4xl text-h1" />
          <p
            className="hero-fade mt-6 max-w-2xl text-lead text-slate"
            style={{ ["--d" as string]: 400 }}
          >
            {c.summary}
          </p>
          <dl
            className="hero-fade mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line md:grid-cols-4"
            style={{ ["--d" as string]: 550 }}
          >
            {[
              ["Client", c.client],
              ["Platform", c.platform],
              ["Timeline", c.duration],
              ["Year", c.year],
            ].map(([k, v]) => (
              <div key={k} className="bg-ivory p-5">
                <dt className="text-xs text-slate">{k}</dt>
                <dd className="mt-1 font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="container-page mt-10">
          <div
            data-reveal="scale"
            className="aspect-[16/8] overflow-hidden rounded-[calc(var(--radius-card)+8px)] border border-line shadow-lift"
          >
            <CaseArt art={c.art} />
          </div>
        </div>

        <div className="container-page grid gap-14 py-20 lg:grid-cols-[0.35fr_0.65fr]">
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="text-sm font-semibold tracking-[0.12em] text-slate uppercase">
              Services
            </h2>
            <ul className="mt-3 grid gap-2">
              {svc.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="link-underline font-medium text-burgundy"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="mt-8 text-sm font-semibold tracking-[0.12em] text-slate uppercase">
              Stack
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {c.stack.map((n) => {
                const t = techIcon(n);
                return (
                  <li
                    key={n}
                    className="flex items-center gap-2 rounded-full border border-line bg-ivory px-3 py-1.5 text-sm"
                  >
                    {t.path && (
                      <svg viewBox="0 0 24 24" className="size-4 fill-ink/70" aria-hidden="true">
                        <path d={t.path} />
                      </svg>
                    )}
                    {n}
                  </li>
                );
              })}
            </ul>
          </aside>

          <div className="grid gap-14">
            <section aria-labelledby="challenge">
              <h2 id="challenge" className="text-h2">
                The challenge
              </h2>
              {c.challenge.map((p) => (
                <p key={p} className="mt-5 text-lead text-slate">
                  {p}
                </p>
              ))}
            </section>
            <section aria-labelledby="solution">
              <h2 id="solution" className="text-h2">
                The solution
              </h2>
              {c.solution.map((p) => (
                <p key={p} className="mt-5 text-lead text-slate">
                  {p}
                </p>
              ))}
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {c.features.map((f) => (
                  <li key={f} className="flex gap-3 rounded-2xl border border-line bg-ivory p-4">
                    <Check className="mt-0.5 size-5 shrink-0 text-burgundy" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <section aria-labelledby="results" className="on-dark bg-burgundy-deep py-20 text-white">
          <div className="container-page">
            <p className="eyebrow text-orange">Impact</p>
            <h2 id="results" className="mt-4 text-h2 text-white">
              The results
            </h2>
            <dl className="mt-10 grid gap-6 md:grid-cols-3">
              {c.results.map((r) => (
                <div
                  key={r.label}
                  data-reveal
                  className="flex flex-col-reverse rounded-[var(--radius-card)] border border-white/10 bg-white/5 p-8"
                >
                  {/* dt must precede dd in the DOM; flex-col-reverse shows the number first */}
                  <dt className="mt-3 text-mauve">{r.label}</dt>
                  <dd className="font-display text-[clamp(2.2rem,1.6rem+2vw,3.5rem)] leading-none font-semibold text-orange">
                    {r.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-xs text-mauve">
              Results are specific to this client and not a guarantee of future outcomes.
            </p>
          </div>
        </section>

        <section aria-labelledby="gallery" className="container-page py-20">
          <h2 id="gallery" className="text-h3">
            Gallery
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {["Mobile screens", "Dashboard", "Design system"].map((g) => (
              <li
                key={g}
                className="grid aspect-[4/3] place-items-center rounded-[var(--radius-card)] border border-dashed border-line bg-gradient-to-br from-sand to-ivory text-center text-sm text-slate"
              >
                <span>
                  <ImageIcon className="mx-auto mb-2 size-6 text-burgundy" aria-hidden="true" />
                  [PLACEHOLDER: {g} screenshot]
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-label="Client testimonial" className="container-page pb-20">
          <figure className="relative rounded-[calc(var(--radius-card)+8px)] border border-line bg-ivory p-8 md:p-14">
            <Quote className="size-10 text-orange" aria-hidden="true" />
            <blockquote className="mt-4 font-display text-[clamp(1.3rem,1rem+1vw,2rem)] leading-snug font-medium">
              &ldquo;{c.testimonial.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-slate">
              <span className="font-semibold text-ink">{c.testimonial.name}</span>,{" "}
              {c.testimonial.role}
            </figcaption>
          </figure>
        </section>

        <nav
          aria-label="More case studies"
          className="container-page grid gap-4 pb-20 md:grid-cols-2"
        >
          <Link
            href={`/work/${prev.slug}`}
            className="group rounded-[var(--radius-card)] border border-line bg-ivory p-6 transition-colors hover:border-burgundy/30"
          >
            <span className="flex items-center gap-2 text-sm text-slate">
              <ArrowLeft className="size-4" aria-hidden="true" /> Previous project
            </span>
            <span className="mt-2 block font-display text-lg font-semibold group-hover:text-burgundy">
              {prev.title}
            </span>
          </Link>
          <Link
            href={`/work/${next.slug}`}
            className="group rounded-[var(--radius-card)] border border-line bg-ivory p-6 text-right transition-colors hover:border-burgundy/30"
          >
            <span className="flex items-center justify-end gap-2 text-sm text-slate">
              Next project <ArrowRight className="size-4" aria-hidden="true" />
            </span>
            <span className="mt-2 block font-display text-lg font-semibold group-hover:text-burgundy">
              {next.title}
            </span>
          </Link>
        </nav>
      </article>
      <CtaBand title="Want results *like these?*" />
    </>
  );
}
