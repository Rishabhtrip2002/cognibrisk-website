import { useId } from "react";
import { cn } from "@/lib/utils";

type LogoMarkProps = {
  className?: string;
  /** "light" renders for dark backgrounds (footer, CTA band) */
  tone?: "default" | "light";
  /** Adds pathLength=1 so the preloader can animate stroke-dashoffset */
  drawable?: boolean;
};

/** The "C" of Cognibrisk drawn as a neural arc with a small node network inside. */
export function LogoMark({ className, tone = "default", drawable = false }: LogoMarkProps) {
  const id = useId().replace(/:/g, "");
  const stroke = tone === "light" ? "#FFFFFF" : `url(#cg-${id})`;
  const node = tone === "light" ? "#FFFFFF" : "#7A1F3D";
  const pl = drawable ? { pathLength: 1 } : {};

  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={cn("shrink-0", className)}>
      <defs>
        <linearGradient
          id={`cg-${id}`}
          x1="4"
          y1="4"
          x2="36"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#7A1F3D" />
          <stop offset="0.65" stopColor="#B8441A" />
          <stop offset="1" stopColor="#F26B3A" />
        </linearGradient>
      </defs>
      {/* outer arc — the "C" */}
      <path
        data-draw
        {...pl}
        d="M29.64 8.51 A15 15 0 1 0 29.64 31.49"
        stroke={stroke}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* synapses */}
      <path
        data-draw
        {...pl}
        d="M13.5 20 L20.5 13.5 L27 20 L20.5 26.5 Z M20.5 13.5 V26.5"
        stroke={node}
        strokeOpacity={tone === "light" ? 0.7 : 0.55}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* neurons */}
      <circle cx="13.5" cy="20" r="2.4" fill={node} />
      <circle cx="20.5" cy="13.5" r="2" fill={node} />
      <circle cx="20.5" cy="26.5" r="2" fill={node} />
      <circle cx="27" cy="20" r="2.6" fill="#F26B3A" />
      <circle cx="29.64" cy="8.51" r="1.9" fill={tone === "light" ? "#FFFFFF" : "#7A1F3D"} />
      <circle cx="29.64" cy="31.49" r="1.9" fill="#F26B3A" />
    </svg>
  );
}

type LogoProps = {
  className?: string;
  tone?: "default" | "light";
  withTagline?: boolean;
};

export function Logo({ className, tone = "default", withTagline = false }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark tone={tone} className="size-9" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.35rem] font-semibold tracking-[-0.02em]",
            tone === "light" ? "text-white" : "text-ink",
          )}
        >
          Cogni<span className={tone === "light" ? "text-[#FFB08A]" : "text-burgundy"}>brisk</span>
        </span>
        {withTagline && " "}
        {withTagline && (
          <span
            className={cn(
              "mt-1 text-[0.625rem] font-medium tracking-[0.22em] uppercase",
              tone === "light" ? "text-mauve" : "text-slate",
            )}
          >
            Technologies
          </span>
        )}
      </span>
    </span>
  );
}
