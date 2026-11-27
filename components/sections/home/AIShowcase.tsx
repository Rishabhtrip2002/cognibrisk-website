import Link from "next/link";
import {
  ArrowRight,
  Database,
  FileText,
  Mail,
  MessageCircle,
  Mic,
  PhoneCall,
  Sparkles,
  Workflow,
} from "lucide-react";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { ChatDemo } from "./ChatDemo";

function Panel({
  label,
  title,
  href,
  icon: Icon,
  children,
  delay = 0,
}: {
  label: string;
  title: string;
  href: string;
  icon: typeof Mic;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <article
      data-reveal
      style={{ ["--d" as string]: delay }}
      className="flex flex-col rounded-[var(--radius-card)] border border-line bg-ivory/90 p-6 shadow-soft backdrop-blur"
    >
      <div className="mb-5 flex items-center justify-between">
        <p className="inline-flex items-center gap-2 rounded-full bg-sky/15 px-3 py-1 text-xs font-semibold text-sky-ink">
          <Icon className="size-3.5" aria-hidden="true" />
          {label}
        </p>
        <span className="text-xs text-slate">Live demo</span>
      </div>
      <div className="flex-1">{children}</div>
      <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-5">
        <h3 className="text-lg">{title}</h3>
        <Link
          href={href}
          className="inline-flex shrink-0 items-center gap-1 link-underline text-sm font-semibold text-sky-ink"
        >
          Learn more <ArrowRight className="size-4" aria-hidden="true" />
          <span className="sr-only">about {title}</span>
        </Link>
      </div>
    </article>
  );
}

const bars = Array.from({ length: 36 }, (_, i) => {
  const env = Math.exp(-Math.pow((i - 17.5) / 9, 2));
  return { h: 18 + env * 82, d: ((i * 137) % 100) / 100 };
});

function VoiceDemo() {
  return (
    <div data-loop className="flex h-full flex-col">
      <p className="sr-only">
        Demo: an AI voice agent answers an inbound call, speaks in Hindi and English, and books a
        site visit into the CRM.
      </p>
      <div
        aria-hidden="true"
        className="flex items-center gap-3 rounded-2xl bg-burgundy-deep p-4 text-white"
      >
        <span className="relative grid size-10 place-items-center rounded-full bg-orange text-ink">
          <PhoneCall className="size-4" />
          <span className="absolute inset-0 animate-[node-pulse_1.8s_ease-out_infinite] rounded-full bg-orange" />
        </span>
        <div className="flex-1">
          <p className="font-display text-sm font-semibold">Incoming call · Aria (AI)</p>
          <p className="text-xs text-mauve">00:42 · Hindi + English</p>
        </div>
        <Mic className="size-4 text-orange" />
      </div>
      <div aria-hidden="true" className="my-6 flex h-28 items-center justify-center gap-[3px]">
        {bars.map((b, i) => (
          <span
            key={i}
            className="w-1.5 origin-center animate-[wave-bar_1.1s_ease-in-out_infinite] rounded-full bg-gradient-to-t from-sky-ink to-sky"
            style={{ height: `${b.h}%`, animationDelay: `${-b.d * 1.1}s` }}
          />
        ))}
      </div>
      <ul aria-hidden="true" className="grid gap-2 text-sm">
        <li className="rounded-xl bg-milk px-3 py-2 text-slate">
          <span className="font-semibold text-ink">Caller:</span> Kal site visit ho sakta hai?
        </li>
        <li className="rounded-xl bg-sky/10 px-3 py-2 text-ink">
          <span className="font-semibold text-sky-ink">Aria:</span> Bilkul! Tomorrow 11 AM is booked
          ✓
        </li>
      </ul>
    </div>
  );
}

const flowNodes = [
  { x: 40, y: 50, label: "Form", Icon: FileText },
  { x: 40, y: 170, label: "Email", Icon: Mail },
  { x: 170, y: 110, label: "AI", Icon: Sparkles, hub: true },
  { x: 300, y: 50, label: "CRM", Icon: Database },
  { x: 300, y: 170, label: "WhatsApp", Icon: MessageCircle },
];
const flowEdges: [number, number][] = [
  [0, 2],
  [1, 2],
  [2, 3],
  [2, 4],
];

