"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Quote, Star, UserRound } from "lucide-react";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { testimonials } from "@/lib/content/home";
import { cn } from "@/lib/utils";

/**
 * Accessible carousel (WAI-ARIA APG): no autoplay, labelled prev/next buttons, slide picker,
 * "n of N" announcements and arrow-key support.
 */
export function Testimonials() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const n = testimonials.length;
  const go = (next: number) => {
    setDir(next > i || (i === n - 1 && next === 0) ? 1 : -1);
    setI((next + n) % n);
  };
  const t = testimonials[i]!;

  return (
    <section aria-labelledby="testimonials-title" className="bg-sand section-y">
      <div className="container-page">
        <SectionHeader
          id="testimonials-title"
          eyebrow="Testimonials"
          title="Words from the *people we build for.*"
          align="center"
          className="mx-auto"
        />

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          className="relative mx-auto mt-14 max-w-4xl"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(i + 1);
            if (e.key === "ArrowLeft") go(i - 1);
          }}
        >
          <div className="relative overflow-hidden rounded-[calc(var(--radius-card)+8px)] border border-line bg-ivory p-8 shadow-lift md:p-14">
            <Quote
              className="absolute top-8 right-8 size-16 text-sand"
              aria-hidden="true"
              strokeWidth={1.2}
            />
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              <motion.figure
                key={i}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${n}`}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -40 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <div className="flex gap-1" role="img" aria-label={`Rated ${t.rating} out of 5`}>
                  {Array.from({ length: 5 }, (_, s) => (
                    <Star
                      key={s}
                      className={cn(
                        "size-5",
                        s < t.rating ? "fill-orange text-orange" : "text-line",
                      )}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="mt-6 font-display text-[clamp(1.25rem,1rem+1vw,1.9rem)] leading-snug font-medium text-ink">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  {/* photo placeholder (no stock photos of real people) */}
                  <span
                    className="grid size-14 place-items-center rounded-full bg-gradient-to-br from-sand to-mauve text-burgundy"
                    aria-hidden="true"
                  >
                    <UserRound className="size-6" />
                  </span>
                  <span>
                    <span className="block font-display font-semibold">{t.name}</span>
                    <span className="block text-sm text-slate">
                      {t.role}, {t.company}
                    </span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div className="flex gap-2" role="group" aria-label="Choose testimonial">
              {testimonials.map((_, d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => go(d)}
                  aria-label={`Show testimonial ${d + 1}`}
                  aria-current={d === i || undefined}
                  className="grid size-11 place-items-center"
                >
                  <span
                    className={cn(
                      "h-2 rounded-full transition-all duration-500",
                      d === i ? "w-8 bg-burgundy" : "w-2 bg-ink/25",
                    )}
                  />
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(i - 1)}
                aria-label="Previous testimonial"
                className="grid size-12 place-items-center rounded-full border border-line bg-ivory transition-colors hover:border-burgundy hover:bg-burgundy hover:text-white"
              >
                <ArrowLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go(i + 1)}
                aria-label="Next testimonial"
                className="grid size-12 place-items-center rounded-full border border-line bg-ivory transition-colors hover:border-burgundy hover:bg-burgundy hover:text-white"
              >
                <ArrowRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
          <p aria-live="polite" className="sr-only">
            Testimonial {i + 1} of {n}
          </p>
        </div>
      </div>
    </section>
  );
}
