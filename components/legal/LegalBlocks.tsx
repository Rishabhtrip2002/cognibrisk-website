import { categories, cookieRegistry } from "@/lib/cookies";
import { site } from "@/lib/site";
import { CONSENT_VERSION_LABEL } from "@/lib/consent-constants";
import { CookieSettingsLink } from "@/components/layout/CookieSettingsLink";

/** Every cookie/storage item, generated from lib/cookies.ts so the policy can never drift. */
export function CookieTable() {
  return (
    <div className="my-8 grid gap-8">
      {categories.map((c) => (
        <div key={c.id}>
          <h3 className="text-xl">{c.title}</h3>
          <p className="mt-1 text-slate">{c.description}</p>
          <div
            role="region"
            aria-label={`${c.title} cookies table, scroll horizontally to see more`}
            tabIndex={0}
            className="mt-4 overflow-x-auto rounded-[var(--radius-card)] border border-line bg-ivory"
          >
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">{c.title} cookies</caption>
              <thead className="bg-sand">
                <tr>
                  {["Name", "Provider", "Purpose", "Duration", "Type"].map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 font-display font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cookieRegistry[c.id].length === 0 && (
                  <tr className="border-t border-line">
                    <td colSpan={5} className="px-4 py-3 text-slate">
                      None in use.
                    </td>
                  </tr>
                )}
                {cookieRegistry[c.id].map((k) => (
                  <tr key={k.name} className="border-t border-line align-top">
                    <td className="px-4 py-3 font-mono text-xs">{k.name}</td>
                    <td className="px-4 py-3">{k.provider}</td>
                    <td className="px-4 py-3 text-ink/80">{k.purpose}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{k.duration}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{k.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
      <p className="text-sm text-slate">Consent record version: {CONSENT_VERSION_LABEL}</p>
    </div>
  );
}

/** Legal entity block (pulled from lib/site.ts). */
export function CompanyDetails() {
  const l = site.legal;
  return (
    <dl className="my-6 grid gap-x-8 gap-y-3 rounded-[var(--radius-card)] border border-line bg-ivory p-6 text-[0.95rem] sm:grid-cols-2">
      {[
        ["Legal name", l.legalName],
        ["CIN", l.cin],
        ["GSTIN", l.gstin],
        ["Registered office", l.registeredOffice],
        ["Email", site.email],
        ["Phone", site.phone],
      ].map(([k, v]) => (
        <div key={k}>
          <dt className="text-sm text-slate">{k}</dt>
          <dd className="font-medium">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function GrievanceOfficer() {
  const g = site.legal.grievanceOfficer;
  return (
    <dl className="my-6 grid gap-x-8 gap-y-3 rounded-[var(--radius-card)] border border-burgundy/20 bg-[#FBF5F7] p-6 text-[0.95rem] sm:grid-cols-2">
      <div>
        <dt className="text-sm text-slate">Grievance Officer / Data Protection contact</dt>
        <dd className="font-medium">{g.name}</dd>
      </div>
      <div>
        <dt className="text-sm text-slate">Email</dt>
        <dd className="font-medium">
          <a className="text-sky-ink underline underline-offset-2" href={`mailto:${g.email}`}>
            {g.email}
          </a>
        </dd>
      </div>
      <div>
        <dt className="text-sm text-slate">Postal address</dt>
        <dd className="font-medium">{site.legal.registeredOffice}</dd>
      </div>
      <div>
        <dt className="text-sm text-slate">Hours</dt>
        <dd className="font-medium">Mon–Fri, 10:00–18:00 IST</dd>
      </div>
    </dl>
  );
}

export function CookieSettingsButton() {
  return (
    <span className="inline-flex rounded-full border border-burgundy px-4 py-2 font-semibold text-burgundy">
      <CookieSettingsLink />
    </span>
  );
}
