import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/site";
import { serviceDetails } from "@/lib/content/services";
import { caseStudies } from "@/lib/content/work";
import { industryDetails } from "@/lib/content/industries";
import { getAllPosts } from "@/lib/blog";
import { getAllLegal } from "@/lib/legal";

export const metadata: Metadata = { title: "Search", robots: { index: false, follow: true } };

type Doc = { title: string; href: string; type: string; text: string };

async function index(): Promise<Doc[]> {
  const posts = await getAllPosts();
  const legal = await getAllLegal();
  return [
    ...services.map((s) => {
      const d = serviceDetails.find((x) => x.slug === s.slug);
      return {
        title: s.title,
        href: `/services/${s.slug}`,
        type: "Service",
        text: [s.tagline, s.tags.join(" "), d?.hero.lead, d?.faqs.map((f) => f.q).join(" ")].join(
          " ",
        ),
      };
    }),
    ...caseStudies.map((c) => ({
      title: c.title,
      href: `/work/${c.slug}`,
      type: "Case study",
      text: `${c.industry} ${c.platform} ${c.summary}`,
    })),
    ...posts.map((p) => ({
      title: p.title,
      href: `/blog/${p.slug}`,
      type: "Article",
      text: `${p.category} ${p.excerpt}`,
    })),
    ...industryDetails.map((i) => ({
      title: i.name,
      href: "/industries",
      type: "Industry",
      text: `${i.blurb} ${i.solutions.join(" ")}`,
    })),
    ...legal.map((l) => ({
      title: l.title,
      href: `/legal/${l.slug}`,
      type: "Policy",
      text: l.description,
    })),
    {
      title: "Pricing",
      href: "/pricing",
      type: "Page",
      text: "cost price quote fixed dedicated team time material",
    },
    { title: "Careers", href: "/careers", type: "Page", text: "jobs hiring roles apply" },
    { title: "Contact", href: "/contact", type: "Page", text: "email phone whatsapp call book" },
  ];
}

function score(d: Doc, terms: string[]) {
  const t = d.title.toLowerCase();
  const x = d.text.toLowerCase();
  return terms.reduce((s, w) => s + (t.includes(w) ? 5 : 0) + (x.includes(w) ? 1 : 0), 0);
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const q = ((await searchParams).q ?? "").trim().slice(0, 100);
  const terms = q
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 1);
  const results = terms.length
    ? (await index())
        .map((d) => ({ d, s: score(d, terms) }))
        .filter((r) => r.s > 0)
        .sort((a, b) => b.s - a.s)
        .slice(0, 20)
    : [];

  return (
    <section className="container-page min-h-[70svh] pt-[calc(var(--header-h)+var(--utility-h)+3rem)] pb-24">
      <h1 className="text-h2">Search</h1>
      <form role="search" action="/search" className="mt-6 flex max-w-2xl gap-2">
        <label htmlFor="q" className="sr-only">
          Search the site
        </label>
        <input
          id="q"
          name="q"
          type="search"
          defaultValue={q}
          placeholder="e.g. voice agent, Flutter, pricing"
          className="h-12 flex-1 rounded-full border border-line bg-ivory px-5 focus:border-burgundy focus:outline-none"
        />
        <Button type="submit">
          <Search className="size-4" /> Search
        </Button>
      </form>
      {q && (
        <p className="mt-8 text-slate" role="status">
          {results.length} result{results.length === 1 ? "" : "s"} for &ldquo;{q}&rdquo;
        </p>
      )}
      <ul className="mt-6 grid max-w-3xl gap-3">
        {results.map(({ d }) => (
          <li key={d.href + d.title}>
            <Link
              href={d.href}
              className="group flex items-start justify-between gap-4 rounded-[var(--radius-card)] border border-line bg-ivory p-5 hover:border-burgundy/30"
            >
              <span>
                <span className="text-xs font-semibold tracking-[0.12em] text-burgundy uppercase">
                  {d.type}
                </span>
                <span className="mt-1 block font-display text-lg font-semibold group-hover:text-burgundy">
                  {d.title}
                </span>
              </span>
              <ArrowUpRight className="size-5 shrink-0 text-slate" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
