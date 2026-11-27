import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { cache } from "react";

const DIR = join(process.cwd(), "content", "blog");

export type PostMeta = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  authorRole: string;
  readingMinutes: number;
};

/** Minimal frontmatter parser for flat `key: "value"` pairs (all our MDX uses). */
export function parseFrontmatter(raw: string) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  const data: Record<string, string> = {};
  if (m) {
    for (const line of m[1]!.split(/\r?\n/)) {
      const kv = line.match(/^(\w+):\s*(.*)$/);
      if (kv) data[kv[1]!] = kv[2]!.trim().replace(/^["']|["']$/g, "");
    }
  }
  return { data, content: m ? raw.slice(m[0].length) : raw };
}

const words = (s: string) =>
  s
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;

export const getPost = cache(async (slug: string) => {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  try {
    const raw = await readFile(join(DIR, `${slug}.mdx`), "utf8");
    const { data, content } = parseFrontmatter(raw);
    const meta: PostMeta = {
      slug,
      title: data.title ?? slug,
      excerpt: data.excerpt ?? "",
      category: data.category ?? "Insights",
      date: data.date ?? "1970-01-01",
      author: data.author ?? "Cognibrisk Team",
      authorRole: data.authorRole ?? "",
      readingMinutes: Math.max(1, Math.round(words(content) / 220)),
    };
    return { meta, content };
  } catch {
    return null;
  }
});

export const getAllPosts = cache(async (): Promise<PostMeta[]> => {
  const files = (await readdir(DIR)).filter((f) => f.endsWith(".mdx"));
  const posts = await Promise.all(files.map((f) => getPost(f.replace(/\.mdx$/, ""))));
  return posts
    .filter((p): p is NonNullable<typeof p> => !!p)
    .map((p) => p.meta)
    .sort((a, b) => b.date.localeCompare(a.date));
});

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
