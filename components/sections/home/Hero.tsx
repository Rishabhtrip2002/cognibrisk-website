import Link from "next/link";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/animations/Magnetic";
import { RotatingWord } from "@/components/animations/RotatingWord";
import { Counter } from "@/components/animations/Counter";
import { heroWords, statsArePlaceholders, trustStats } from "@/lib/content/home";

const Word = ({ i, children }: { i: number; children: React.ReactNode }) => (
  <span className="split-word" style={{ ["--i" as string]: i }}>
    <span>{children}</span>
  </span>
);

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative z-10 flex min-h-[100svh] flex-col justify-end pt-[max(46svh,340px)] pb-10 lg:justify-center lg:pt-[calc(var(--header-h)+var(--utility-h)+3rem)] lg:pb-16"
    >
      <div className="container-page">
        <div className="max-w-[50rem]">
          <p
            className="hero-fade inline-flex items-center gap-2 rounded-full border border-line bg-ivory/80 px-4 py-2 text-[0.85rem] font-medium text-burgundy shadow-soft backdrop-blur"
            style={{ ["--d" as string]: 0 }}
          >
            <Sparkles className="size-4 text-orange-ink" aria-hidden="true" />
            AI-first Product Engineering Studio
          </p>

          <h1
            id="hero-title"
            className="hero-split mt-7 text-[clamp(2.4rem,1.3rem+3.3vw,4.35rem)] leading-[1.04] font-semibold tracking-[-0.035em]"
          >
            <Word i={0}>We</Word> <Word i={1}>engineer</Word>{" "}
            {/* rotating word sits at a line end on every breakpoint, so its width reserver never leaves a gap */}
            <br className="sm:hidden" />
            <span className="split-word" style={{ ["--i" as string]: 2 }}>
              <span>
                <RotatingWord words={heroWords} />
              </span>
            </span>{" "}
            <br />
            <Word i={3}>built</Word> <Word i={4}>to</Word> <Word i={5}>grow</Word>{" "}
            <Word i={6}>your</Word> <Word i={7}>business.</Word>
          </h1>

          <p
            className="hero-fade mt-6 max-w-xl text-lead text-slate"
            style={{ ["--d" as string]: 450 }}
          >
            Custom software, mobile apps, SaaS platforms and AI chatbots, voice agents &amp;
            automations, designed and built by one senior team, delivered on time and on a fixed
            quote.
          </p>

          <div className="hero-fade mt-9 flex flex-wrap gap-3" style={{ ["--d" as string]: 600 }}>
            <Magnetic>
              <Button asChild size="lg">
                <Link href="/get-a-quote">
                  Start Your Project
                  <ArrowUpRight className="size-5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </Link>
              </Button>
            </Magnetic>
            <Button asChild size="lg" variant="secondary">
              <Link href="/work">View Our Work</Link>
            </Button>
          </div>
        </div>

        <div className="hero-fade mt-14 lg:mt-20" style={{ ["--d" as string]: 800 }}>
          <dl className="grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-4">
            {trustStats.map((s) => (
              <div key={s.label} className="bg-ivory/85 px-5 py-5 backdrop-blur">
                <dt className="text-[0.8rem] text-slate">{s.label}</dt>
                <dd className="mt-1 font-display text-3xl font-semibold text-ink">
                  <Counter value={s.value} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
          {statsArePlaceholders && (
            <p className="mt-2 text-xs text-slate">[PLACEHOLDER: replace with verified figures]</p>
          )}
        </div>
      </div>

      <a
        href="#services"
        className="absolute right-12 bottom-10 hidden flex-col items-center gap-2 text-xs font-medium tracking-[0.2em] text-slate uppercase xl:flex"
      >
        Scroll
        <span className="grid size-10 place-items-center rounded-full border border-line bg-ivory">
          <ArrowDown className="size-4 motion-safe:animate-bounce" aria-hidden="true" />
        </span>
      </a>
    </section>
  );
}
