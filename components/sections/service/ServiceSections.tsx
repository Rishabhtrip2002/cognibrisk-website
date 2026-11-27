import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Bell,
  Bot,
  CalendarCheck,
  Check,
  Cloud,
  Code,
  CreditCard,
  Database,
  FileText,
  Gauge,
  Globe,
  Languages,
  Layers,
  LayoutDashboard,
  Lock,
  MessageSquare,
  Mic,
  PenTool,
  Phone,
  Plug,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Users,
  Workflow,
  X,
  Zap,
  CalendarDays,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/animations/Magnetic";
import { SplitText } from "@/components/animations/SplitText";
import { TiltCard } from "@/components/animations/TiltCard";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import type { IconName, ServiceDetail } from "@/lib/content/services";
import { services, type Service } from "@/lib/site";
import { techIcon } from "@/lib/tech-icons";

const icons: Record<IconName, typeof Zap> = {
  layout: LayoutDashboard,
  shield: ShieldCheck,
  zap: Zap,
  plug: Plug,
  database: Database,
  chart: BarChart3,
  bot: Bot,
  phone: Phone,
  globe: Globe,
  search: Search,
  cart: ShoppingCart,
  lock: Lock,
  refresh: RefreshCw,
  users: Users,
  mic: Mic,
  workflow: Workflow,
  file: FileText,
  message: MessageSquare,
  bell: Bell,
  cloud: Cloud,
  gauge: Gauge,
  languages: Languages,
  calendar: CalendarCheck,
  sparkles: Sparkles,
  code: Code,
  smartphone: Smartphone,
  credit: CreditCard,
  layers: Layers,
  pen: PenTool,
};

const d = (ms: number) => ({ ["--d" as string]: ms });

