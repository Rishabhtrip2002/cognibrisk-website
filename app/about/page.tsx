import type { Metadata } from "next";
import { alt } from "@/lib/seo";
import {
  Award,
  Compass,
  Eye,
  Gem,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Target,
  UserRound,
} from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { CtaBand } from "@/components/sections/CtaBand";
import { Counter } from "@/components/animations/Counter";
import { TiltCard } from "@/components/animations/TiltCard";
import { trustStats } from "@/lib/content/home";

export const metadata: Metadata = {
  title: "About Us: An AI-First Product Engineering Studio",
  description:
    "Cognibrisk Technologies is an Indian product engineering studio building software, apps, SaaS and AI agents with a senior team, fixed quotes and full IP ownership.",
  alternates: alt("/about"),
};

const values = [
  {
    Icon: Gem,
    title: "Craft over shortcuts",
    body: "We sweat the details users feel: speed, clarity, accessibility.",
  },
  {
    Icon: HeartHandshake,
    title: "Radical transparency",
    body: "Fixed quotes, honest timelines and bad news delivered early.",
  },
  {
    Icon: Target,
    title: "Outcomes, not output",
    body: "We measure success in your metrics, not in tickets closed.",
  },
  {
    Icon: ShieldCheck,
    title: "Privacy by design",
    body: "Security, consent and data minimisation built in from day one.",
  },
  {
    Icon: Lightbulb,
    title: "Curious by default",
    body: "We prototype new AI capabilities so you don't have to gamble.",
  },
  {
    Icon: Compass,
    title: "Long-term partners",
    body: "Most clients stay with us well beyond their first launch.",
  },
];

/** [PLACEHOLDER] team members. Use real names & photos only with consent. No stock photos. */
const team = [
  { name: "[PLACEHOLDER: Founder name]", role: "Founder & CEO" },
  { name: "[PLACEHOLDER: Name]", role: "Head of Engineering" },
  { name: "[PLACEHOLDER: Name]", role: "Head of AI" },
  { name: "[PLACEHOLDER: Name]", role: "Design Lead" },
];

const timeline = [
  {
    year: "[PLACEHOLDER: 2020]",
    title: "Founded",
    body: "Started as a two-person studio building websites for local businesses.",
  },
  {
    year: "[PLACEHOLDER: 2022]",
    title: "Product & mobile",
    body: "Grew into SaaS and mobile app development for start-ups and SMEs.",
  },
  {
    year: "[PLACEHOLDER: 2024]",
    title: "AI-first",
    body: "Launched our AI practice: chatbots, automations and voice agents.",
  },
  {
    year: "[PLACEHOLDER: 2026]",
    title: "Going global",
    body: "Serving clients across India, the Middle East, Europe and the US.",
  },
];

