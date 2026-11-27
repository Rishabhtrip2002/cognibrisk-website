import { createElement, Fragment, type JSX } from "react";
import { cn } from "@/lib/utils";

type Props = {
  /** Wrap words in *asterisks* to give them the animated brand gradient. */
  text: string;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  /** "scroll" reveals when in view; "hero" plays on first paint. */
  mode?: "scroll" | "hero";
  /** extra delay in ms */
  delay?: number;
  id?: string;
};

/**
 * Server-rendered word-stagger heading. Real text nodes, so it's crawlable, selectable and read
 * normally by screen readers. Animation is pure CSS (see globals.css).
 */
export function SplitText({ text, as = "h2", className, mode = "scroll", delay = 0, id }: Props) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  let i = 0;

  const children = parts.map((part, pi) => {
    const highlight = part.startsWith("*") && part.endsWith("*");
    const words = (highlight ? part.slice(1, -1) : part).split(/(\s+)/);
    return (
      <Fragment key={pi}>
        {words.map((w, wi) => {
          if (!w) return null;
          if (/^\s+$/.test(w)) return " ";
          const idx = i++;
          return (
            <span key={wi} className="split-word" style={{ ["--i" as string]: idx }}>
              <span className={highlight ? "animate-gradient text-gradient" : undefined}>{w}</span>
            </span>
          );
        })}
      </Fragment>
    );
  });

  return createElement(
    as,
    {
      id,
      className: cn(mode === "hero" && "hero-split", className),
      ...(mode === "scroll" ? { "data-split": "" } : {}),
      style: delay ? { ["--d" as string]: delay } : undefined,
    },
    children,
  );
}