/* ─────────────────────────────── Hero ─────────────────────────────── */
export function ServiceHero({ s, base }: { s: ServiceDetail; base: Service }) {
  return (
    <section
      aria-labelledby="service-title"
      className="relative z-10 flex min-h-[92svh] flex-col justify-end pt-[max(46svh,340px)] pb-14 lg:justify-center lg:pt-[calc(var(--header-h)+var(--utility-h)+4rem)] lg:pb-20"
    >
      <div className="container-page">
        <Breadcrumbs
          items={[
            { name: "Services", href: "/services" },
            { name: base.title, href: `/services/${s.slug}` },
          ]}
          className="hero-fade absolute top-[calc(var(--header-h)+var(--utility-h)+1rem)] lg:static lg:mb-8"
        />
        <div className="max-w-[44rem]">
          <p className="hero-fade inline-flex items-center gap-2 rounded-full border border-line bg-ivory/85 px-4 py-2 text-[0.85rem] font-medium text-burgundy shadow-soft backdrop-blur">
            <ServiceIcon name={base.icon} className="size-4 text-orange-ink" />
            {s.hero.eyebrow}
          </p>
          <SplitText
            as="h1"
            id="service-title"
            mode="hero"
            text={s.hero.title}
            className="mt-6 text-[clamp(2.3rem,1.3rem+3vw,4rem)] leading-[1.05] font-semibold tracking-[-0.03em]"
          />
          <p className="hero-fade mt-6 max-w-xl text-lead text-slate" style={d(400)}>
            {s.hero.lead}
          </p>
          <ul className="hero-fade mt-7 flex flex-wrap gap-2" style={d(520)}>
            {s.hero.highlights.map((h) => (
              <li
                key={h}
                className="flex items-center gap-1.5 rounded-full border border-line bg-ivory/85 px-3.5 py-1.5 text-sm font-medium backdrop-blur"
              >
                <Check className="size-4 text-burgundy" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
          <div className="hero-fade mt-9 flex flex-wrap items-center gap-3" style={d(640)}>
            <Magnetic>
              <Button asChild size="lg">
                <Link href={`/get-a-quote?service=${s.slug}`}>
                  Get a Fixed Quote <ArrowUpRight className="size-5" />
                </Link>
              </Button>
            </Magnetic>
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact#book">
                <CalendarDays className="size-5" /> Book a Free Call
              </Link>
            </Button>
          </div>
          <p className="hero-fade mt-6 text-sm text-slate" style={d(760)}>
            Starting from{" "}
            <span className="font-display font-semibold text-ink">{base.startingFrom}</span> ·{" "}
            {s.pricing.timeline}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Problem → Solution ───────────────────────── */
export function ProblemSolution({ s }: { s: ServiceDetail }) {
  return (
    <section aria-labelledby="problem-title" className="border-t border-line bg-ivory section-y">
      <div className="container-page">
        <SectionHeader id="problem-title" eyebrow="The challenge" title="Sound *familiar?*" />
        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.05fr]">
          <ul className="grid gap-4">
            {s.problems.map((p, i) => (
              <li
                key={p.title}
                data-reveal
                style={d(i * 100)}
                className="flex gap-5 rounded-[var(--radius-card)] border border-line bg-milk p-6"
              >
                <span
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-sand text-burgundy"
                  aria-hidden="true"
                >
                  <X className="size-5" />
                </span>
                <div>
                  <h3 className="text-lg">{p.title}</h3>
                  <p className="mt-1.5 text-slate">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <div
            data-reveal
            style={d(150)}
            className="on-dark relative overflow-hidden rounded-[var(--radius-card)] bg-burgundy-deep p-8 text-white md:p-10"
          >
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 size-72 rounded-full bg-orange/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -left-10 size-64 rounded-full bg-sky/20 blur-3xl"
            />
            <div className="relative">
              <p className="eyebrow text-orange">Our approach</p>
              <h3 className="mt-4 text-h3 text-white">{s.solution.title}</h3>
              <p className="mt-4 text-mauve">{s.solution.body}</p>
              <ul className="mt-8 grid gap-3">
                {s.solution.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span
                      className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-orange text-ink"
                      aria-hidden="true"
                    >
                      <Check className="size-3.5" strokeWidth={3} />
                    </span>
                    <span className="text-white">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Deliverables ─────────────────────────── */
export function Deliverables({ s }: { s: ServiceDetail }) {
  return (
    <section aria-labelledby="deliverables-title" className="section-y">
      <div className="container-page">
        <SectionHeader
          id="deliverables-title"
          eyebrow="What you get"
          title="Features & *deliverables*"
          lead="Everything is scoped, itemised and agreed before we start, with no hidden extras."
          align="center"
          className="mx-auto"
        />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.deliverables.map((f, i) => {
            const Icon = icons[f.icon];
            return (
              <li key={f.title} data-reveal style={d((i % 3) * 90)}>
                <TiltCard className="h-full rounded-[var(--radius-card)]" max={5}>
                  <div className="h-full rounded-[var(--radius-card)] border border-line bg-ivory p-7 shadow-soft transition-shadow duration-500 hover:shadow-lift">
                    <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-burgundy to-burgundy-deep text-white">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 text-xl">{f.title}</h3>
                    <p className="mt-2 text-slate">{f.body}</p>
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

/* ─────────────────────────── IP / NDA note ─────────────────────────── */
export function IpNote() {
  return (
    <section aria-label="Code and IP ownership" className="pb-6">
      <div className="container-page">
        <div
          data-reveal
          className="flex flex-col gap-5 rounded-[var(--radius-card)] border border-burgundy/20 bg-gradient-to-r from-[#F7EEF1] to-ivory p-6 md:flex-row md:items-center md:p-8"
        >
          <span
            className="grid size-14 shrink-0 place-items-center rounded-2xl bg-burgundy text-white"
            aria-hidden="true"
          >
            <ShieldCheck className="size-7" />
          </span>
          <div className="flex-1">
            <p className="font-display text-xl font-semibold text-ink">
              Your code &amp; IP belong to you.
            </p>
            <p className="mt-1 text-slate">
              We sign your NDA before discovery. On full payment, 100% of the source code, designs
              and intellectual property transfer to you, in writing, in every contract.
            </p>
          </div>
          <Link
            href="/legal/terms"
            className="inline-flex min-h-11 items-center gap-1.5 link-underline font-display font-semibold text-burgundy"
          >
            Read our terms <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Tech stack ─────────────────────────── */
export function ServiceStack({ s }: { s: ServiceDetail }) {
  return (
    <section aria-labelledby="stack-title" className="border-y border-line bg-ivory section-y">
      <div className="container-page grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeader
          id="stack-title"
          eyebrow="Tech stack"
          title="Built with *proven tools.*"
          lead="We recommend the stack that fits your goals, team and budget. These are our usual go-tos."
        />
        <ul className="flex flex-wrap gap-2.5">
          {s.stack.map((name, i) => {
            const t = techIcon(name);
            return (
              <li
                key={name}
                data-reveal="scale"
                style={d(i * 45)}
                className="group flex h-12 items-center gap-2.5 rounded-full border border-line bg-milk pr-5 pl-3 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-burgundy/30 hover:shadow-soft"
              >
                {t.path ? (
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="size-5 fill-ink/75 transition-colors duration-300 group-hover:fill-[var(--brand)]"
                    style={{ ["--brand" as string]: t.hex }}
                  >
                    <path d={t.path} />
                  </svg>
                ) : (
                  <span
                    aria-hidden="true"
                    className="grid size-6 place-items-center rounded-md bg-ink font-display text-[9px] font-bold text-white"
                  >
                    {name
                      .replace(/[^A-Za-z]/g, "")
                      .slice(0, 2)
                      .toUpperCase()}
                  </span>
                )}
                <span className="text-sm font-medium">{name}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ─────────────────────────── Use cases ─────────────────────────── */
export function UseCases({ s }: { s: ServiceDetail }) {
  return (
    <section aria-labelledby="usecases-title" className="section-y">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            id="usecases-title"
            eyebrow="Use cases"
            title="How teams *put it to work*"
          />
          <Link
            data-reveal
            href="/industries"
            className="inline-flex min-h-11 items-center gap-1.5 link-underline font-display font-semibold text-burgundy"
          >
            All industries <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {s.useCases.map((u, i) => (
            <li
              key={u.title}
              data-reveal
              style={d((i % 2) * 100)}
              className="group relative overflow-hidden rounded-[var(--radius-card)] border border-line bg-ivory p-7 transition-colors duration-500 hover:border-burgundy/25"
            >
              <span
                aria-hidden="true"
                data-n={String(i + 1).padStart(2, "0")}
                className="absolute top-5 right-6 font-display text-5xl leading-none font-semibold text-sand transition-colors duration-500 group-hover:text-orange/30 before:content-[attr(data-n)]"
              />
              <span className="relative text-xs font-semibold tracking-[0.12em] text-burgundy uppercase">
                {u.industry}
              </span>
              <h3 className="relative mt-3 pr-16 text-xl">{u.title}</h3>
              <p className="relative mt-2 text-slate">{u.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─────────────────────────── Pricing ─────────────────────────── */
export function ServicePricing({ s, base }: { s: ServiceDetail; base: Service }) {
  return (
    <section aria-labelledby="svc-pricing-title" className="bg-sand section-y">
      <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <SectionHeader
          id="svc-pricing-title"
          eyebrow="Pricing"
          title="Transparent pricing, *fixed before we start.*"
          lead="Every project gets an itemised quote with milestones. Prefer a monthly team? Ask about our Dedicated Team model."
        />
        <div
          data-reveal
          className="overflow-hidden rounded-[calc(var(--radius-card)+6px)] border border-line bg-ivory shadow-lift"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line p-8">
            <div>
              <p className="text-sm text-slate">{base.title} starting from</p>
              <p className="mt-1 font-display text-3xl font-semibold text-ink">
                {base.startingFrom}
              </p>
              <p className="mt-1 text-sm text-slate">{s.pricing.note} Prices exclude GST.</p>
            </div>
            <span className="rounded-full bg-sand px-3 py-1.5 text-sm font-semibold text-burgundy">
              {s.pricing.timeline}
            </span>
          </div>
          <div className="p-8">
            <p className="font-display font-semibold">What&apos;s included</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {s.pricing.includes.map((x) => (
                <li key={x} className="flex gap-2.5 text-[0.95rem]">
                  <Check className="mt-0.5 size-5 shrink-0 text-burgundy" aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link href={`/get-a-quote?service=${s.slug}`}>
                  Get a Quote <ArrowUpRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href="/pricing">Compare engagement models</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Other services ─────────────────────────── */
export function OtherServices({ current }: { current: string }) {
  return (
    <section aria-labelledby="other-title" className="section-y pt-0">
      <div className="container-page">
        <h2 id="other-title" className="text-h3">
          Explore other services
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services
            .filter((x) => x.slug !== current)
            .map((x) => (
              <li key={x.slug}>
                <Link
                  href={`/services/${x.slug}`}
                  className="group flex min-h-16 items-center gap-3 rounded-2xl border border-line bg-ivory p-4 transition-colors duration-300 hover:border-burgundy/30"
                >
                  <span className="grid size-10 place-items-center rounded-xl bg-sand text-burgundy transition-colors group-hover:bg-burgundy group-hover:text-white">
                    <ServiceIcon name={x.icon} className="size-[18px]" />
                  </span>
                  <span className="flex-1 font-display font-semibold">{x.title}</span>
                  <ArrowUpRight
                    className="size-4 text-slate transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-burgundy"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
