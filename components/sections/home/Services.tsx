"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { TiltCard } from "@/components/animations/TiltCard";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { getLenis } from "@/components/animations/SmoothScroll";
import { coreState, SHAPES, type ShapeId } from "@/lib/three-store";
import { services, type ServiceGroup } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const groupShape: Record<ServiceGroup, ShapeId> = {
  build: SHAPES.cube,
  mobile: SHAPES.phone,
  ai: SHAPES.wave,
};

const groupLabel: Record<ServiceGroup, string> = {
  build: "Build",
  mobile: "Mobile",
  ai: "AI & Automation",
};

export function Services() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const st = useRef<ScrollTrigger | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = section.current!;
        const t = track.current!;
        el.dataset.pinned = "";
        const distance = () => Math.max(0, t.scrollWidth - window.innerWidth + 96);

        const tween = gsap.to(t, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onEnter: () => (coreState.stage = "services"),
            onEnterBack: () => (coreState.stage = "services"),
            onLeaveBack: () => {
              coreState.stage = "hero";
              coreState.target = SHAPES.sphere;
            },
            onUpdate: (self) => {
              const n = services.length;
              const idx = Math.min(n - 1, Math.floor(self.progress * n));
              const s = services[idx]!;
              coreState.target = groupShape[s.group];
              if (counter.current) counter.current.textContent = String(idx + 1).padStart(2, "0");
              if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
            },
          },
        });
        st.current = tween.scrollTrigger ?? null;

        return () => {
          delete el.dataset.pinned;
          st.current = null;
          coreState.stage = "hero";
          coreState.target = SHAPES.sphere;
        };
      });
    },
    { scope: section },
  );

  /** Keyboard users: bring a focused off-screen card into view inside the pinned track. */
  const onCardFocus = (i: number) => {
    const s = st.current;
    if (!s) return;
    const y = s.start + ((s.end - s.start) * (i + 0.5)) / services.length;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { immediate: true });
    else window.scrollTo({ top: y });
  };

  return (
    <section
      ref={section}
      id="services"
      aria-labelledby="services-title"
      className="group/svc relative z-10 py-20 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:py-0 lg:pt-[var(--header-h)]"
    >
      <div className="container-page flex flex-col items-start gap-6">
        <SectionHeader
          id="services-title"
          eyebrow="What we build"
          title="Seven ways we turn *ambition* into product."
          lead="From the first line of code to AI agents that work while you sleep, every service is delivered by the same senior team."
          className="max-w-xl"
        />
        <div className="hidden items-center gap-4 font-display text-sm text-slate group-data-[pinned]/svc:flex">
          <span>
            <span ref={counter} className="text-ink">
              01
            </span>{" "}
            / {String(services.length).padStart(2, "0")}
          </span>
          <span className="relative h-px w-32 overflow-hidden bg-line">
            <span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-burgundy" />
          </span>
        </div>
      </div>

      <div className="no-scrollbar mt-10 snap-x snap-mandatory overflow-x-auto overscroll-x-contain group-data-[pinned]/svc:overflow-visible lg:mt-12">
        <ul
          ref={track}
          className="flex w-max gap-4 px-4 pb-4 will-change-transform md:px-8 lg:gap-6 xl:px-12"
        >
          {services.map((s, i) => (
            <li key={s.slug} className="w-[82vw] max-w-[380px] shrink-0 snap-start lg:w-[380px]">
              <TiltCard className="h-full rounded-[var(--radius-card)]">
                <Link
                  href={`/services/${s.slug}`}
                  onFocus={() => onCardFocus(i)}
                  data-cursor="Explore"
                  className="group relative flex h-full min-h-[430px] flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-ivory p-7 shadow-soft transition-[border-color,box-shadow] duration-500 hover:border-burgundy/30 hover:shadow-lift"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-burgundy to-burgundy-deep text-white shadow-[0_10px_24px_-10px_rgb(122_31_61/0.7)] transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-6">
                      <ServiceIcon name={s.icon} className="size-6" />
                    </span>
                    <span className="font-display text-sm text-slate">
                      {String(i + 1).padStart(2, "0")} · {groupLabel[s.group]}
                    </span>
                  </div>

                  <h3 className="mt-10 text-h3">{s.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-slate">{s.tagline}</p>

                  <ul className="mt-6 mb-7 flex flex-wrap gap-1.5" aria-label="Capabilities">
                    {s.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-line bg-milk px-3 py-1 text-xs font-medium text-ink/80"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex items-end justify-between border-t border-line pt-5">
                    <p className="text-xs text-slate">
                      Starting from
                      <span className="mt-0.5 block font-display text-base font-semibold text-ink">
                        {s.startingFrom}
                      </span>
                    </p>
                    <span className="grid size-11 place-items-center rounded-full border border-line transition-colors duration-300 group-hover:border-orange group-hover:bg-orange">
                      <ArrowUpRight
                        className="size-5 transition-transform duration-300 group-hover:rotate-45"
                        aria-hidden="true"
                      />
                      <span className="sr-only">Explore {s.title}</span>
                    </span>
                  </div>
                </Link>
              </TiltCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
