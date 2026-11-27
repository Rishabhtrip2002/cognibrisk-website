# Cognibrisk Technologies: Website

Marketing website for **Cognibrisk Technologies**, an AI-first product engineering studio.

Next.js 16 (App Router, TypeScript) · React 19 · Tailwind CSS 4 · Motion · GSAP + ScrollTrigger ·
Lenis · React Three Fiber (three.js) · React Hook Form + Zod · MDX (blog & legal).

---

## 1. Quick start

```bash
npm install                 # also installs the Husky git hooks
cp .env.example .env.local  # then fill in values (see §3)
npm run dev                 # http://localhost:3000
```

| Script                                  | Purpose                                         |
| --------------------------------------- | ----------------------------------------------- |
| `npm run dev`                           | Dev server (Turbopack)                          |
| `npm run build` / `npm start`           | Production build / serve                        |
| `npm run lint` · `typecheck` · `format` | Quality gates (also run by the pre-commit hook) |

Requires Node.js ≥ 20.9.

## 2. Project structure

```
app/                 routes (App Router), layout, globals.css (design tokens), fonts/
  api/               contact · quote · careers · newsletter · data-request · consent · cron/retention
  legal/[slug]       legal pages rendered from content/legal/*.mdx
  blog/[slug]        articles rendered from content/blog/*.mdx
  services/[slug]    7 service pages from lib/content/services.ts
  work/[slug]        case studies from lib/content/work.ts
  sitemap.ts · robots.ts · manifest.ts · llms.txt/ · opengraph-image.tsx (+ per-section OG images)
components/
  ui/                shadcn-style primitives (Button, Accordion)
  layout/            Header, MobileMenu, Footer, NewsletterForm
  sections/          page sections (home/, service/, shared)
  forms/             Contact, Quote (multi-step), Careers, Data Rights + shared fields/consent
  consent/           CookieConsent (banner + preferences), Analytics loader, ConsentGate
  three/             Neural Core (R3F scene, static poster, loader)
  animations/        SmoothScroll (Lenis+GSAP), Cursor, Magnetic, SplitText, reveals, Preloader
  seo/               JsonLd, Breadcrumbs, site-wide schema
  legal/ · blog/ · brand/
content/             blog/*.mdx, legal/*.mdx
lib/
  site.ts            SINGLE SOURCE OF TRUTH: company facts, nav, services, legal entity
  content/           page copy (home, services, work, careers, industries)
  cookies.ts         cookie registry → preferences panel + Cookie Policy table
  consent*.ts        consent store, Consent Mode v2 defaults, versions
  forms/             shared Zod schemas (client + server), submit helper
  server/            submission pipeline, encryption, storage, mail, CRM, retention
```

## 3. Environment variables

All variables are documented in `.env.example`. The essentials:

| Variable                                                 | Required   | Notes                                                                                       |
| -------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                                   | **yes**    | Production origin, e.g. `https://www.cognibrisk.com`. Used for canonicals, sitemap, schema. |
| `DATA_ENCRYPTION_KEY`                                    | **yes**    | 32-byte base64 (`openssl rand -base64 32`). Without it, submissions are **not stored**.     |
| `RESEND_API_KEY`, `MAIL_FROM`, `LEADS_NOTIFY_EMAIL`      | yes        | Notification + auto-reply emails.                                                           |
| `DATA_REQUESTS_EMAIL`                                    | yes        | Grievance Officer inbox for data-rights requests.                                           |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | yes (prod) | Cloudflare Turnstile spam protection. Skipped when unset.                                   |
| `CRON_SECRET`                                            | yes (prod) | Protects `/api/cron/retention`. Without it the endpoint always returns 401.                 |
| `CRM_WEBHOOK_URL`, `CRM_WEBHOOK_SECRET`                  | optional   | HMAC-signed lead webhook (HubSpot / Zoho / n8n / Make).                                     |
| `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_CLARITY_ID`           | optional   | Loaded **only after analytics consent**.                                                    |
| `NEXT_PUBLIC_CAL_LINK`, `NEXT_PUBLIC_WHATSAPP_NUMBER`    | optional   | Booking embed (consent-gated) and WhatsApp click-to-chat.                                   |
| `STORAGE_DRIVER`, `DATA_DIR`                             | optional   | `file` (default, encrypted JSONL) or `none`. See §4.                                        |
| `LEAD_RETENTION_MONTHS` etc.                             | optional   | Retention periods; defaults match the Privacy Policy.                                       |
| `VIRUS_SCAN_URL`                                         | optional   | ClamAV-style scanner for resume uploads.                                                    |
| `NEXT_PUBLIC_PUBLISH_JOBS`                               | optional   | Emit JobPosting schema only when roles are genuinely open.                                  |

