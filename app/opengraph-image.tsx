import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Cognibrisk Technologies: software, apps & AI agents that grow your business";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "AI-first product engineering studio",
    title: "We build software, apps & AI agents that grow your business.",
  });
}
