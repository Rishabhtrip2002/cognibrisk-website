import type { Metadata } from "next";
import { alt } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { FileText, Printer } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { mdxComponents } from "@/components/blog/mdx";
import {
  CompanyDetails,
  CookieSettingsButton,
  CookieTable,
  GrievanceOfficer,
} from "@/components/legal/LegalBlocks";
import { DataRightsForm } from "@/components/forms/DataRightsForm";
import { getAllLegal, getLegalDoc } from "@/lib/legal";
import { slugify } from "@/lib/blog";

type Params = { slug: string };
export const dynamicParams = false;
export async function generateStaticParams(): Promise<Params[]> {
  return (await getAllLegal()).map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const doc = await getLegalDoc((await params).slug);
  if (!doc) return {};
  return {
    title: doc.meta.title,
    description: doc.meta.description,
    alternates: alt(`/legal/${doc.meta.slug}`),
  };
}

const fmt = (d: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(d),
  );

export default async function LegalPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const doc = await getLegalDoc(slug);
  if (!doc) notFound();
  const { meta } = doc;
  const all = await getAllLegal();

  const { content } = await compileMDX({
    source: doc.content,
    components: {
      ...mdxComponents,
      CookieTable,
      CompanyDetails,
      GrievanceOfficer,
      CookieSettingsButton,
      DataRightsForm,
    },
    options: { mdxOptions: { remarkPlugins: [remarkGfm] } },
  });
  const toc = [...doc.content.matchAll(/^##\s+(.+)$/gm)].map((m) => ({
    title: m[1]!.trim(),
    id: slugify(m[1]!.trim()),
  }));

  return (
    <article>
      <header className="container-page pt-[calc(var(--header-h)+var(--utility-h)+2rem)] pb-10">
        <Breadcrumbs
          items={[
            { name: "Legal", href: "/legal" },
            { name: meta.title, href: `/legal/${slug}` },
          ]}
        />
        <h1 className="mt-10 max-w-4xl text-h1">{meta.title}</h1>
        <p className="mt-4 max-w-2xl text-lead text-slate">{meta.description}</p>
        <dl className="mt-8 flex flex-wrap gap-2 text-sm">
          <div className="flex gap-1.5 rounded-full border border-line bg-ivory px-4 py-2">
            <dt className="text-slate">Version</dt>
            <dd className="font-semibold">{meta.version}</dd>
          </div>
          <div className="flex gap-1.5 rounded-full border border-line bg-ivory px-4 py-2">
            <dt className="text-slate">Last updated</dt>
            <dd className="font-semibold">
              <time dateTime={meta.updated}>{fmt(meta.updated)}</time>
            </dd>
          </div>
          <div className="flex gap-1.5 rounded-full border border-line bg-ivory px-4 py-2">
            <dt className="text-slate">Effective</dt>
            <dd className="font-semibold">
              <time dateTime={meta.effective}>{fmt(meta.effective)}</time>
            </dd>
          </div>
        </dl>
      </header>

      <div className="container-page grid gap-12 pb-24 lg:grid-cols-[260px_1fr]">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <nav
            aria-label="Table of contents"
            className="rounded-[var(--radius-card)] border border-line bg-ivory p-5"
          >
            <p className="text-xs font-semibold tracking-[0.12em] text-slate uppercase">Contents</p>
            <ol className="mt-3 grid list-decimal gap-2 pl-5 text-sm marker:text-slate">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="text-ink/80 hover:text-burgundy">
                    {t.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <nav
            aria-label="Other legal documents"
            className="mt-4 hidden rounded-[var(--radius-card)] border border-line bg-ivory p-5 lg:block"
          >
            <p className="text-xs font-semibold tracking-[0.12em] text-slate uppercase">Legal</p>
            <ul className="mt-3 grid gap-1 text-sm">
              {all.map((d) => (
                <li key={d.slug}>
                  <Link
                    href={`/legal/${d.slug}`}
                    aria-current={d.slug === slug ? "page" : undefined}
                    className="flex min-h-9 items-center gap-2 rounded-lg px-2 text-ink/80 hover:bg-sand aria-[current=page]:bg-sand aria-[current=page]:font-semibold aria-[current=page]:text-burgundy"
                  >
                    <FileText className="size-3.5 shrink-0" aria-hidden="true" />
                    {d.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <div className="max-w-3xl min-w-0">
          {content}
          <p className="mt-16 flex items-center gap-2 border-t border-line pt-6 text-sm text-slate">
            <Printer className="size-4" aria-hidden="true" /> Use your browser&apos;s print function
            to save a copy of this document.
          </p>
        </div>
      </div>
    </article>
  );
}
