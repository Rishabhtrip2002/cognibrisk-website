import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { getServiceDetail, serviceDetails } from "@/lib/content/services";
import { services } from "@/lib/site";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Cognibrisk service";
export const generateStaticParams = () => serviceDetails.map((s) => ({ slug: s.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getServiceDetail(slug);
  const base = services.find((x) => x.slug === slug);
  return ogImage({
    eyebrow: base?.title ?? "Services",
    title: (s?.hero.title ?? "Cognibrisk").replace(/\*/g, ""),
  });
}
