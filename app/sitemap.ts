import type { MetadataRoute } from "next";
import { site, services } from "@/lib/site";
import { caseStudies } from "@/lib/content/work";
import { getAllPosts } from "@/lib/blog";
import { getAllLegal } from "@/lib/legal";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const u = (p: string) => new URL(p, site.url).toString();
  const now = new Date();
  const posts = await getAllPosts();
  const legal = await getAllLegal();

  const core: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["/", 1, "weekly"],
    ["/services", 0.9, "monthly"],
    ["/work", 0.8, "monthly"],
    ["/industries", 0.7, "monthly"],
    ["/about", 0.7, "monthly"],
    ["/pricing", 0.8, "monthly"],
    ["/get-a-quote", 0.8, "yearly"],
    ["/contact", 0.8, "yearly"],
    ["/blog", 0.7, "weekly"],
    ["/careers", 0.6, "weekly"],
    ["/faq", 0.6, "monthly"],
    ["/legal", 0.3, "yearly"],
  ];

  return [
    ...core.map(([p, priority, changeFrequency]) => ({
      url: u(p),
      lastModified: now,
      changeFrequency,
      priority,
    })),
    ...services.map((s) => ({
      url: u(`/services/${s.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...caseStudies.map((c) => ({
      url: u(`/work/${c.slug}`),
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...posts.map((p) => ({
      url: u(`/blog/${p.slug}`),
      lastModified: new Date(p.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...legal.map((l) => ({
      url: u(`/legal/${l.slug}`),
      lastModified: new Date(l.updated),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
