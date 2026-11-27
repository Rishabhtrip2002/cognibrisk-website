import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CaseArt } from "@/components/brand/CaseArt";
import type { CaseStudy } from "@/lib/content/work";

/** Case-study card with image zoom + result-metric reveal on hover/focus. */
export function WorkCard({
  c,
  headingLevel: H = "h3",
}: {
  c: CaseStudy;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <Link href={`/work/${c.slug}`} data-cursor="View" className="group block">
      <div className="relative aspect-[16/11] overflow-hidden rounded-[var(--radius-card)] border border-line shadow-soft">
        <CaseArt
          art={c.art}
          className="transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
        />
        <div className="absolute inset-x-4 bottom-4 flex translate-y-3 items-center justify-between rounded-2xl bg-ivory/90 px-5 py-4 opacity-0 shadow-lift backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <span>
            <span className="block font-display text-2xl font-semibold text-burgundy">
              {c.metric.value}
            </span>
            <span className="text-sm text-slate">{c.metric.label}</span>
          </span>
          <span className="grid size-11 place-items-center rounded-full bg-orange text-ink">
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </span>
        </div>
        <ul className="absolute top-4 left-4 flex flex-wrap gap-1.5">
          {[c.industry, c.platform].map((t) => (
            <li
              key={t}
              className="rounded-full bg-ivory/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
      <H className="mt-5 text-h3 transition-colors group-hover:text-burgundy">{c.title}</H>
      <p className="mt-2 text-slate">{c.summary}</p>
      <p className="mt-3 text-sm font-medium text-ink">
        Result: <span className="text-burgundy">{c.metric.value}</span> {c.metric.label}
      </p>
    </Link>
  );
}
