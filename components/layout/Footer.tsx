import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { InstagramIcon, LinkedInIcon, XIcon, YouTubeIcon } from "@/components/brand/SocialIcons";
import { CookieSettingsLink } from "@/components/layout/CookieSettingsLink";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { footerNav, services, site } from "@/lib/site";

const socials = [
  { label: "LinkedIn", href: site.social.linkedin, Icon: LinkedInIcon },
  { label: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
  { label: "X (Twitter)", href: site.social.x, Icon: XIcon },
  { label: "YouTube", href: site.social.youtube, Icon: YouTubeIcon },
];

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="font-display text-sm font-semibold tracking-[0.14em] text-white uppercase">
        {title}
      </h2>
      <ul className="mt-5 grid gap-1">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="inline-flex min-h-9 items-center link-underline text-[0.95rem] text-mauve transition-colors hover:text-white"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark relative overflow-hidden bg-burgundy-deep text-mauve">
      {/* ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/4 size-[520px] rounded-full bg-burgundy blur-[120px]" />
        <div className="absolute -right-32 bottom-0 size-[380px] rounded-full bg-orange/15 blur-[110px]" />
      </div>

      <div className="relative container-page pt-20 pb-10">
        {/* top: brand + newsletter */}
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Link href="/" className="inline-block rounded-lg">
              <Logo tone="light" withTagline />
              <span className="sr-only"> home</span>
            </Link>
            <p className="mt-6 max-w-md font-display text-2xl leading-snug font-medium text-white">
              We build software, apps &amp; AI agents that move your business forward.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                  className="grid size-11 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-orange hover:bg-orange hover:text-ink"
                >
                  <Icon className="size-[18px]" />
                </a>
              ))}
              <a
                href={site.social.clutch}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-1.5 rounded-full border border-white/15 px-4 text-sm font-medium text-white transition-colors hover:border-white"
              >
                Clutch <ArrowUpRight className="size-3.5" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <a
                href={site.social.goodfirms}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-1.5 rounded-full border border-white/15 px-4 text-sm font-medium text-white transition-colors hover:border-white"
              >
                GoodFirms <ArrowUpRight className="size-3.5" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>

          <div className="lg:pl-10">
            <h2 className="font-display text-xl font-semibold text-white">
              Field notes on AI, product &amp; growth
            </h2>
            <p className="mt-2 mb-5 text-[0.95rem]">One practical email a month. No spam, ever.</p>
            <NewsletterForm />
          </div>
        </div>

        {/* link columns */}
        <div className="grid grid-cols-2 gap-10 py-14 md:grid-cols-4 lg:grid-cols-5">
          <Column
            title="Services"
            links={services.map((s) => ({ label: s.short, href: `/services/${s.slug}` }))}
          />
          <Column title="Company" links={footerNav.company} />
          <Column title="Resources" links={footerNav.resources} />
          <Column title="Legal" links={footerNav.legal} />

          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <h2 className="font-display text-sm font-semibold tracking-[0.14em] text-white uppercase">
              Get in touch
            </h2>
            <ul className="mt-5 grid gap-3 text-[0.95rem]">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex min-h-9 items-center gap-2 hover:text-white"
                >
                  <Mail className="size-4 text-orange" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li>
                <div className="flex flex-col gap-2">
                  {site.phones.map((p) => (
                    <a
                      key={p.href}
                      href={p.href}
                      className="flex min-h-7 items-center gap-2 hover:text-white"
                    >
                      <Phone className="size-4 shrink-0 text-orange" aria-hidden="true" />
                      {p.label}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex gap-2">
                <MapPin className="mt-1 size-4 shrink-0 text-orange" aria-hidden="true" />
                <span>{site.legal.registeredOffice}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* registered company details */}
        <div className="rounded-[var(--radius-card)] border border-white/10 bg-white/[0.03] p-6 text-[0.8125rem] leading-relaxed">
          <h2 className="sr-only">Registered company details</h2>
          <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-white/60">Legal name</dt>
              <dd className="text-white">{site.legal.legalName}</dd>
            </div>
            <div>
              <dt className="text-white/60">CIN</dt>
              <dd className="text-white">{site.legal.cin}</dd>
            </div>
            <div>
              <dt className="text-white/60">GSTIN</dt>
              <dd className="text-white">{site.legal.gstin}</dd>
            </div>
            <div>
              <dt className="text-white/60">Grievance Officer</dt>
              <dd className="text-white">
                {site.legal.grievanceOfficer.name} ·{" "}
                <a
                  href={`mailto:${site.legal.grievanceOfficer.email}`}
                  className="underline underline-offset-2"
                >
                  {site.legal.grievanceOfficer.email}
                </a>
              </dd>
            </div>
            <div className="sm:col-span-2 lg:col-span-4">
              <dt className="text-white/60">Registered office</dt>
              <dd className="text-white">{site.legal.registeredOffice}</dd>
            </div>
          </dl>
        </div>

        {/* bottom bar */}
        <div className="mt-10 flex flex-col gap-4 text-[0.8125rem] md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/legal/privacy-policy" className="link-underline hover:text-white">
              Privacy
            </Link>
            <Link href="/legal/terms" className="link-underline hover:text-white">
              Terms
            </Link>
            <CookieSettingsLink className="hover:text-white" />
            <Link href="/sitemap.xml" className="link-underline hover:text-white">
              Sitemap
            </Link>
          </div>
        </div>
      </div>

      {/* oversized wordmark */}
      <div
        aria-hidden="true"
        data-text="Cognibrisk"
        className="pointer-events-none relative -mb-[0.22em] text-center font-display text-[22vw] leading-none font-semibold tracking-[-0.06em] text-white/[0.04] select-none before:content-[attr(data-text)]"
      />
    </footer>
  );
}
