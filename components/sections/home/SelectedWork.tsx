import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { WorkCard } from "@/components/sections/WorkCard";
import { caseStudies, type CaseStudy } from "@/lib/content/work";
import { cn } from "@/lib/utils";

type Props = {
  items?: CaseStudy[];
  eyebrow?: string;
  title?: string;
  lead?: string;
};

export function SelectedWork({
  items = caseStudies,
  eyebrow = "Selected work",
  title = "Products that *moved the needle.*",
  lead = "A few recent builds across healthcare, fintech, real estate and commerce.",
}: Props) {
  return (
    <section aria-labelledby="work-title" className="section-y">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader id="work-title" eyebrow={eyebrow} title={title} lead={lead} />
          <div data-reveal>
            <Button asChild variant="secondary">
              <Link href="/work">
                View All Projects <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {items.map((c, i) => (
            <li
              key={c.slug}
              data-reveal
              style={{ ["--d" as string]: (i % 2) * 120 }}
              className={cn(i % 2 === 1 && items.length > 2 && "md:mt-20")}
            >
              <WorkCard c={c} />
            </li>
          ))}
        </ul>
        <p className="mt-10 text-xs text-slate">
          [PLACEHOLDER: case studies & metrics, to be replaced with real, client-approved projects]
        </p>
      </div>
    </section>
  );
}
