import { cn } from "@/lib/utils";

/**
 * Static "Neural Core" illustration: zero-JS, zero-WebGL. Used for reduced motion, low-end devices,
 * no-WebGL browsers, and as the placeholder while the 3D scene loads.
 */
export function CorePoster({ className }: { className?: string }) {
  const dots = Array.from({ length: 90 }, (_, i) => {
    const golden = Math.PI * (3 - Math.sqrt(5));
    const y = 1 - (i / 89) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    const z = Math.sin(th) * r;
    return {
      cx: 200 + Math.cos(th) * r * 150,
      cy: 200 + y * 150,
      r: 1.6 + (z + 1) * 1.4,
      o: 0.25 + (z + 1) * 0.35,
      fill: i % 9 === 0 ? "#F26B3A" : i % 4 === 0 ? "#A8325C" : "#5DB7E8",
    };
  });

  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className={cn("h-auto w-full", className)}>
      <defs>
        <radialGradient id="cp-core" cx="42%" cy="38%" r="60%">
          <stop offset="0" stopColor="#B8446A" />
          <stop offset="0.55" stopColor="#7A1F3D" />
          <stop offset="1" stopColor="#4E1027" />
        </radialGradient>
      </defs>
      {dots.map((d, i) => (
        <circle
          key={i}
          cx={d.cx.toFixed(1)}
          cy={d.cy.toFixed(1)}
          r={d.r.toFixed(2)}
          fill={d.fill}
          opacity={d.o.toFixed(2)}
        />
      ))}
      <circle cx="200" cy="200" r="78" fill="url(#cp-core)" />
      <circle cx="176" cy="176" r="22" fill="#fff" opacity="0.12" />
    </svg>
  );
}
