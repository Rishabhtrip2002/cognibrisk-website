import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** AI/answer-engine crawlers are allowed on purpose (AEO). Private/utility routes are excluded. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/thank-you", "/design-system", "/search"],
      },
    ],
    sitemap: new URL("/sitemap.xml", site.url).toString(),
    host: site.url,
  };
}
