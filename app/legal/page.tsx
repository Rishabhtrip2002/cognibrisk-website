import type { Metadata } from "next";
import { alt } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { getAllLegal } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Legal & Privacy",
  description:
    "Privacy Policy, Cookie Policy, Terms, Refund Policy, Disclaimer, Grievance Redressal, Accessibility and Security at Cognibrisk Technologies.",
  alternates: alt("/legal"),
};

const fmt = (d: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(
    new Date(d),
  );

export default async function LegalIndex() {
  const docs = await getAllLegal();
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Plain-language policies, *no fine-print tricks.*"
        lead="How we handle your data, our terms, and how to exercise your rights."
        crumbs={[{ name: "Legal", href: "/legal" }]}
      />
      <section aria-label="Legal documents" className="container-page pb-24">
        <ul className="grid gap-4 md:grid-cols-2">
          {docs.map((d) => (
            <li key={d.slug}>
              <Link
                href={`/legal/${d.slug}`}
                className="group flex h-full gap-4 rounded-[var(--radius-card)] border border-line bg-ivory p-6 transition-colors hover:border-burgundy/30"
              >
                <FileText className="mt-1 size-6 shrink-0 text-burgundy" aria-hidden="true" />
                <span className="flex-1">
                  <span className="block font-display text-lg font-semibold group-hover:text-burgundy">
                    {d.title}
                  </span>
                  <span className="mt-1 block text-sm text-slate">{d.description}</span>
                  <span className="mt-3 block text-xs text-slate">
                    v{d.version} · updated {fmt(d.updated)}
                  </span>
                </span>
                <ArrowUpRight
                  className="size-5 text-slate group-hover:text-burgundy"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
