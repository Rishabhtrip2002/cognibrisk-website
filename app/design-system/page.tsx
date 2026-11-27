import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo, LogoMark } from "@/components/brand/Logo";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { Magnetic } from "@/components/animations/Magnetic";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Design System",
  robots: { index: false, follow: false },
};

const colors = [
  {
    name: "Milk",
    token: "--milk",
    hex: "#FAF7F2",
    use: "Background · 60%",
    cls: "bg-milk",
    dark: false,
  },
  {
    name: "Ivory",
    token: "--ivory",
    hex: "#FFFFFF",
    use: "Cards, glass nav",
    cls: "bg-ivory",
    dark: false,
  },
  {
    name: "Sand",
    token: "--sand",
    hex: "#F1EBE3",
    use: "Alt sections",
    cls: "bg-sand",
    dark: false,
  },
  {
    name: "Burgundy",
    token: "--burgundy",
    hex: "#7A1F3D",
    use: "Primary · 30%",
    cls: "bg-burgundy",
    dark: true,
  },
  {
    name: "Burgundy Deep",
    token: "--burgundy-deep",
    hex: "#4E1027",
    use: "Footer, CTA band",
    cls: "bg-burgundy-deep",
    dark: true,
  },
  {
    name: "Orange",
    token: "--orange",
    hex: "#F26B3A",
    use: "CTA only · 10%",
    cls: "bg-orange",
    dark: false,
  },
  {
    name: "Orange Ink",
    token: "--orange-ink",
    hex: "#B8441A",
    use: "Orange text (5.4:1)",
    cls: "bg-orange-ink",
    dark: true,
  },
  {
    name: "Sky",
    token: "--sky",
    hex: "#5DB7E8",
    use: "AI visuals, 3D glow",
    cls: "bg-sky",
    dark: false,
  },
  {
    name: "Sky Ink",
    token: "--sky-ink",
    hex: "#1F6E99",
    use: "Links, focus (5.2:1)",
    cls: "bg-sky-ink",
    dark: true,
  },
  { name: "Ink", token: "--ink", hex: "#1C1A1F", use: "Body text", cls: "bg-ink", dark: true },
  {
    name: "Slate",
    token: "--slate",
    hex: "#6B6570",
    use: "Secondary text",
    cls: "bg-slate",
    dark: true,
  },
  {
    name: "Line",
    token: "--line",
    hex: "#E8E1D8",
    use: "1px borders",
    cls: "bg-line",
    dark: false,
  },
];

