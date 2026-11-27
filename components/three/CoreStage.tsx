"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { coreState, SHAPES, type ShapeId } from "@/lib/three-store";
import { CorePoster } from "./CorePoster";

const NeuralCanvas = dynamic(() => import("./NeuralCanvas"), { ssr: false });

type Mode = "pending" | "3d" | "static";
type Nav = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Sticky full-viewport layer that hosts the Neural Core behind the hero + services sections.
 * Decorative only (aria-hidden). Decides between WebGL and a static poster, lazy-loads the
 * canvas after the main thread is idle, and pauses rendering when off-screen or tab hidden.
 */
export function CoreStage({ shape = SHAPES.sphere }: { shape?: ShapeId } = {}) {
  const wrap = useRef<HTMLDivElement>(null);

  // Page-specific resting shape (service pages morph the core into their own form)
  useEffect(() => {
    coreState.stage = "hero";
    coreState.target = shape;
    return () => {
      coreState.target = SHAPES.sphere;
    };
  }, [shape]);
  const [mode, setMode] = useState<Mode>("pending");
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [cfg, setCfg] = useState({ count: 9000, compact: false });

  // Capability check + idle-time loading
  useEffect(() => {
    const nav = navigator as Nav;
    const decide = () => {
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const lowMem = (nav.deviceMemory ?? 8) < 4;
      const lowCpu = (nav.hardwareConcurrency ?? 8) < 4;
      const saveData = !!nav.connection?.saveData;
      if (reduced || lowMem || lowCpu || saveData || !hasWebGL()) {
        setMode("static");
        return;
      }
      const compact = window.innerWidth < 1024 || matchMedia("(pointer: coarse)").matches;
      setCfg({ count: compact ? 3800 : 9000, compact });
      setMode("3d");
    };
    // Defer WebGL until the visitor engages (pointer / scroll / touch / key). The identical static
    // poster is shown meanwhile, so load, hydration and LCP never compete with three.js. Loading
    // runs in an idle callback, outside the triggering event, so it does not affect INP.
    let fired = false;
    const events = [
      "pointermove",
      "pointerdown",
      "wheel",
      "scroll",
      "touchstart",
      "keydown",
    ] as const;
    const go = () => {
      if (fired) return;
      fired = true;
      cleanup();
      const w = window as Window & {
        requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      };
      if (w.requestIdleCallback) w.requestIdleCallback(decide, { timeout: 800 });
      else setTimeout(decide, 50);
    };
    const cleanup = () => {
      events.forEach((e) => window.removeEventListener(e, go));
    };
    events.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));
    return cleanup;
  }, []);

  // Pause when off-screen / tab hidden
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(!!e?.isIntersecting), {
      rootMargin: "100px",
    });
    io.observe(el);
    const vis = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", vis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);

  // Pointer tracking for the shader (window-level, so content above the canvas still works)
  useEffect(() => {
    if (mode !== "3d") return;
    const move = (e: PointerEvent) => {
      coreState.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      coreState.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mode]);

  return (
    <div ref={wrap} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* soft brand halo behind the core */}
        <div className="absolute top-[12%] left-1/2 size-[min(90vw,560px)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(93_183_232/0.28),rgb(242_107_58/0.1)_45%,transparent_70%)] blur-2xl lg:top-1/2 lg:left-[74%] lg:size-[680px] lg:-translate-y-1/2" />

        {/* static poster: shown until WebGL is ready, or permanently as fallback */}
        <div
          className={`absolute top-[9%] left-1/2 w-[min(78vw,360px)] -translate-x-1/2 transition-opacity duration-1000 lg:top-1/2 lg:left-[74%] lg:w-[440px] lg:-translate-y-1/2 ${
            mode === "3d" && ready ? "opacity-0" : "opacity-100"
          } ${mode === "static" ? "motion-safe:animate-[float-y_7s_ease-in-out_infinite]" : ""}`}
        >
          <CorePoster />
        </div>

        {mode === "3d" && (
          <div
            className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
          >
            <NeuralCanvas
              count={cfg.count}
              compact={cfg.compact}
              active={inView && tabVisible}
              onReady={() => setReady(true)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
