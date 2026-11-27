import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Lightbulb } from "lucide-react";
import { slugify } from "@/lib/blog";

const text = (n: ReactNode): string =>
  typeof n === "string" || typeof n === "number"
    ? String(n)
    : Array.isArray(n)
      ? n.map(text).join("")
      : n && typeof n === "object" && "props" in n
        ? text((n as { props: { children?: ReactNode } }).props.children)
        : "";

function Callout({ children }: { children: ReactNode }) {
  return (
    <aside className="my-8 flex gap-4 rounded-[var(--radius-card)] border border-orange/30 bg-[#FFF4EE] p-5 [&_p]:m-0">
      <Lightbulb className="mt-0.5 size-5 shrink-0 text-orange-ink" aria-hidden="true" />
      <div className="text-ink">{children}</div>
    </aside>
  );
}

/** Typography for MDX content, brand-styled without a typography plugin. */
export const mdxComponents = {
  h2: ({ children }: ComponentProps<"h2">) => (
    <h2 id={slugify(text(children))} className="mt-14 mb-4 scroll-mt-28 text-h3">
      {children}
    </h2>
  ),
  h3: ({ children }: ComponentProps<"h3">) => <h3 className="mt-10 mb-3 text-xl">{children}</h3>,
  p: (p: ComponentProps<"p">) => (
    <p className="my-5 text-[1.075rem] leading-[1.8] text-ink/85" {...p} />
  ),
  ul: (p: ComponentProps<"ul">) => (
    <ul
      className="my-5 grid list-disc gap-2 pl-6 text-[1.075rem] leading-[1.7] text-ink/85 marker:text-burgundy"
      {...p}
    />
  ),
  ol: (p: ComponentProps<"ol">) => (
    <ol
      className="my-5 grid list-decimal gap-2 pl-6 text-[1.075rem] leading-[1.7] text-ink/85 marker:font-semibold marker:text-burgundy"
      {...p}
    />
  ),
  strong: (p: ComponentProps<"strong">) => <strong className="font-semibold text-ink" {...p} />,
  a: ({ href = "", ...p }: ComponentProps<"a">) =>
    href.startsWith("/") ? (
      <Link
        href={href}
        className="font-medium text-sky-ink underline decoration-sky/50 underline-offset-4 hover:decoration-sky-ink"
        {...p}
      />
    ) : (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-sky-ink underline underline-offset-4"
        {...p}
      />
    ),
  blockquote: (p: ComponentProps<"blockquote">) => (
    <blockquote
      className="my-8 border-l-4 border-orange pl-6 font-display text-xl text-ink"
      {...p}
    />
  ),
  table: (p: ComponentProps<"table">) => (
    <div
      role="region"
      aria-label="Table, scroll horizontally to see more"
      tabIndex={0}
      className="my-8 overflow-x-auto rounded-[var(--radius-card)] border border-line bg-ivory"
    >
      <table className="w-full min-w-[520px] text-left text-[0.95rem]" {...p} />
    </div>
  ),
  th: (p: ComponentProps<"th">) => (
    <th className="bg-sand px-4 py-3 font-display font-semibold" {...p} />
  ),
  td: (p: ComponentProps<"td">) => (
    <td className="border-t border-line px-4 py-3 text-ink/85" {...p} />
  ),
  code: (p: ComponentProps<"code">) => (
    <code className="rounded bg-sand px-1.5 py-0.5 font-mono text-[0.9em]" {...p} />
  ),
  hr: () => <hr className="my-12 border-line" />,
  Callout,
};
