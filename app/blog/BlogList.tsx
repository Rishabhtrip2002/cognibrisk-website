"use client";

import { useState } from "react";
import { PostCard } from "@/components/blog/PostCard";
import type { PostMeta } from "@/lib/blog";
import { cn } from "@/lib/utils";

export function BlogList({ posts }: { posts: PostMeta[] }) {
  const [cat, setCat] = useState("All");
  const cats = ["All", ...new Set(posts.map((p) => p.category))];
  const shown = cat === "All" ? posts : posts.filter((p) => p.category === cat);

  return (
    <>
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={cn(
              "min-h-11 rounded-full border px-4 text-sm font-medium transition-colors",
              cat === c
                ? "border-burgundy bg-burgundy text-white"
                : "border-line bg-ivory hover:border-burgundy/40",
            )}
          >
            {c}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {shown.length} articles
      </p>
      <ul className="mt-10 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <li key={p.slug}>
            <PostCard p={p} level="h2" />
          </li>
        ))}
      </ul>
    </>
  );
}
