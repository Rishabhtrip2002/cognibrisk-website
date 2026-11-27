import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { getAllPosts, getPost } from "@/lib/blog";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Cognibrisk blog article";
export async function generateStaticParams() {
  return (await getAllPosts()).map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  return ogImage({
    eyebrow: `Blog · ${post?.meta.category ?? "Insights"}`,
    title: post?.meta.title ?? "Cognibrisk Blog",
  });
}
