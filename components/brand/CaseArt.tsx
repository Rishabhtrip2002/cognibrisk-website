import type { CaseStudy } from "@/lib/content/work";
import { cn } from "@/lib/utils";

const palettes: Record<CaseStudy["art"], { bg: [string, string]; a: string; b: string }> = {
  health: { bg: ["#E6F3FB", "#CFE7F6"], a: "#1F6E99", b: "#F26B3A" },
  fintech: { bg: ["#4E1027", "#7A1F3D"], a: "#F26B3A", b: "#5DB7E8" },
  realestate: { bg: ["#F1EBE3", "#E7DDD0"], a: "#7A1F3D", b: "#5DB7E8" },
  commerce: { bg: ["#FDE7DC", "#F9CDB8"], a: "#7A1F3D", b: "#1F6E99" },
};

/** Generated, on-brand case-study illustration (no stock photography). Decorative. */
export function CaseArt({ art, className }: { art: CaseStudy["art"]; className?: string }) {
  const p = palettes[art];
  const dark = art === "fintech";
  const card = dark ? "rgba(255,255,255,0.08)" : "#FFFFFF";
  const line = dark ? "rgba(255,255,255,0.18)" : "#E8E1D8";
  const id = `ca-${art}`;

  return (
    <svg
      viewBox="0 0 640 440"
      aria-hidden="true"
      className={cn("size-full", className)}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={p.bg[0]} />
          <stop offset="1" stopColor={p.bg[1]} />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.75" cy="0.2" r="0.6">
          <stop stopColor={p.b} stopOpacity="0.45" />
          <stop offset="1" stopColor={p.b} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="440" fill={`url(#${id}-bg)`} />
      <rect width="640" height="440" fill={`url(#${id}-glow)`} />
      {/* grid */}
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={i * 80} y1="0" x2={i * 80} y2="440" stroke={line} strokeOpacity="0.5" />
      ))}

      {art === "health" || art === "realestate" ? (
        <>
          {/* phone */}
          <rect
            x="380"
            y="60"
            width="170"
            height="340"
            rx="30"
            fill={card}
            stroke={line}
            strokeWidth="2"
          />
          <rect x="440" y="76" width="50" height="10" rx="5" fill={line} />
          <circle cx="465" cy="160" r="38" fill={p.a} opacity="0.15" />
          <circle cx="465" cy="160" r="22" fill={p.a} />
          <rect x="405" y="220" width="120" height="12" rx="6" fill={p.a} opacity="0.8" />
          <rect x="405" y="244" width="90" height="10" rx="5" fill={line} />
          <rect x="405" y="290" width="120" height="44" rx="14" fill={p.b} />
          {/* dashboard */}
          <rect
            x="70"
            y="110"
            width="270"
            height="220"
            rx="22"
            fill={card}
            stroke={line}
            strokeWidth="2"
          />
          <rect x="94" y="134" width="110" height="12" rx="6" fill={p.a} opacity="0.85" />
          <path
            d="M94 290 C140 250 170 270 210 230 S280 200 316 170"
            stroke={p.b}
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M94 300 C150 290 190 296 230 270 S290 250 316 236"
            stroke={p.a}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            opacity="0.4"
          />
        </>
      ) : (
        <>
          {/* browser */}
          <rect
            x="70"
            y="70"
            width="420"
            height="300"
            rx="22"
            fill={card}
            stroke={line}
            strokeWidth="2"
          />
          <circle cx="98" cy="98" r="6" fill={p.b} />
          <circle cx="118" cy="98" r="6" fill={line} />
          <circle cx="138" cy="98" r="6" fill={line} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect
                x={98 + i * 128}
                y="140"
                width="108"
                height="120"
                rx="14"
                fill={i === 1 ? p.a : line}
                opacity={i === 1 ? 0.9 : 0.6}
              />
              <rect x={98 + i * 128} y="274" width="80" height="10" rx="5" fill={line} />
            </g>
          ))}
          <rect x="98" y="310" width="140" height="34" rx="17" fill={p.b} />
          {/* floating chart card */}
          <rect
            x="420"
            y="220"
            width="170"
            height="150"
            rx="20"
            fill={dark ? "#ffffff" : "#1C1A1F"}
          />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={442 + i * 26}
              y={340 - (i + 1) * 18}
              width="16"
              height={(i + 1) * 18}
              rx="5"
              fill={i === 4 ? p.b : p.a}
              opacity={i === 4 ? 1 : 0.55}
            />
          ))}
        </>
      )}
    </svg>
  );
}
