import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { PostCard } from "@/components/blog/PostCard";
import { getAllPosts } from "@/lib/blog";

export async function BlogPreview() {
  const posts = (await getAllPosts()).slice(0, 3);
  return (
    <section aria-labelledby="blog-title" className="border-t border-line section-y">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader id="blog-title" eyebrow="Insights" title="Ideas worth *stealing.*" />
          <Link
            data-reveal
            href="/blog"
            className="inline-flex min-h-11 items-center gap-1.5 link-underline font-display font-semibold text-burgundy"
          >
            Read the blog <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {posts.map((p, i) => (
            <li key={p.slug} data-reveal style={{ ["--d" as string]: i * 100 }}>
              <PostCard p={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
