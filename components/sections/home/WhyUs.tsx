import { Clock, Cpu, LifeBuoy, Receipt, ShieldCheck, Users } from "lucide-react";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { TiltCard } from "@/components/animations/TiltCard";
import { whyPoints } from "@/lib/content/home";
import { cn } from "@/lib/utils";

const icons = {
  users: Users,
  receipt: Receipt,
  cpu: Cpu,
  shield: ShieldCheck,
  lifebuoy: LifeBuoy,
  clock: Clock,
};

export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="section-y">
      <div className="container-page">
        <SectionHeader
          id="why-title"
          eyebrow="Why Cognibrisk"
          title="The partner you'd *hire again.*"
          lead="Agency polish, product-studio thinking and engineering you can trust with your business."
          align="center"
          className="mx-auto"
        />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whyPoints.map((p, i) => {
            const Icon = icons[p.icon];
            const featured = i === 3;
            return (
              <li key={p.title} data-reveal style={{ ["--d" as string]: (i % 3) * 100 }}>
                <TiltCard className="h-full rounded-[var(--radius-card)]" max={5}>
                  <div
                    className={cn(
                      "h-full rounded-[var(--radius-card)] border p-7 transition-shadow duration-500 hover:shadow-lift",
                      featured
                        ? "on-dark border-burgundy bg-burgundy text-white"
                        : "border-line bg-ivory shadow-soft",
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-12 place-items-center rounded-2xl",
                        featured ? "bg-white/10 text-orange" : "bg-sand text-burgundy",
                      )}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className={cn("mt-6 text-xl", featured && "text-white")}>{p.title}</h3>
                    <p className={cn("mt-2", featured ? "text-mauve" : "text-slate")}>{p.body}</p>
                  </div>
                </TiltCard>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
