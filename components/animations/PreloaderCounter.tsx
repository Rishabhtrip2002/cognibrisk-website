"use client";

import { useEffect, useRef } from "react";

/** Counts 0 → 100 over ~1s while the preloader is visible. Writes to the DOM directly (no re-renders). */
export function PreloaderCounter() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!document.documentElement.classList.contains("pl-active")) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 950);
      const eased = 1 - Math.pow(1 - t, 3);
      if (ref.current) ref.current.textContent = String(Math.round(eased * 100)).padStart(3, "0");
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <p className="font-display text-5xl font-semibold tabular-nums">
      <span ref={ref}>000</span>
      <span className="text-orange">%</span>
    </p>
  );
}
