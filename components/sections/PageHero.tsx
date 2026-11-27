import type { ReactNode } from "react";
import { SplitText } from "@/components/animations/SplitText";
import { Breadcrumbs, type Crumb } from "@/components/seo/Breadcrumbs";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  title: string;
  lead?: string;
  crumbs: Crumb[];
  children?: ReactNode;
  className?: string;
  /** decorative glow colour */
  glow?: "brand" | "sky";
};

/** Standard inner-page hero: breadcrumbs, eyebrow, split-text H1, lead and optional actions. */
export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
  className,
  glow = "brand",
}: Props) {
  return (
    <section
      className={cn(
        "relative overflow-hidden pt-[calc(var(--header-h)+var(--utility-h)+2rem)] pb-14 md:pb-20",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-40 -right-40 size-[620px] rounded-full blur-[110px]",
          glow === "sky"
            ? "bg-sky/25"
            : "bg-gradient-to-br from-orange/20 via-burgundy/10 to-sky/20",
        )}
      />
      <div className="relative container-page">
        <Breadcrumbs items={crumbs} className="hero-fade" />
        <p className="hero-fade mt-10 eyebrow">{eyebrow}</p>
        <SplitText as="h1" mode="hero" text={title} className="mt-4 max-w-4xl text-h1" />
        {lead && (
          <p
            className="hero-fade mt-6 max-w-2xl text-lead text-slate"
            style={{ ["--d" as string]: 400 }}
          >
            {lead}
          </p>
        )}
        {children && (
          <div className="hero-fade mt-8" style={{ ["--d" as string]: 550 }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
