import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { caseStudies, getCaseStudy } from "@/lib/content/work";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Cognibrisk case study";
export const generateStaticParams = () => caseStudies.map((c) => ({ slug: c.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCaseStudy((await params).slug);
  return ogImage({
    eyebrow: `Case study · ${c?.industry ?? "Work"}`,
    title: c?.title ?? "Our work",
  });
}