const certs = [
  "[PLACEHOLDER: ISO/IEC 27001]",
  "[PLACEHOLDER: Startup India / DPIIT]",
  "[PLACEHOLDER: AWS Partner]",
  "[PLACEHOLDER: Clutch / GoodFirms rating]",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="We're the product team *ambitious businesses wish they had.*"
        lead="Cognibrisk Technologies is an AI-first product engineering studio from India. We design, build and scale software, apps and AI agents, with one senior team from first sketch to long after launch."
        crumbs={[{ name: "About", href: "/about" }]}
      />

      <section aria-label="Company in numbers" className="container-page pb-16">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line md:grid-cols-4">
          {trustStats.map((s) => (
            <div key={s.label} className="bg-ivory p-6">
              <dt className="text-sm text-slate">{s.label}</dt>
              <dd className="mt-1 font-display text-4xl font-semibold">
                <Counter value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-xs text-slate">[PLACEHOLDER: replace with verified figures]</p>
      </section>

      <section aria-labelledby="story-title" className="border-y border-line bg-ivory section-y">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <SectionHeader
            id="story-title"
            eyebrow="Our story"
            title="Built by builders, *for builders.*"
          />
          <div className="grid gap-5 text-lead text-slate" data-reveal>
            <p>
              [PLACEHOLDER: Founder story] Cognibrisk started with a simple frustration: great ideas
              were dying in agency hand-offs, vague quotes and code nobody could maintain.
            </p>
            <p>
              So we built the studio we wanted to hire: a small, senior team that owns outcomes,
              prices honestly and treats every product like our own. Today we combine that craft
              with practical AI to help businesses move faster than their competitors.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Mission and vision" className="section-y">
        <div className="container-page grid gap-5 md:grid-cols-2">
          {[
            {
              Icon: Target,
              label: "Mission",
              text: "To help ambitious businesses turn ideas into reliable, beautiful software and AI that measurably grows their business.",
            },
            {
              Icon: Eye,
              label: "Vision",
              text: "To be India's most trusted AI-first product studio, known globally for craft, honesty and results.",
            },
          ].map(({ Icon, label, text }, i) => (
            <div
              key={label}
              data-reveal
              style={{ ["--d" as string]: i * 120 }}
              className={
                i === 0
                  ? "on-dark rounded-[var(--radius-card)] bg-burgundy-deep p-10 text-white"
                  : "rounded-[var(--radius-card)] border border-line bg-ivory p-10"
              }
            >
              <Icon
                className={i === 0 ? "size-8 text-orange" : "size-8 text-burgundy"}
                aria-hidden="true"
              />
              <h2 className={i === 0 ? "mt-6 text-h3 text-white" : "mt-6 text-h3"}>{label}</h2>
              <p className={i === 0 ? "mt-3 text-lead text-mauve" : "mt-3 text-lead text-slate"}>
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="values-title" className="bg-sand section-y">
        <div className="container-page">
          <SectionHeader
            id="values-title"
            eyebrow="Values"
            title="What we *won't compromise on.*"
            align="center"
            className="mx-auto"
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(({ Icon, title, body }, i) => (
              <li key={title} data-reveal style={{ ["--d" as string]: (i % 3) * 90 }}>
                <TiltCard className="h-full rounded-[var(--radius-card)]" max={5}>
                  <div className="h-full rounded-[var(--radius-card)] border border-line bg-ivory p-7 shadow-soft">
                    <Icon className="size-6 text-burgundy" aria-hidden="true" />
                    <h3 className="mt-5 text-xl">{title}</h3>
                    <p className="mt-2 text-slate">{body}</p>
                  </div>
                </TiltCard>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="team-title" className="section-y">
        <div className="container-page">
          <SectionHeader
            id="team-title"
            eyebrow="Leadership"
            title="The people *behind the work.*"
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <li
                key={m.role}
                data-reveal
                style={{ ["--d" as string]: i * 80 }}
                className="rounded-[var(--radius-card)] border border-line bg-ivory p-5"
              >
                <div
                  className="grid aspect-square place-items-center rounded-2xl bg-gradient-to-br from-sand to-mauve/60 text-burgundy"
                  aria-hidden="true"
                >
                  <UserRound className="size-14" strokeWidth={1.2} />
                </div>
                <h3 className="mt-5 text-lg">{m.name}</h3>
                <p className="text-sm text-slate">{m.role}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-slate">
            [PLACEHOLDER: team photos, real people only, with their consent]
          </p>
        </div>
      </section>

      <section aria-labelledby="timeline-title" className="border-y border-line bg-ivory section-y">
        <div className="container-page">
          <SectionHeader id="timeline-title" eyebrow="Journey" title="How we *got here.*" />
          <ol className="relative mt-14 grid gap-8 md:grid-cols-4 md:gap-6">
            <span
              aria-hidden="true"
              className="absolute top-3 right-0 left-0 hidden h-px bg-gradient-to-r from-burgundy via-orange to-sky md:block"
            />
            {timeline.map((t, i) => (
              <li
                key={t.title}
                data-reveal
                style={{ ["--d" as string]: i * 120 }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="relative z-10 block size-6 rounded-full border-4 border-ivory bg-burgundy shadow-[0_0_0_2px_var(--burgundy)]"
                />
                <p className="mt-5 font-display text-sm font-semibold text-burgundy">{t.year}</p>
                <h3 className="mt-1 text-xl">{t.title}</h3>
                <p className="mt-2 text-slate">{t.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="certs-title" className="section-y">
        <div className="container-page">
          <SectionHeader id="certs-title" eyebrow="Trust" title="Certifications & *recognition*" />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {certs.map((c) => (
              <li
                key={c}
                className="flex items-center gap-3 rounded-[var(--radius-card)] border border-dashed border-line bg-ivory p-5 text-sm font-medium"
              >
                <Award className="size-6 shrink-0 text-burgundy" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title="Let's build something *you're proud of.*" />
    </>
  );
}
