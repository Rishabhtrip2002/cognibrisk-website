"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { processSteps } from "@/lib/content/home";
import { cn } from "@/lib/utils";

type Step = { title: string; duration: string; body: string };

type Props = {
  steps?: Step[];
  eyebrow?: string;
  title?: string;
  lead?: string;
  badge?: string;
  tone?: "sand" | "milk";
};

/** Vertical timeline whose line draws itself with scroll; steps light up as the line reaches them. */
export function Process({
  steps = processSteps,
  eyebrow = "How we work",
  title = "A clear process, *no surprises.*",
  lead = "Six focused phases, fixed milestones and a demo every two weeks, so you always know what's done, what's next and what it costs.",
  badge = "Typical MVP: 10–14 weeks",
  tone = "sand",
}: Props = {}) {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const [active, setActive] = useState(-1);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(steps.length - 1, Math.floor(v * steps.length + 0.15)));
  });

  return (
    <section
      aria-labelledby="process-title"
      className={cn("section-y", tone === "sand" ? "bg-sand" : "bg-milk")}
    >
      <div className="container-page grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeader id="process-title" eyebrow={eyebrow} title={title} lead={lead} />
          {badge && (
            <p
              data-reveal
              className="mt-8 inline-flex rounded-full border border-line bg-ivory px-4 py-2 text-sm font-semibold text-ink"
            >
              {badge}
            </p>
          )}
        </div>

        <ol ref={list} className="relative grid gap-4 pl-14 md:pl-20">
          {/* track + drawn line */}
          <span
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[19px] w-[2px] rounded bg-line md:left-[27px]"
          />
          <motion.span
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute top-2 bottom-2 left-[19px] w-[2px] origin-top rounded bg-gradient-to-b from-burgundy via-orange-ink to-orange md:left-[27px]"
          />
          {steps.map((s, i) => {
            const on = i <= active;
            return (
              <li key={s.title} className="relative">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-6 -left-14 grid size-10 place-items-center rounded-full border-2 font-display text-sm font-semibold transition-all duration-500 md:-left-20 md:size-14 md:text-base",
                    on
                      ? "scale-100 border-burgundy bg-burgundy text-white shadow-[0_0_0_6px_rgb(122_31_61/0.12)]"
                      : "scale-90 border-line bg-ivory text-slate",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div
                  className={cn(
                    "rounded-[var(--radius-card)] border bg-ivory p-6 transition-all duration-700 md:p-7",
                    on ? "border-burgundy/25 shadow-lift" : "border-line shadow-none",
                  )}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-h3">{s.title}</h3>
                    <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-burgundy">
                      {s.duration}
                    </span>
                  </div>
                  <p className="mt-3 text-slate">{s.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