`NEXT_PUBLIC_*` values are inlined at **build time**, so rebuild after changing them.

## 4. Deploying to Vercel

1. Push the repository to GitHub/GitLab and import it in Vercel (framework: Next.js, defaults are fine).
2. Add the environment variables from §3 to **Production** (and to Preview, with test keys).
3. Set `STORAGE_DRIVER=none` (Vercel's filesystem is ephemeral) **or** replace the two functions in
   `lib/server/store.ts` with a database / private bucket.
4. Deploy. `vercel.json` registers a daily cron (`/api/cron/retention`, 21:30 UTC = 03:00 IST); Vercel sends
   `Authorization: Bearer $CRON_SECRET` automatically.
5. Add your domain, enforce HTTPS, and submit `https://<domain>/sitemap.xml` in Google Search Console and Bing
   Webmaster Tools.
6. Replace the in-memory rate limiter (`lib/rate-limit.ts`) with Upstash Redis for multi-instance accuracy.

Any Node 20+ host also works (`npm run build && npm start`). There the default `file` storage driver and the
retention job run as-is; schedule the cron URL with your host's scheduler.

## 5. Data, privacy & compliance architecture

- **Cookie consent:** server-rendered banner (Accept all / Reject all with equal prominence, plus Customise) and
  a preferences dialog (reopened from the footer "Cookie Settings"). Google Consent Mode v2 defaults to
  `denied`; GA4 and Clarity are injected only after analytics consent; map and booking embeds sit behind
  `ConsentGate`. Consent is stored in the `cb_consent` cookie (choice + timestamp + version + anonymous ID,
  12 months) and logged via `/api/consent`. Bump `CONSENT_VERSION` in `lib/consent-constants.ts` when the Cookie
  Policy changes and everyone is asked again.
- **Forms:** shared Zod schemas validate on client and server; honeypot + rate limit + Turnstile; a DPDP
  consent notice with unticked required consent, an 18+ declaration and an optional marketing opt-in. Consent
  proof (policy version, timestamp) is stored with each record.
- **Storage:** AES-256-GCM encryption at rest; logs contain only hashed identifiers. Resumes are checked for type,
  size and file signature, optionally virus-scanned, encrypted, and emailed privately to recruiters.
- **Retention:** `/api/cron/retention` deletes expired records and their uploads, and returns counts only.
- **Data rights:** `/legal/grievance-redressal` hosts the Data Rights Request form, which routes to the Grievance
  Officer (never the CRM).
- **Security headers:** CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy,
  COOP (see `next.config.ts`). `/.well-known/security.txt` is published.

## 6. SEO & AI search

Per-page metadata with canonical + hreflang (`lib/seo.ts`), branded OG images (`next/og`), JSON-LD
(Organization, ProfessionalService, WebSite + SearchAction, Service, FAQPage, BreadcrumbList, BlogPosting,
Article, ContactPage, and JobPosting behind a flag), `sitemap.xml`, `robots.txt`, `llms.txt`, and fully
server-rendered content (the 3D scene is decorative and never hides content).

## 7. Performance notes

- The three.js scene (~900 KB) is code-split and loads **only after the visitor engages** (pointer, scroll,
  touch, key); an identical static poster is shown until then. It never loads with reduced motion, Save-Data,
  under 4 GB RAM or with fewer than 4 CPU cores, and it pauses off-screen or in hidden tabs.
- Hero text animates with CSS (it starts at first paint, independent of hydration). The cookie banner is
  server-rendered so it never becomes a late LCP element.
- Lab results (Lighthouse 13, local production build, mid-range laptop with benchmark index ≈1000):

  | Page / profile                          | Perf | A11y | Best practices | SEO | LCP   | CLS |
  | --------------------------------------- | ---- | ---- | -------------- | --- | ----- | --- |
  | Home, desktop                           | 81   | 100  | 100            | 100 | 0.4 s | 0   |
  | Home, mobile (2× CPU ≈ PSI calibration) | 79   | 100  | 100            | 100 | 1.2 s | 0   |
  | Service page, mobile (2× CPU)           | 78   | 100  | 100            | 100 | 1.1 s | 0   |
  | About, mobile (2× CPU)                  | 81   | 100  | 100            | 100 | 0.9 s | 0   |

  The remaining gap to 90+ on mobile is main-thread time (React hydration and animation libraries) and a Speed
  Index kept high by intentional continuous motion (rotating hero word, marquee, animated gradients). Measure
  real-user Core Web Vitals in production (Vercel Speed Insights / CrUX) before optimising further.

## 8. Accessibility

Target: WCAG 2.1 AA. axe-core (wcag2a/aa, wcag21a/aa) passes on 20 key pages at desktop and mobile widths.
Skip link, visible focus rings, keyboard-operable menus, dialogs, accordions, carousel and quote wizard (focus
moves to each step heading), labelled form errors, 44 px touch targets, reduced-motion support (disables Lenis,
3D, parallax and the custom cursor), and focusable scroll regions for wide tables.

## 9. Before launch: checklist

- [ ] Replace every `[PLACEHOLDER` (search the repo): legal name, CIN, GSTIN, address, phone, prices, stats,
      team, case studies, testimonials, client logos. Most live in `lib/site.ts` and `lib/content/`.
- [ ] Have legal counsel review `content/legal/*.mdx` (Indian DPDP; EU/UK GDPR if applicable).
- [ ] Re-audit the real cookies in production and update `lib/cookies.ts`.
- [ ] Set all production env vars (§3), especially `NEXT_PUBLIC_SITE_URL`, `DATA_ENCRYPTION_KEY`,
      `CRON_SECRET` and Turnstile.
- [ ] Decide on storage for Vercel (§4, step 3) and configure retention in your email/CRM tools as well.
- [ ] Validate schema with Google's Rich Results Test on the live URL; submit the sitemap.
- [ ] Only enable `NEXT_PUBLIC_PUBLISH_JOBS` for genuinely open roles.

## 10. Git hooks

Husky runs `lint-staged` (ESLint with `--max-warnings=0` + Prettier on staged files) and `tsc --noEmit` before
each commit.

## Build progress

- [x] Stage 1: design tokens, layout, header (mega-menu, mobile menu), footer, motion primitives, security headers
- [x] Stage 2: Home with 3D Neural Core hero, preloader, 14 sections
- [x] Stage 3: Service template + 7 service pages + /services index
- [x] Stage 4: Work, About, Industries, Blog (MDX), Careers, Contact, Get a Quote, Pricing, FAQ, 404, Thank-you; form pipeline
- [x] Stage 5: Cookie consent, Consent Mode v2, 8 legal pages, Data Rights form, retention cron, security.txt
- [x] Stage 6: SEO (schema, OG images, sitemap, robots, llms.txt, hreflang, search), CSP tightening, axe + Lighthouse pass, Husky
