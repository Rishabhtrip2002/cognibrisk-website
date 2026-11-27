import Link from "next/link";
import type { PostMeta } from "@/lib/blog";

const arts: Record<string, string> = {
  "AI & Automation": "from-burgundy via-burgundy-deep to-[#2a0915]",
  Product: "from-[#CFE7F6] via-[#E9F4FB] to-ivory",
  Compliance: "from-orange/80 via-[#F9CDB8] to-sand",
};

export const fmtDate = (d: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(
    new Date(d),
  );

/** Blog card with generated cover art (no stock imagery). The whole card is clickable via the title link. */
export function PostCard({ p, level: H = "h3" }: { p: PostMeta; level?: "h2" | "h3" }) {
  return (
    <article className="group relative h-full">
      <div
        className={`relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] bg-gradient-to-br ${arts[p.category] ?? arts.Product}`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 [background-image:radial-gradient(circle_at_1px_1px,rgb(255_255_255/0.5)_1px,transparent_0)] [background-size:22px_22px] opacity-60 transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-110"
        />
        <span className="absolute top-4 left-4 rounded-full bg-ivory/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur">
          {p.category}
        </span>
      </div>
      <p className="mt-5 text-sm text-slate">
        <time dateTime={p.date}>{fmtDate(p.date)}</time> · {p.readingMinutes} min read
      </p>
      <H className="mt-2 text-xl transition-colors group-hover:text-burgundy">
        <Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">
          {p.title}
        </Link>
      </H>
      <p className="mt-2 text-[0.95rem] text-slate">{p.excerpt}</p>
    </article>
  );
}
