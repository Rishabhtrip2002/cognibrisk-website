import type { Metadata } from "next";
import { alt } from "@/lib/seo";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { Link2, Mail } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { SplitText } from "@/components/animations/SplitText";
import { CtaBand } from "@/components/sections/CtaBand";
import { PostCard, fmtDate } from "@/components/blog/PostCard";
import { mdxComponents } from "@/components/blog/mdx";
import { LinkedInIcon, WhatsAppIcon, XIcon } from "@/components/brand/SocialIcons";
import { getAllPosts, getPost, slugify } from "@/lib/blog";
import { site } from "@/lib/site";

type Params = { slug: string };
export const dynamicParams = false;
export async function generateStaticParams(): Promise<Params[]> {
  return (await getAllPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  const { meta } = post;
  return {
    title: meta.title,
    description: meta.excerpt,
    alternates: alt(`/blog/${meta.slug}`),
    openGraph: {
      type: "article",
      title: meta.title,
      description: meta.excerpt,
      publishedTime: meta.date,
      authors: [meta.author],
    },
  };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const { meta } = post;

  const { content } = await compileMDX({
    source: post.content,
    components: mdxComponents,
    options: { mdxOptions: { remarkPlugins: [remarkGfm] } },
  });
  const toc = [...post.content.matchAll(/^##\s+(.+)$/gm)].map((m) => ({
    title: m[1]!.trim(),
    id: slugify(m[1]!.trim()),
  }));
  const url = new URL(`/blog/${slug}`, site.url).toString();
  const enc = encodeURIComponent;
  const related = (await getAllPosts()).filter((p) => p.slug !== slug).slice(0, 2);

  const share = [
    {
      label: "Share on LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`,
      Icon: LinkedInIcon,
    },
    {
      label: "Share on X",
      href: `https://x.com/intent/post?url=${enc(url)}&text=${enc(meta.title)}`,
      Icon: XIcon,
    },
    {
      label: "Share on WhatsApp",
      href: `https://wa.me/?text=${enc(`${meta.title} ${url}`)}`,
      Icon: WhatsAppIcon,
    },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: meta.title,
          description: meta.excerpt,
          datePublished: meta.date,
          dateModified: meta.date,
          author: { "@type": "Person", name: meta.author, jobTitle: meta.authorRole },
          publisher: {
            "@type": "Organization",
            name: site.name,
            logo: { "@type": "ImageObject", url: new URL("/logo.svg", site.url).toString() },
          },
          mainEntityOfPage: url,
          articleSection: meta.category,
          inLanguage: "en-IN",
        }}
      />
      <article>
        <header className="container-page max-w-4xl pt-[calc(var(--header-h)+var(--utility-h)+2rem)] pb-10">
          <Breadcrumbs
            items={[
              { name: "Blog", href: "/blog" },
              { name: meta.title, href: `/blog/${slug}` },
            ]}
            className="hero-fade"
          />
          <p className="hero-fade mt-10 text-sm font-semibold text-burgundy">
            {meta.category} · {meta.readingMinutes} min read
          </p>
          <SplitText as="h1" mode="hero" text={meta.title} className="mt-4 text-h1" />
          <p className="hero-fade mt-6 text-lead text-slate" style={{ ["--d" as string]: 400 }}>
            {meta.excerpt}
          </p>
          <div
            className="hero-fade mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-line py-5"
            style={{ ["--d" as string]: 500 }}
          >
            <div className="flex items-center gap-3">
              <span
                className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-burgundy to-orange-ink font-display font-semibold text-white"
                aria-hidden="true"
              >
                {meta.author.replace(/\[PLACEHOLDER: ?/, "").charAt(0)}
              </span>
              <span className="text-sm">
                <span className="block font-semibold">{meta.author}</span>
                <span className="text-slate">
                  {meta.authorRole} · <time dateTime={meta.date}>{fmtDate(meta.date)}</time>
                </span>
              </span>
            </div>
          </div>
        </header>

        <div className="container-page grid max-w-6xl gap-12 pb-20 lg:grid-cols-[1fr_220px]">
          <div className="max-w-3xl min-w-0">{content}</div>
          <aside className="order-first lg:order-none">
            <div className="lg:sticky lg:top-32">
              {toc.length > 0 && (
                <nav
                  aria-label="On this page"
                  className="rounded-[var(--radius-card)] border border-line bg-ivory p-5"
                >
                  <p className="text-xs font-semibold tracking-[0.12em] text-slate uppercase">
                    On this page
                  </p>
                  <ol className="mt-3 grid gap-2 text-sm">
                    {toc.map((t) => (
                      <li key={t.id}>
                        <a href={`#${t.id}`} className="text-ink/80 hover:text-burgundy">
                          {t.title}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
              <div className="mt-4 rounded-[var(--radius-card)] border border-line bg-ivory p-5">
                <p className="text-xs font-semibold tracking-[0.12em] text-slate uppercase">
                  Share
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {share.map(({ label, href, Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${label} (opens in a new tab)`}
                        className="grid size-11 place-items-center rounded-full border border-line transition-colors hover:border-burgundy hover:bg-burgundy hover:text-white"
                      >
                        <Icon className="size-4" />
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href={`mailto:?subject=${enc(meta.title)}&body=${enc(url)}`}
                      aria-label="Share by email"
                      className="grid size-11 place-items-center rounded-full border border-line transition-colors hover:border-burgundy hover:bg-burgundy hover:text-white"
                    >
                      <Mail className="size-4" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={url}
                      aria-label="Permanent link to this article"
                      className="grid size-11 place-items-center rounded-full border border-line transition-colors hover:border-burgundy hover:bg-burgundy hover:text-white"
                    >
                      <Link2 className="size-4" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="border-t border-line py-20">
          <div className="container-page">
            <h2 id="related-title" className="text-h3">
              Keep reading
            </h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-2">
              {related.map((p) => (
                <li key={p.slug}>
                  <PostCard p={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
