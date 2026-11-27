import {
  siAnthropic,
  siDocker,
  siFastapi,
  siFigma,
  siFirebase,
  siFlutter,
  siGooglecloud,
  siGooglegemini,
  siHuggingface,
  siKotlin,
  siKubernetes,
  siLangchain,
  siMongodb,
  siN8n,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siSupabase,
  siSwift,
  siTailwindcss,
  siTypescript,
  siVercel,
} from "simple-icons";
import { SectionHeader } from "@/components/sections/SectionHeader";

type Tech = { name: string; path?: string; hex?: string };
const si = (i: { title: string; path: string; hex: string }): Tech => ({
  name: i.title,
  path: i.path,
  hex: `#${i.hex}`,
});

const groups: { label: string; items: Tech[] }[] = [
  {
    label: "Web & Frontend",
    items: [si(siReact), si(siNextdotjs), si(siTypescript), si(siTailwindcss), si(siFigma)],
  },
  {
    label: "Mobile",
    items: [
      si(siFlutter),
      { name: "React Native", path: siReact.path, hex: "#61DAFB" },
      si(siSwift),
      si(siKotlin),
    ],
  },
  {
    label: "Backend & Data",
    items: [
      si(siNodedotjs),
      si(siPython),
      si(siFastapi),
      si(siPostgresql),
      si(siMongodb),
      si(siRedis),
    ],
  },
  {
    label: "Cloud & DevOps",
    items: [
      { name: "AWS" },
      si(siGooglecloud),
      si(siVercel),
      si(siDocker),
      si(siKubernetes),
      si(siFirebase),
      si(siSupabase),
    ],
  },
  {
    label: "AI & Automation",
    items: [
      { name: "OpenAI" },
      si(siAnthropic),
      si(siGooglegemini),
      si(siLangchain),
      si(siHuggingface),
      si(siN8n),
    ],
  },
];

export function TechStack() {
  let n = 0;
  return (
    <section aria-labelledby="tech-title" className="border-y border-line bg-ivory section-y">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeader
          id="tech-title"
          eyebrow="Tech stack"
          title="Proven tools, *chosen for your goals.*"
          lead="We pick technology for longevity, performance and hiring-friendliness, never for hype. Here's what we ship with most."
        />
        <div className="grid gap-8">
          {groups.map((g) => (
            <div key={g.label}>
              <h3 className="text-sm font-semibold tracking-[0.12em] text-slate uppercase">
                {g.label}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.items.map((t) => (
                  <li
                    key={t.name}
                    data-reveal="scale"
                    style={{ ["--d" as string]: (n++ % 8) * 50 }}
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
                        {t.name.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                    <span className="text-sm font-medium">{t.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="text-xs text-slate">
            Logos are trademarks of their respective owners and indicate technologies we use, not
            endorsements.
          </p>
        </div>
      </div>
    </section>
  );
}
