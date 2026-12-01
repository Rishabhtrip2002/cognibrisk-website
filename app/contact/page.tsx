import type { Metadata } from "next";
import { alt } from "@/lib/seo";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { ConsentGate } from "@/components/consent/ConsentGate";
import { WhatsAppIcon } from "@/components/brand/SocialIcons";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us: Start a Conversation",
  description:
    "Talk to Cognibrisk Technologies about software, apps, SaaS or AI agents. We reply within 24 hours. Email, phone, WhatsApp or book a free 30-minute call.",
  alternates: alt("/contact"),
};

const calLink = process.env.NEXT_PUBLIC_CAL_LINK ?? "cognibrisk/30min";
const mapQuery = encodeURIComponent(site.legal.registeredOffice);
const waText = encodeURIComponent("Hi Cognibrisk! I'd like to discuss a project.");

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact Cognibrisk Technologies",
          url: new URL("/contact", site.url).toString(),
          mainEntity: {
            "@type": "Organization",
            name: site.name,
            email: site.email,
            telephone: site.phone,
            contactPoint: [
              {
                "@type": "ContactPoint",
                contactType: "sales",
                email: site.email,
                telephone: site.phone,
                areaServed: ["IN", "Worldwide"],
                availableLanguage: ["English", "Hindi"],
              },
            ],
          },
        }}
      />
      <PageHero
        eyebrow="Contact"
        title="Let's talk about *what you're building.*"
        lead="Tell us a little about your project. A senior team member (not a bot) replies within 24 hours with next steps."
        crumbs={[{ name: "Contact", href: "/contact" }]}
      />

      <section
        aria-label="Contact form and details"
        className="container-page grid gap-10 pb-20 lg:grid-cols-[1.3fr_0.7fr]"
      >
        <div className="rounded-[calc(var(--radius-card)+6px)] border border-line bg-ivory p-6 shadow-soft md:p-10">
          <h2 className="text-h3">Send us a message</h2>
          <p className="mt-2 mb-8 text-slate">Fields marked * are required.</p>
          <ContactForm />
        </div>

        <aside className="grid content-start gap-4">
          <a
            href={`https://wa.me/${site.whatsapp}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-[var(--radius-card)] bg-[#0B6E4F] p-6 text-white transition-transform duration-300 hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="size-9 shrink-0" />
            <span>
              <span className="block font-display text-lg font-semibold">Chat on WhatsApp</span>
              <span className="text-sm text-white/85">
                Fastest way to reach us · opens WhatsApp
              </span>
            </span>
          </a>
          <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line">
            <li className="flex gap-4 bg-ivory p-5">
              <span
                className="grid size-10 shrink-0 place-items-center rounded-xl bg-sand text-burgundy"
                aria-hidden="true"
              >
                <Mail className="size-[18px]" />
              </span>
              <span>
                <span className="block text-xs text-slate">Email</span>
                <a href={`mailto:${site.email}`} className="link-underline font-medium">
                  {site.email}
                </a>
              </span>
            </li>
            <li className="flex gap-4 bg-ivory p-5">
              <span
                className="grid size-10 shrink-0 place-items-center rounded-xl bg-sand text-burgundy"
                aria-hidden="true"
              >
                <Phone className="size-[18px]" />
              </span>
              <span>
                <span className="block text-xs text-slate">Phone Numbers</span>
                <span className="mt-0.5 flex flex-col gap-1">
                  {site.phones.map((p) => (
                    <a key={p.href} href={p.href} className="link-underline font-medium">
                      {p.label}
                    </a>
                  ))}
                </span>
              </span>
            </li>
            <li className="flex gap-4 bg-ivory p-5">
              <span
                className="grid size-10 shrink-0 place-items-center rounded-xl bg-sand text-burgundy"
                aria-hidden="true"
              >
                <Clock className="size-[18px]" />
              </span>
              <span>
                <span className="block text-xs text-slate">Hours</span>
                <span className="font-medium">Mon–Sat, 10:00–19:00 IST</span>
              </span>
            </li>
            <li className="flex gap-4 bg-ivory p-5">
              <span
                className="grid size-10 shrink-0 place-items-center rounded-xl bg-sand text-burgundy"
                aria-hidden="true"
              >
                <MapPin className="size-[18px]" />
              </span>
              <span>
                <span className="block text-xs text-slate">Head Office</span>
                <span className="leading-relaxed font-medium">{site.legal.registeredOffice}</span>
              </span>
            </li>
          </ul>
          <ConsentGate
            category="functional"
            provider="Google Maps"
            purpose="An interactive map of our office."
            className="min-h-[260px]"
          >
            <iframe
              title="Map showing the Cognibrisk office"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              className="h-[300px] w-full rounded-[var(--radius-card)] border border-line"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </ConsentGate>
        </aside>
      </section>

      <section id="book" aria-labelledby="book-title" className="scroll-mt-28 bg-sand py-20">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Book a call</p>
            <h2 id="book-title" className="mt-4 text-h2">
              Prefer to talk? <span className="text-gradient">Grab 30 minutes.</span>
            </h2>
            <p className="mt-4 text-slate">
              A free, no-obligation call with a senior team member. Bring your idea; leave with a
              rough plan, timeline and budget range.
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-4xl">
            <ConsentGate
              category="functional"
              provider="Cal.com"
              purpose="Our booking calendar, used to schedule your call."
              className="min-h-[360px] bg-ivory"
            >
              <iframe
                title="Book a 30-minute call with Cognibrisk"
                src={`https://cal.com/${calLink}?embed=true&theme=light`}
                className="h-[680px] w-full rounded-[var(--radius-card)] border border-line bg-ivory"
                loading="lazy"
              />
            </ConsentGate>
            <p className="mt-4 text-center text-sm text-slate">
              Rather not load the calendar? Email{" "}
              <a
                href={`mailto:${site.email}?subject=Book%20a%2030-min%20call`}
                className="text-sky-ink underline underline-offset-2"
              >
                {site.email}
              </a>{" "}
              with a few time slots.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
