"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { WorkCard } from "@/components/sections/WorkCard";
import type { CaseStudy } from "@/lib/content/work";
import { services } from "@/lib/site";
import { cn } from "@/lib/utils";

function Chips({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-semibold text-slate">{label}:</span>
      {[{ value: "all", label: "All" }, ...options].map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "min-h-11 rounded-full border px-4 text-sm font-medium transition-colors",
            value === o.value
              ? "border-burgundy bg-burgundy text-white"
              : "border-line bg-ivory hover:border-burgundy/40",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Case-study grid filterable by service and industry (no page reload, results announced politely). */
export function WorkGrid({ items }: { items: CaseStudy[] }) {
  const [service, setService] = useState("all");
  const [industry, setIndustry] = useState("all");
  const reduced = useReducedMotion();

  const industries = useMemo(() => [...new Set(items.map((c) => c.industry))], [items]);
  const serviceOptions = useMemo(
    () =>
      services
        .filter((s) => items.some((c) => c.services.includes(s.slug)))
        .map((s) => ({ value: s.slug, label: s.short })),
    [items],
  );
  const filtered = items.filter(
    (c) =>
      (service === "all" || c.services.includes(service)) &&
      (industry === "all" || c.industry === industry),
  );

  return (
    <div>
      <div className="grid gap-4 rounded-[var(--radius-card)] border border-line bg-ivory p-5">
        <Chips label="Service" options={serviceOptions} value={service} onChange={setService} />
        <Chips
          label="Industry"
          options={industries.map((i) => ({ value: i, label: i }))}
          value={industry}
          onChange={setIndustry}
        />
      </div>
      <p aria-live="polite" className="mt-6 text-sm text-slate">
        Showing {filtered.length} of {items.length} projects
      </p>

      <motion.ul layout={!reduced} className="mt-6 grid gap-x-6 gap-y-14 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((c) => (
            <motion.li
              key={c.slug}
              layout={!reduced}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <WorkCard c={c} headingLevel="h2" />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {filtered.length === 0 && (
        <p className="mt-10 rounded-[var(--radius-card)] border border-dashed border-line p-10 text-center text-slate">
          No projects match these filters yet. Try another combination.
        </p>
      )}
    </div>
  );
}
