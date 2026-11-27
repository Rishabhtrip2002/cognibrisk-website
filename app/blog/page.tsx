import type { Metadata } from "next";
import { alt } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { BlogList } from "./BlogList";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog: Insights on AI, Product & Compliance",
  description:
    "Practical guides on AI voice agents, chatbots, app & SaaS costs, DPDP compliance and building digital products in India.",
  alternates: alt("/blog"),
};

export default async function BlogPage() {
  const posts = await getAllPosts();
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Field notes on *AI, product & growth.*"
        lead="Practical, no-fluff guides from the team building software, apps and AI agents every day."
        crumbs={[{ name: "Blog", href: "/blog" }]}
      />
      <section aria-label="Articles" className="container-page pb-24">
        <BlogList posts={posts} />
      </section>
      <CtaBand />
    </>
  );
}
