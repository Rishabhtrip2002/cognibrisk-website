import { JsonLd } from "@/components/seo/JsonLd";
import { site, services } from "@/lib/site";

/** Site-wide Organization, ProfessionalService (LocalBusiness) and WebSite (SearchAction) schema. */
export function SiteJsonLd() {
  const orgId = `${site.url}/#organization`;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": orgId,
            name: site.name,
            legalName: site.legal.legalName,
            url: site.url,
            logo: { "@type": "ImageObject", url: `${site.url}/logo.svg` },
            email: site.email,
            telephone: site.phone,
            description: site.description,
            sameAs: Object.values(site.social),
            contactPoint: [
              {
                "@type": "ContactPoint",
                contactType: "sales",
                email: site.email,
                telephone: site.phone,
                areaServed: "Worldwide",
                availableLanguage: ["en", "hi"],
              },
              {
                "@type": "ContactPoint",
                contactType: "customer support",
                email: site.legal.grievanceOfficer.email,
                areaServed: "IN",
              },
            ],
            knowsAbout: services.map((s) => s.title),
          },
          {
            "@type": "ProfessionalService",
            "@id": `${site.url}/#business`,
            name: site.name,
            url: site.url,
            image: `${site.url}/opengraph-image`,
            parentOrganization: { "@id": orgId },
            email: site.email,
            telephone: site.phone,
            priceRange: "₹₹",
            // [PLACEHOLDER] replace with the real registered/office address before launch
            address: {
              "@type": "PostalAddress",
              streetAddress: "[PLACEHOLDER]",
              addressLocality: "[PLACEHOLDER: City]",
              addressRegion: "[PLACEHOLDER: State]",
              postalCode: "[PLACEHOLDER]",
              addressCountry: "IN",
            },
            areaServed: [
              { "@type": "Country", name: "India" },
              { "@type": "Place", name: "Worldwide" },
            ],
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                opens: "10:00",
                closes: "19:00",
              },
            ],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Services",
              itemListElement: services.map((s) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: s.title,
                  url: `${site.url}/services/${s.slug}`,
                },
              })),
            },
          },
          {
            "@type": "WebSite",
            "@id": `${site.url}/#website`,
            url: site.url,
            name: site.name,
            inLanguage: "en-IN",
            publisher: { "@id": orgId },
            potentialAction: {
              "@type": "SearchAction",
              target: {
                "@type": "EntryPoint",
                urlTemplate: `${site.url}/search?q={search_term_string}`,
              },
              "query-input": "required name=search_term_string",
            },
          },
        ],
      }}
    />
  );
}