function FlowDemo() {
  return (
    <div data-loop className="flex h-full flex-col">
      <p className="sr-only">
        Diagram: leads from web forms and email flow into an AI step that classifies them, then sync
        to the CRM and trigger a WhatsApp follow-up automatically.
      </p>
      <div aria-hidden="true" className="relative mx-auto aspect-[340/220] w-full max-w-[360px]">
        <svg viewBox="0 0 340 220" className="absolute inset-0 size-full overflow-visible">
          {flowEdges.map(([a, b], i) => {
            const A = flowNodes[a]!;
            const B = flowNodes[b]!;
            const mx = (A.x + B.x) / 2;
            const d = `M${A.x} ${A.y} C${mx} ${A.y} ${mx} ${B.y} ${B.x} ${B.y}`;
            return (
              <g key={i}>
                <path d={d} stroke="#E8E1D8" strokeWidth="2" fill="none" />
                <path
                  d={d}
                  stroke="#5DB7E8"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="4 8"
                  strokeLinecap="round"
                  className="animate-[dash-flow_0.9s_linear_infinite]"
                />
              </g>
            );
          })}
        </svg>
        {flowNodes.map(({ x, y, label, Icon, hub }) => (
          <div
            key={label}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1"
            style={{ left: `${(x / 340) * 100}%`, top: `${(y / 220) * 100}%` }}
          >
            <span
              className={
                hub
                  ? "relative grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-burgundy to-orange-ink text-white shadow-glow"
                  : "grid size-11 place-items-center rounded-xl border border-line bg-ivory text-burgundy shadow-soft"
              }
            >
              {hub && (
                <span className="absolute inset-0 animate-[node-pulse_2s_ease-out_infinite] rounded-2xl bg-orange/40" />
              )}
              <Icon className="relative size-5" />
            </span>
            <span className="text-[11px] font-semibold text-slate">{label}</span>
          </div>
        ))}
      </div>
      <dl aria-hidden="true" className="mt-6 grid grid-cols-3 gap-2 text-center">
        {[
          ["1,284", "leads routed"],
          ["0.8s", "avg. response"],
          ["0", "manual steps"],
        ].map(([v, l]) => (
          <div key={l} className="rounded-xl bg-milk p-2.5">
            <dt className="sr-only">{l}</dt>
            <dd className="font-display text-lg font-semibold text-ink">{v}</dd>
            <dd className="text-[11px] text-slate">{l}</dd>
          </div>
        ))}
      </dl>
      <p aria-hidden="true" className="mt-2 text-center text-[11px] text-slate">
        Illustrative demo data
      </p>
    </div>
  );
}

export function AIShowcase() {
  return (
    <section
      aria-labelledby="ai-title"
      className="relative overflow-hidden bg-gradient-to-b from-[#E9F4FB] via-[#F4F9FC] to-milk section-y"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 size-[700px] -translate-x-1/2 rounded-full bg-sky/20 blur-[120px]"
      />
      <div className="relative container-page">
        <SectionHeader
          id="ai-title"
          eyebrow="AI that actually works"
          title="Meet your new *24/7 team.*"
          lead="Chatbots that sell, voice agents that never miss a call, and automations that quietly remove hours of busywork every week."
          align="center"
          className="mx-auto"
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          <Panel
            label="AI Chatbot"
            title="Chatbots trained on your business"
            href="/services/ai-chatbot-development"
            icon={MessageCircle}
          >
            <ChatDemo />
          </Panel>
          <Panel
            label="Voice Agent"
            title="Voice agents in Hindi & English"
            href="/services/ai-voice-agents"
            icon={Mic}
            delay={120}
          >
            <VoiceDemo />
          </Panel>
          <Panel
            label="Automation"
            title="Workflows that run themselves"
            href="/services/ai-automation"
            icon={Workflow}
            delay={240}
          >
            <FlowDemo />
          </Panel>
        </div>
      </div>
    </section>
  );
}