const contrast = [
  ["Ink on Milk", "16.2:1", "AAA"],
  ["Slate on Milk", "5.3:1", "AA"],
  ["Burgundy on Milk", "9.4:1", "AAA"],
  ["Ink on Orange (CTA)", "5.7:1", "AA"],
  ["White on Orange", "3.0:1", "Fails — not used"],
  ["#D9531F on White", "4.0:1", "Fails body text — replaced by Orange Ink"],
  ["Orange Ink on White", "5.4:1", "AA"],
  ["Sky Ink on Milk", "5.2:1", "AA"],
  ["White on Burgundy Deep", "14.7:1", "AAA"],
  ["Orange on Burgundy Deep", "4.9:1", "AA"],
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-16">
      <h2 className="text-h3">{title}</h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

export default function DesignSystemPage() {
  return (
    <div className="container-page pt-[calc(var(--header-h)+var(--utility-h)+4rem)] pb-24">
      <p className="eyebrow">Stage 1 · Foundations</p>
      <h1 className="mt-4 text-h1">Cognibrisk design system</h1>
      <p className="mt-4 max-w-2xl text-lead text-slate">
        Tokens, type, components and motion primitives that every page is built from. Not indexed.
      </p>

      <Section title="Logo">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="grid place-items-center rounded-[var(--radius-card)] border border-line bg-ivory p-10 shadow-soft">
            <Logo withTagline />
          </div>
          <div className="grid place-items-center rounded-[var(--radius-card)] bg-burgundy-deep p-10">
            <Logo tone="light" withTagline />
          </div>
          <div className="grid place-items-center rounded-[var(--radius-card)] border border-line bg-sand p-10">
            <LogoMark className="size-20" />
          </div>
        </div>
      </Section>

      <Section title="Colour · 60 / 30 / 10">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {colors.map((c) => (
            <li
              key={c.token}
              className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-ivory"
            >
              <div
                className={`${c.cls} flex h-24 items-end p-3 ${c.dark ? "text-white" : "text-ink"}`}
              >
                <span className="font-mono text-xs">{c.hex}</span>
              </div>
              <div className="p-3">
                <p className="font-display font-semibold">{c.name}</p>
                <p className="font-mono text-xs text-slate">{c.token}</p>
                <p className="mt-1 text-xs text-slate">{c.use}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-8 overflow-x-auto rounded-[var(--radius-card)] border border-line bg-ivory">
          <table className="w-full min-w-[520px] text-left text-sm">
            <caption className="sr-only">Contrast ratios</caption>
            <thead className="bg-sand">
              <tr>
                <th scope="col" className="p-4 font-display">
                  Pair
                </th>
                <th scope="col" className="p-4 font-display">
                  Ratio
                </th>
                <th scope="col" className="p-4 font-display">
                  WCAG 2.1
                </th>
              </tr>
            </thead>
            <tbody>
              {contrast.map(([pair, ratio, pass]) => (
                <tr key={pair} className="border-t border-line">
                  <td className="p-4">{pair}</td>
                  <td className="p-4 font-mono">{ratio}</td>
                  <td className="p-4">{pass}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Typography · General Sans + Inter, fluid clamp() scale">
        <div className="grid gap-6">
          <p className="text-display font-semibold">Display</p>
          <p className="font-display text-h1 font-semibold">Heading 1</p>
          <p className="font-display text-h2 font-semibold">Heading 2</p>
          <p className="font-display text-h3 font-semibold">Heading 3</p>
          <p className="max-w-2xl text-lead text-slate">
            Lead — Inter at a fluid 17–21px with generous 1.6 line height for comfortable reading.
          </p>
          <p className="max-w-2xl">
            Body — Inter 16px. Links use{" "}
            <a href="#" className="text-sky-ink underline underline-offset-4">
              Sky Ink
            </a>{" "}
            for 5.2:1 contrast. Key words get the{" "}
            <span className="animate-gradient text-gradient font-semibold">animated gradient</span>.
          </p>
          <p className="eyebrow">Eyebrow label</p>
        </div>
      </Section>

      <Section title="Buttons (hover for magnetic + colour shift)">
        <div className="flex flex-wrap items-center gap-3">
          <Magnetic>
            <Button>
              Start Your Project <ArrowUpRight className="size-4" />
            </Button>
          </Magnetic>
          <Button variant="secondary">View Our Work</Button>
          <Button variant="dark">
            Dark <ArrowRight className="size-4" />
          </Button>
          <Button variant="ghost">Ghost</Button>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
        </div>
        <div className="on-dark mt-6 flex flex-wrap gap-3 rounded-[var(--radius-card)] bg-burgundy-deep p-8">
          <Button variant="light">On dark</Button>
          <Button variant="outlineLight">Outline light</Button>
          <Button>Primary</Button>
        </div>
      </Section>

      <Section title="Cards · 22px radius, 1px border, soft shadow">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 4).map((s) => (
            <li
              key={s.slug}
              className="group rounded-[var(--radius-card)] border border-line bg-ivory p-6 shadow-soft transition-shadow duration-500 hover:shadow-lift"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-milk text-burgundy">
                <ServiceIcon name={s.icon} className="size-5" />
              </span>
              <h3 className="mt-5 text-lg">{s.title}</h3>
              <p className="mt-2 text-sm text-slate">{s.tagline}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {s.tags.slice(0, 3).map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-line px-2.5 py-1 text-xs text-slate"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
