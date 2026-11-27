import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  ShoppingBag,
  Truck,
  UtensilsCrossed,
} from "lucide-react";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { industries } from "@/lib/content/home";

const icons = {
  heart: HeartPulse,
  landmark: Landmark,
  graduation: GraduationCap,
  bag: ShoppingBag,
  building: Building2,
  truck: Truck,
  utensils: UtensilsCrossed,
  factory: Factory,
};

export function Industries() {
  return (
    <section aria-labelledby="industries-title" className="section-y">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            id="industries-title"
            eyebrow="Industries"
            title="Deep context in the sectors *we serve.*"
          />
          <Link
            data-reveal
            href="/industries"
            className="inline-flex min-h-11 items-center gap-1.5 link-underline font-display font-semibold text-burgundy"
          >
            All industries <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind, i) => {
            const Icon = icons[ind.icon];
            return (
              <li
                key={ind.name}
                data-reveal
                style={{ ["--d" as string]: (i % 4) * 80 }}
                className="bg-ivory"
              >
                <div className="group relative h-full overflow-hidden p-7 transition-colors duration-500 hover:bg-burgundy-deep">
                  <Icon
                    className="size-7 text-burgundy transition-colors duration-500 group-hover:text-orange"
                    aria-hidden="true"
                    strokeWidth={1.6}
                  />
                  <h3 className="mt-8 text-xl transition-colors duration-500 group-hover:text-white">
                    {ind.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate transition-colors duration-500 group-hover:text-mauve">
                    {ind.blurb}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
