import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoMarkProps = {
  className?: string;
  /** "light" renders for dark backgrounds (footer, CTA band) */
  tone?: "default" | "light";
  /** Adds pathLength=1 so the preloader can animate stroke-dashoffset */
  drawable?: boolean;
};

/** The stylized golden "C" of Cognibrisk with Didone curvature */
export function LogoMark({ className, tone = "default", drawable = false }: LogoMarkProps) {
  const isLight = tone === "light";
  const stroke = "#FFBD59";
  const pl = drawable ? { pathLength: 1 } : {};

  return (
    <svg viewBox="0 0 44 48" fill="none" aria-hidden="true" className={cn("shrink-0", className)}>
      {/* Top arc of C */}
      <path
        data-draw
        {...pl}
        d="M 36 9 C 26 3 14 5 9 14 C 7 18 7 21 7 21"
        stroke={stroke}
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      {/* Bottom arc of C */}
      <path
        data-draw
        {...pl}
        d="M 7 27 C 7 27 7 30 9 34 C 14 43 26 45 36 39"
        stroke={stroke}
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      {/* Mid horizontal center accent line */}
      <line
        x1="2"
        y1="24"
        x2="42"
        y2="24"
        stroke={isLight ? "#FFFFFF" : "#471A29"}
        strokeWidth="1.2"
        strokeDasharray="2 3"
        opacity="0.45"
      />
    </svg>
  );
}

type LogoProps = {
  className?: string;
  tone?: "default" | "light";
  withTagline?: boolean;
};

export function Logo({ className, tone = "default", withTagline = false }: LogoProps) {
  const isLight = tone === "light";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image
        src={isLight ? "/brand/cognibrisk-logo-light.png" : "/brand/cognibrisk-logo-clean.png"}
        alt="Cognibrisk Technologies"
        width={166}
        height={108}
        priority
        className="h-11 w-auto object-contain sm:h-12"
      />
      {withTagline && (
        <span
          className={cn(
            "hidden border-l pl-2 text-[0.625rem] font-semibold tracking-[0.22em] uppercase sm:inline-block",
            isLight ? "border-white/20 text-mauve" : "border-ink/15 text-slate",
          )}
        >
          Technologies
        </span>
      )}
    </span>
  );
}
