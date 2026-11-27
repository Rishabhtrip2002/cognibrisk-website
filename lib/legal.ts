import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { cache } from "react";
import { parseFrontmatter } from "@/lib/blog";

const DIR = join(process.cwd(), "content", "legal");

export type LegalMeta = {
  slug: string;
  title: string;
  description: string;
  version: string;
  updated: string;
  effective: string;
  order: number;
};

export const getLegalDoc = cache(async (slug: string) => {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  try {
    const raw = await readFile(join(DIR, `${slug}.mdx`), "utf8");
    const { data, content } = parseFrontmatter(raw);
    const meta: LegalMeta = {
      slug,
      title: data.title ?? slug,
      description: data.description ?? "",
      version: data.version ?? "1.0",
      updated: data.updated ?? "2026-11-01",
      effective: data.effective ?? data.updated ?? "2026-11-01",
      order: Number(data.order ?? 99),
    };
    return { meta, content };
  } catch {
    return null;
  }
});

export const getAllLegal = cache(async () => {
  const files = (await readdir(DIR)).filter((f) => f.endsWith(".mdx"));
  const docs = await Promise.all(files.map((f) => getLegalDoc(f.replace(/\.mdx$/, ""))));
  return docs
    .filter((d): d is NonNullable<typeof d> => !!d)
    .map((d) => d.meta)
    .sort((a, b) => a.order - b.order);
});
