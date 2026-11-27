import { site, services } from "@/lib/site";
import { serviceDetails } from "@/lib/content/services";
import { caseStudies } from "@/lib/content/work";
import { getAllPosts } from "@/lib/blog";

export const dynamic = "force-static";

/** llms.txt (https://llmstxt.org): a concise, link-rich summary for AI assistants & answer engines. */
export async function GET() {
  const u = (p: string) => new URL(p, site.url).toString();
  const posts = await getAllPosts();
  const body = `# ${site.name}

> ${site.description} Based in India, serving clients worldwide. Senior team, fixed itemised quotes, full code & IP ownership for clients, DPDP-compliant builds.

Contact: ${site.email} · ${site.phone} · ${site.replyPromise.toLowerCase()}.

## Services
${services
  .map((s) => {
    const d = serviceDetails.find((x) => x.slug === s.slug);
    return `- [${s.title}](${u(`/services/${s.slug}`)}): ${s.tagline} ${d?.pricing.timeline ?? ""}.`;
  })
  .join("\n")}

## Key pages
- [Pricing & engagement models](${u("/pricing")}): Fixed Price, Dedicated Team, Time & Material.
- [Get a quote](${u("/get-a-quote")}): 5-step form, fixed quote in ~48 hours.
- [FAQ](${u("/faq")}): costs, timelines, tech choices, NDA & IP ownership, support.
- [Industries](${u("/industries")}): healthcare, fintech, edtech, e-commerce, real estate, logistics, hospitality, manufacturing.
- [About](${u("/about")})
- [Contact](${u("/contact")})

## Case studies
${caseStudies.map((c) => `- [${c.title}](${u(`/work/${c.slug}`)}): ${c.industry}. ${c.summary}`).join("\n")}

## Articles
${posts.map((p) => `- [${p.title}](${u(`/blog/${p.slug}`)}): ${p.excerpt}`).join("\n")}

## Policies
- [Privacy Policy](${u("/legal/privacy-policy")})
- [Terms & Conditions](${u("/legal/terms")})
- [Grievance Redressal & Data Rights](${u("/legal/grievance-redressal")})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
