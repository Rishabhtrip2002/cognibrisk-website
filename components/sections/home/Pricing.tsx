import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { engagementModels } from "@/lib/content/home";
import { services } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section aria-labelledby="pricing-title" className="bg-sand section-y">
      <div className="container-page">
        <SectionHeader
          id="pricing-title"
          eyebrow="Pricing & engagement"
          title="Flexible models, *transparent pricing.*"
          lead="Pick the engagement that fits your stage. Every quote is itemised and fixed before we start."
          align="center"
          className="mx-auto"
        />

        <ul className="mt-14 grid gap-5 lg:grid-cols-3">
          {engagementModels.map((m, i) => (
            <li
              key={m.name}
              data-reveal
              style={{ ["--d" as string]: i * 100 }}
              className={cn(
                "relative flex flex-col rounded-[var(--radius-card)] border p-8",
                m.featured
                  ? "on-dark border-burgundy-deep bg-burgundy-deep text-white shadow-lift"
                  : "border-line bg-ivory shadow-soft",
              )}
            >
              {m.featured && (
                <span className="absolute -top-3 left-8 rounded-full bg-orange px-3 py-1 text-xs font-semibold text-ink">
                  Most popular
                </span>
              )}
              <h3 className={cn("text-h3", m.featured && "text-white")}>{m.name}</h3>
              <p className={cn("mt-1 text-sm", m.featured ? "text-mauve" : "text-slate")}>
                {m.best}
              </p>
              <ul className="mt-7 grid gap-3">
                {m.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[0.95rem]">
                    <Check
                      className={cn(
                        "mt-0.5 size-5 shrink-0",
                        m.featured ? "text-orange" : "text-burgundy",
                      )}
                      aria-hidden="true"
                    />
                    <span className={m.featured ? "text-white" : "text-ink"}>{p}</span>
                  </li>
                ))}
              </ul>
              <Button
                asChild
                variant={m.featured ? "primary" : "secondary"}
                className="mt-8 self-start"
              >
                <Link href={`/get-a-quote?model=${encodeURIComponent(m.name)}`}>
                  Get a Quote <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            </li>
          ))}
        </ul>

        <div
          data-reveal
          className="mt-10 overflow-hidden rounded-[var(--radius-card)] border border-line bg-ivory"
        >
          <h3 className="border-b border-line px-6 py-5 text-lg">Starting prices by service</h3>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <li key={s.slug} className="border-b border-line sm:border-r">
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full flex-col gap-1 px-6 py-5 transition-colors hover:bg-milk"
                >
                  <span className="text-sm text-slate group-hover:text-burgundy">{s.short}</span>
                  <span className="font-display font-semibold text-ink">from {s.startingFrom}</span>
                </Link>
              </li>
            ))}
            <li className="border-b border-line sm:border-r">
              <Link
                href="/pricing"
                className="flex h-full items-center justify-between gap-2 bg-milk px-6 py-5 font-display font-semibold text-burgundy"
              >
                Full pricing guide <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </div>
        <p className="mt-4 text-center text-xs text-slate">
          Prices exclude GST. Final quotes depend on scope.
        </p>
      </div>
    </section>
  );
}
