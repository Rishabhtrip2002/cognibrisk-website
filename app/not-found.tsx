import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/site";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

/** Animated on-brand 404: a drifting "neural" 404 drawn from nodes, plus helpful routes. */
export default function NotFound() {
  const nodes = Array.from({ length: 26 }, (_, i) => ({
    x: i % 2 ? 3 + ((i * 37) % 17) : 80 + ((i * 37) % 17),
    y: 10 + ((i * 53) % 80),
    d: (i % 7) * 0.6,
    s: 4 + (i % 4) * 2,
    c: i % 6 === 0 ? "bg-orange" : i % 3 === 0 ? "bg-burgundy/60" : "bg-sky",
  }));

  return (
    <section className="relative grid min-h-[100svh] place-items-center overflow-hidden pt-[calc(var(--header-h)+var(--utility-h))] pb-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {nodes.map((n, i) => (
          <span
            key={i}
            className={`absolute rounded-full ${n.c} opacity-60 motion-safe:animate-[float-y_6s_ease-in-out_infinite]`}
            style={{
              left: `${n.x}%`,
              top: `${n.y}%`,
              width: n.s,
              height: n.s,
              animationDelay: `${n.d}s`,
            }}
          />
        ))}
        <div className="absolute top-1/2 left-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-sky/25 via-orange/10 to-burgundy/15 blur-[90px]" />
      </div>

      <div className="relative container-page text-center">
        <p
          aria-hidden="true"
          className="animate-gradient text-gradient font-display text-[clamp(7rem,4rem+18vw,16rem)] leading-none font-semibold tracking-[-0.06em] motion-safe:animate-[float-y_7s_ease-in-out_infinite]"
        >
          404
        </p>
        <h1 className="mt-4 text-h2">This page wandered off the network.</h1>
        <p className="mx-auto mt-4 max-w-lg text-lead text-slate">
          The link may be broken or the page may have moved. Let&apos;s get you somewhere useful.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/">
              <ArrowLeft className="size-5" /> Back to home
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="/contact">
              <Search className="size-5" /> Ask us
            </Link>
          </Button>
        </div>
        <nav aria-label="Popular pages" className="mt-12">
          <ul className="flex flex-wrap justify-center gap-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-line bg-ivory/80 px-4 text-sm font-medium backdrop-blur hover:border-burgundy/40"
                >
                  {s.short}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
