/**
 * Service page content. One entry per service, rendered by app/services/[slug]/page.tsx.
 * Prices are [PLACEHOLDER] and come from lib/site.ts (`startingFrom`).
 */
import { SHAPES, type ShapeId } from "@/lib/three-store";

export type IconName =
  | "layout"
  | "shield"
  | "zap"
  | "plug"
  | "database"
  | "chart"
  | "bot"
  | "phone"
  | "globe"
  | "search"
  | "cart"
  | "lock"
  | "refresh"
  | "users"
  | "mic"
  | "workflow"
  | "file"
  | "message"
  | "bell"
  | "cloud"
  | "gauge"
  | "languages"
  | "calendar"
  | "sparkles"
  | "code"
  | "smartphone"
  | "credit"
  | "layers"
  | "pen";

type Step = { title: string; duration: string; body: string };

export type ServiceDetail = {
  slug: string;
  shape: ShapeId;
  metaTitle: string;
  metaDescription: string;
  hero: { eyebrow: string; title: string; lead: string; highlights: string[] };
  problems: { title: string; body: string }[];
  solution: { title: string; body: string; points: string[] };
  deliverables: { icon: IconName; title: string; body: string }[];
  process: Step[];
  stack: string[];
  useCases: { industry: string; title: string; body: string }[];
  pricing: { note: string; timeline: string; includes: string[] };
  faqs: { q: string; a: string }[];
};

export const serviceDetails: ServiceDetail[] = [
  /* ───────────────────────── Custom software ───────────────────────── */
  {
    slug: "custom-software-development",
    shape: SHAPES.cube,
    metaTitle: "Custom Software Development Company in India",
    metaDescription:
      "Bespoke business software built around your workflows: ERP, CRM, internal tools, portals and integrations. Fixed quotes, senior team, full IP ownership.",
    hero: {
      eyebrow: "Customised Software Development",
      title: "Software that fits your business, *not the other way round.*",
      lead: "Off-the-shelf tools force you into someone else's process. We design and build custom platforms that mirror how your team really works, then automate the busywork around them.",
      highlights: [
        "ERP, CRM & internal tools",
        "API & legacy integrations",
        "Cloud-native & secure",
      ],
    },
    problems: [
      {
        title: "Spreadsheet sprawl",
        body: "Critical operations live in dozens of sheets and email threads. Nobody trusts the numbers and every report takes a day.",
      },
      {
        title: "Tools that don't talk",
        body: "Your CRM, accounting, inventory and support tools are disconnected, so data is copied by hand and mistakes multiply.",
      },
      {
        title: "SaaS that almost fits",
        body: "You pay for ten seats of software that covers 70% of your needs, and work around the other 30% every single day.",
      },
    ],
    solution: {
      title: "One platform, built around your workflow",
      body: "We map your processes end to end, then build a single, secure system (web, mobile or both) that replaces the patchwork, connects to what you keep, and grows with you.",
      points: [
        "Process mapping & workshops before any code",
        "Modular architecture you can extend for years",
        "Role-based access, audit logs and encryption by default",
      ],
    },
    deliverables: [
      {
        icon: "layout",
        title: "Custom web applications",
        body: "Dashboards, portals and admin panels designed for speed and clarity.",
      },
      {
        icon: "database",
        title: "ERP & CRM systems",
        body: "Inventory, orders, billing, HR and customer data in one source of truth.",
      },
      {
        icon: "plug",
        title: "Integrations & APIs",
        body: "Connect Tally, Zoho, Salesforce, payment gateways, WhatsApp and legacy systems.",
      },
      {
        icon: "workflow",
        title: "Workflow automation",
        body: "Approvals, notifications and document generation that run themselves.",
      },
      {
        icon: "chart",
        title: "Reporting & BI",
        body: "Real-time dashboards and exports your leadership will actually use.",
      },
      {
        icon: "refresh",
        title: "Legacy modernisation",
        body: "Migrate old desktop or PHP systems to modern, cloud-hosted stacks safely.",
      },
    ],
    process: [
      {
        title: "Discovery workshops",
        duration: "1–2 weeks",
        body: "Stakeholder interviews, process maps and a prioritised feature backlog.",
      },
      {
        title: "Architecture & prototype",
        duration: "1–2 weeks",
        body: "Data model, integration plan and a clickable prototype of key screens.",
      },
      {
        title: "Iterative build",
        duration: "6–16 weeks",
        body: "Two-week sprints with demo builds, automated tests and code reviews.",
      },
      {
        title: "Data migration & UAT",
        duration: "1–3 weeks",
        body: "We move your existing data and your team signs off on real scenarios.",
      },
      {
        title: "Rollout & training",
        duration: "1 week",
        body: "Phased go-live, user training, documentation and hypercare support.",
      },
    ],
    stack: [
      "React",
      "Next.js",
      "Node.js",
      "Python",
      ".NET",
      "PostgreSQL",
      "Redis",
      "AWS",
      "Docker",
    ],
    useCases: [
      {
        industry: "Manufacturing",
        title: "Production & inventory ERP",
        body: "Track raw materials, work orders and dispatch in real time across plants.",
      },
      {
        industry: "Logistics",
        title: "Fleet & dispatch console",
        body: "Live vehicle tracking, route planning and proof-of-delivery for operations teams.",
      },
      {
        industry: "Healthcare",
        title: "Clinic management system",
        body: "Appointments, EMR, billing and pharmacy stock in one secure platform.",
      },
      {
        industry: "Real Estate",
        title: "Sales & inventory CRM",
        body: "Unit availability, bookings, payment schedules and broker commissions.",
      },
    ],
    pricing: {
      note: "Depends on modules, integrations and user roles.",
      timeline: "Typical delivery: 10–20 weeks",
      includes: [
        "Discovery & solution architecture",
        "UI/UX design for all roles",
        "Development, QA & security testing",
        "Deployment, training & 30-day hypercare",
      ],
    },
    faqs: [
      {
        q: "Why custom software instead of an off-the-shelf tool?",
        a: "When your process is a competitive advantage, or when you're stitching together many tools, custom software usually costs less over 3–5 years and removes daily workarounds. We'll tell you honestly if an existing tool is the better fit.",
      },
      {
        q: "Can you integrate with the systems we already use?",
        a: "Yes. We regularly integrate with accounting (Tally, Zoho Books), CRMs, payment gateways, WhatsApp, SMS and email providers, and legacy databases via APIs or secure connectors.",
      },
      {
        q: "Who owns the source code?",
        a: "You do. On full payment, 100% of the source code, designs and IP are transferred to you, and we can sign your NDA before discovery.",
      },
      {
        q: "Can you take over an existing project from another vendor?",
        a: "Yes. We start with a code and infrastructure audit, share a risk report, then stabilise and continue development.",
      },
      {
        q: "Do you provide maintenance after launch?",
        a: "Every build includes 30 days of hypercare. After that, flexible monthly plans cover monitoring, security patches, backups and new features.",
      },
    ],
  },

  /* ───────────────────────── Websites ───────────────────────── */
  {
    slug: "website-development",
    shape: SHAPES.sphere,
    metaTitle: "Website Development Company: Fast, SEO-Ready Websites",
    metaDescription:
      "Premium, animated, conversion-focused websites built with Next.js and headless CMS. Lightning-fast, SEO & AI-search ready, accessible and DPDP-compliant.",
    hero: {
      eyebrow: "Website Development",
      title: "Websites that load fast, *rank well and convert.*",
      lead: "Your website is your hardest-working salesperson. We design and build premium, animated sites that look world-class, score 90+ on Lighthouse, and turn visitors into enquiries.",
      highlights: [
        "Next.js & headless CMS",
        "SEO + AI-search (AEO) ready",
        "Cookie consent & DPDP-ready",
      ],
    },
    problems: [
      {
        title: "Slow & dated",
        body: "Heavy templates take 5+ seconds to load on mobile, so most visitors leave before they see your offer.",
      },
      {
        title: "Pretty but quiet",
        body: "The site looks fine but doesn't generate leads, with no clear story, weak CTAs and no tracking of what works.",
      },
      {
        title: "Invisible in search",
        body: "Poor technical SEO and no structured data mean Google and AI assistants barely know you exist.",
      },
    ],
    solution: {
      title: "A growth engine, not a brochure",
      body: "We combine conversion-led UX, premium motion design and modern engineering: static-first pages, optimised images and structured data, so your site is fast, findable and persuasive.",
      points: [
        "Messaging & sitemap workshop before design",
        "Core Web Vitals in the green, verified at launch",
        "Editable by your team through a friendly CMS",
      ],
    },
    deliverables: [
      {
        icon: "pen",
        title: "UI/UX & brand-led design",
        body: "Custom design systems, illustration and motion, never a theme.",
      },
      {
        icon: "zap",
        title: "Performance engineering",
        body: "SSG/ISR, image optimisation and code-splitting for sub-2s loads.",
      },
      {
        icon: "search",
        title: "Technical SEO & AEO",
        body: "Schema, sitemaps, metadata and content structure built for Google and AI answers.",
      },
      {
        icon: "layers",
        title: "Headless CMS",
        body: "Sanity, Strapi or MDX so marketing can publish without a developer.",
      },
      {
        icon: "cart",
        title: "E-commerce",
        body: "Shopify headless or custom storefronts with Razorpay / Stripe checkout.",
      },
      {
        icon: "shield",
        title: "Compliance built in",
        body: "Cookie consent, privacy notices, accessibility (WCAG 2.1 AA) and security headers.",
      },
    ],
    process: [
      {
        title: "Strategy & content",
        duration: "Week 1",
        body: "Goals, audience, messaging, sitemap and conversion paths.",
      },
      {
        title: "Design",
        duration: "Week 2–3",
        body: "Moodboard, homepage concept, then the full design system and pages.",
      },
      {
        title: "Build",
        duration: "Week 3–5",
        body: "Responsive development, CMS setup, animations and integrations.",
      },
      {
        title: "QA & optimisation",
        duration: "Week 5–6",
        body: "Cross-device testing, Lighthouse tuning, accessibility and SEO checks.",
      },
      {
        title: "Launch & grow",
        duration: "Ongoing",
        body: "Redirects, analytics, search console and monthly CRO improvements.",
      },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Sanity",
      "Strapi",
      "Vercel",
      "Cloudflare",
      "GSAP",
    ],
    useCases: [
      {
        industry: "B2B & SaaS",
        title: "Lead-gen marketing sites",
        body: "Clear positioning, demo booking and gated content wired into your CRM.",
      },
      {
        industry: "E-commerce",
        title: "Headless D2C storefronts",
        body: "Sub-second product pages, rich filters and a frictionless checkout.",
      },
      {
        industry: "Healthcare",
        title: "Hospital & clinic websites",
        body: "Doctor profiles, appointment booking and multilingual patient content.",
      },
      {
        industry: "Real Estate",
        title: "Project microsites",
        body: "Immersive galleries, walkthroughs, price sheets and enquiry capture.",
      },
    ],
    pricing: {
      note: "Depends on page count, CMS, e-commerce and custom animation.",
      timeline: "Typical delivery: 3–6 weeks",
      includes: [
        "Custom design (no templates)",
        "Responsive build + CMS",
        "On-page SEO, schema & analytics",
        "Cookie consent & legal pages setup",
      ],
    },
    faqs: [
      {
        q: "Will I be able to update the website myself?",
        a: "Yes. We set up a headless CMS so your team can edit pages, publish blogs and swap images without touching code, and we include a training session.",
      },
      {
        q: "Do you guarantee a Lighthouse score?",
        a: "We target 90+ for performance and 100 for accessibility, SEO and best practices on every launch, and we share the reports. Third-party scripts you add later can affect scores.",
      },
      {
        q: "Is SEO included?",
        a: "Technical and on-page SEO are included: metadata, schema markup, sitemaps, redirects and Core Web Vitals. Ongoing content and link-building are available as a monthly plan.",
      },
      {
        q: "Can you redesign my existing site without losing rankings?",
        a: "Yes. We crawl the old site, map every URL to its new home with 301 redirects, preserve metadata and monitor Search Console closely after launch.",
      },
      {
        q: "Is the website DPDP / GDPR compliant?",
        a: "We implement consent-gated analytics, a cookie banner with Reject All, privacy and cookie policy pages and compliant form notices. Your legal counsel should review the final policy text.",
      },
    ],
  },

  /* ───────────────────────── SaaS ───────────────────────── */
  {
    slug: "saas-development",
    shape: SHAPES.cube,
    metaTitle: "SaaS Development Company: MVP to Scale",
    metaDescription:
      "We build multi-tenant SaaS products from MVP to scale: auth, billing, dashboards, analytics and AI features, engineered for security and growth.",
    hero: {
      eyebrow: "SaaS Development",
      title: "From MVP to millions of users, *engineered to scale.*",
      lead: "We partner with founders and product teams to design, build and scale SaaS products, with the billing, multi-tenancy, security and analytics foundations most MVPs skip.",
      highlights: ["MVP in 8–12 weeks", "Multi-tenant & secure", "Subscriptions & usage billing"],
    },
    problems: [
      {
        title: "MVPs that can't grow",
        body: "Quick prototypes buckle under real customers, so teams end up rewriting just when they should be selling.",
      },
      {
        title: "Plumbing over product",
        body: "Months disappear into auth, roles, billing and admin panels instead of the features customers pay for.",
      },
      {
        title: "Flying blind",
        body: "Without product analytics you can't see activation, churn or which features actually drive revenue.",
      },
    ],
    solution: {
      title: "A product foundation you won't have to rewrite",
      body: "We ship a focused MVP fast on a battle-tested SaaS architecture: tenant isolation, SSO, subscriptions, audit logs and observability are ready from day one, so your roadmap stays about the product.",
      points: [
        "Product discovery to define the smallest valuable MVP",
        "Reusable SaaS core: auth, orgs, roles, billing",
        "Analytics and feature flags to learn fast after launch",
      ],
    },
    deliverables: [
      {
        icon: "users",
        title: "Multi-tenant architecture",
        body: "Organisations, teams, roles and data isolation done right.",
      },
      {
        icon: "credit",
        title: "Subscription billing",
        body: "Razorpay / Stripe plans, trials, usage metering, invoices and GST.",
      },
      {
        icon: "lock",
        title: "Auth & SSO",
        body: "Email, social, magic links, MFA and SAML/OIDC for enterprise clients.",
      },
      {
        icon: "chart",
        title: "Dashboards & analytics",
        body: "Customer-facing reports plus product analytics for your team.",
      },
      {
        icon: "sparkles",
        title: "AI features",
        body: "Copilots, smart search, summarisation and automation inside your product.",
      },
      {
        icon: "cloud",
        title: "DevOps & scale",
        body: "CI/CD, infrastructure-as-code, monitoring and auto-scaling on AWS or GCP.",
      },
    ],
    process: [
      {
        title: "Product discovery",
        duration: "1–2 weeks",
        body: "Users, jobs-to-be-done, competitors and a lean MVP scope.",
      },
      {
        title: "UX & prototype",
        duration: "2–3 weeks",
        body: "Core flows prototyped and tested with real target users.",
      },
      {
        title: "MVP build",
        duration: "6–10 weeks",
        body: "SaaS core plus your key features, shipped in demoable sprints.",
      },
      {
        title: "Beta & launch",
        duration: "2 weeks",
        body: "Private beta, feedback loops, pricing pages and launch.",
      },
      {
        title: "Scale",
        duration: "Ongoing",
        body: "A dedicated pod for roadmap, performance and enterprise readiness.",
      },
    ],
    stack: [
      "Next.js",
      "React",
      "Node.js",
      "Python",
      "PostgreSQL",
      "Redis",
      "Stripe",
      "Razorpay",
      "AWS",
      "Kubernetes",
    ],
    useCases: [
      {
        industry: "FinTech",
        title: "Lending & collections SaaS",
        body: "Loan origination, KYC automation and NBFC partner dashboards.",
      },
      {
        industry: "EdTech",
        title: "Learning platforms",
        body: "Courses, live classes, assessments and institute white-labelling.",
      },
      {
        industry: "HR & Ops",
        title: "Workforce management",
        body: "Attendance, payroll inputs, shift planning and mobile apps for staff.",
      },
      {
        industry: "Healthcare",
        title: "Practice management SaaS",
        body: "Multi-clinic scheduling, EMR and patient engagement tools.",
      },
    ],
    pricing: {
      note: "Depends on MVP scope, integrations and compliance needs.",
      timeline: "Typical MVP: 8–14 weeks",
      includes: [
        "Product discovery & UX prototype",
        "SaaS core (auth, orgs, billing)",
        "MVP features, QA & security review",
        "Launch support + analytics setup",
      ],
    },
    faqs: [
      {
        q: "How fast can you launch our SaaS MVP?",
        a: "Most MVPs launch in 8–14 weeks. We keep scope tight around one core workflow, then iterate with real customer data.",
      },
      {
        q: "Can you work with our in-house team?",
        a: "Yes. Many clients use our Dedicated Team model alongside their CTO or product managers, using their tools and rituals.",
      },
      {
        q: "How do you handle multi-tenancy and data security?",
        a: "We use tenant-scoped data access with row-level security or schema isolation, encryption at rest and in transit, audit logs and least-privilege infrastructure.",
      },
      {
        q: "Do you support Indian billing requirements like GST?",
        a: "Yes. We implement Razorpay or Stripe subscriptions with GST-compliant invoices, and can integrate with your accounting system.",
      },
      {
        q: "Will the product be ready for enterprise customers?",
        a: "We build in SSO, role-based access, audit trails and data export from the start, which are the features enterprise buyers ask about first.",
      },
    ],
  },

  /* ───────────────────────── Mobile ───────────────────────── */
  {
    slug: "mobile-app-development",
    shape: SHAPES.phone,
    metaTitle: "Mobile App Development Company: iOS, Android & Flutter",
    metaDescription:
      "Native-quality iOS and Android apps built with Flutter, React Native, Swift and Kotlin, from UX design to App Store launch and growth.",
    hero: {
      eyebrow: "Mobile App Development",
      title: "Apps people *love to open*, every day.",
      lead: "We design and build fast, beautiful iOS and Android apps, cross-platform or fully native, and take care of everything from UX research to App Store approval and post-launch growth.",
      highlights: ["iOS & Android", "Flutter & React Native", "App Store launch included"],
    },
    problems: [
      {
        title: "Clunky experiences",
        body: "Laggy screens, confusing navigation and crashes lead to one-star reviews and uninstalls within days.",
      },
      {
        title: "Two apps, double cost",
        body: "Separate iOS and Android teams double your budget and keep the two apps permanently out of sync.",
      },
      {
        title: "Launch is just the start",
        body: "Store rejections, missing analytics and no update plan stall growth right after release.",
      },
    ],
    solution: {
      title: "One team, both platforms, native feel",
      body: "We usually recommend cross-platform (Flutter or React Native) for one codebase with native performance, and go fully native when the product demands it. Either way you get a polished, accessible app with analytics and release pipelines from day one.",
      points: [
        "UX research and prototypes tested on real devices",
        "One shared codebase, platform-specific polish",
        "Automated builds, crash reporting and staged rollouts",
      ],
    },
    deliverables: [
      {
        icon: "pen",
        title: "Mobile UX/UI design",
        body: "Platform-aware design, micro-interactions and accessible components.",
      },
      {
        icon: "smartphone",
        title: "Cross-platform apps",
        body: "Flutter or React Native apps with native modules where needed.",
      },
      {
        icon: "code",
        title: "Native iOS & Android",
        body: "Swift and Kotlin for performance-critical or hardware-heavy apps.",
      },
      {
        icon: "bell",
        title: "Push & engagement",
        body: "Notifications, deep links, in-app messaging and offline support.",
      },
      {
        icon: "credit",
        title: "Payments & subscriptions",
        body: "UPI, Razorpay, Stripe and in-app purchases set up correctly.",
      },
      {
        icon: "gauge",
        title: "Launch & ASO",
        body: "Store listings, screenshots, review guidelines and release management.",
      },
    ],
    process: [
      {
        title: "Discovery & UX",
        duration: "1–2 weeks",
        body: "User journeys, feature priorities and platform strategy.",
      },
      {
        title: "Design & prototype",
        duration: "2–3 weeks",
        body: "High-fidelity screens and a tappable prototype on your phone.",
      },
      {
        title: "Development",
        duration: "6–12 weeks",
        body: "Sprints with TestFlight / Play internal builds every two weeks.",
      },
      {
        title: "QA on real devices",
        duration: "1–2 weeks",
        body: "Device matrix testing, performance profiling and accessibility.",
      },
      {
        title: "Store launch & growth",
        duration: "Ongoing",
        body: "Submission, approval, analytics and continuous updates.",
      },
    ],
    stack: [
      "Flutter",
      "React Native",
      "Swift",
      "Kotlin",
      "Firebase",
      "Node.js",
      "Supabase",
      "Expo",
      "Fastlane",
    ],
    useCases: [
      {
        industry: "Healthcare",
        title: "Telemedicine apps",
        body: "Video consults, e-prescriptions, reminders and secure health records.",
      },
      {
        industry: "E-commerce",
        title: "Shopping & loyalty apps",
        body: "Personalised feeds, one-tap UPI checkout and rewards.",
      },
      {
        industry: "Logistics",
        title: "Driver & field-force apps",
        body: "Offline-first tasks, GPS tracking, photos and e-signatures.",
      },
      {
        industry: "FinTech",
        title: "Wallets & investing apps",
        body: "Secure onboarding, KYC, biometrics and real-time portfolios.",
      },
    ],
    pricing: {
      note: "Depends on platforms, features, integrations and back-end needs.",
      timeline: "Typical delivery: 10–16 weeks",
      includes: [
        "UX research & full app design",
        "iOS + Android build with back-end/API",
        "QA on real devices",
        "App Store & Play Store launch",
      ],
    },
    faqs: [
      {
        q: "Should we choose Flutter, React Native or native?",
        a: "For most business apps, Flutter or React Native gives near-native performance with one codebase and lower cost. We recommend native Swift/Kotlin for heavy graphics, complex hardware integrations or platform-specific features.",
      },
      {
        q: "Do you handle App Store and Play Store submission?",
        a: "Yes. We prepare listings, screenshots, privacy labels and data-safety forms, submit the builds and handle any review feedback until approval.",
      },
      {
        q: "Can you build the back-end and admin panel too?",
        a: "Yes. Most of our app projects include the API, database, admin dashboard and integrations, so you have one accountable team.",
      },
      {
        q: "How much does it cost to build an app in India?",
        a: "Simple apps start around [PLACEHOLDER: ₹X,XX,XXX]; apps with payments, real-time features and admin panels cost more. You'll get a fixed, itemised quote after a free discovery call.",
      },
      {
        q: "What about updates for new iOS/Android versions?",
        a: "Our maintenance plans cover OS updates, dependency upgrades, crash monitoring and small improvements, so your app keeps working as platforms change.",
      },
    ],
  },

  /* ───────────────────────── AI automation ───────────────────────── */
  {
    slug: "ai-automation",
    shape: SHAPES.cube,
    metaTitle: "AI Automation Services: Workflow & Process Automation",
    metaDescription:
      "Automate repetitive work with AI: document processing, lead routing, CRM updates, reporting and approvals. Reliable, secure workflows that save hours every week.",
    hero: {
      eyebrow: "AI Automations",
      title: "Give your team *back the hours* busywork steals.",
      lead: "We find the repetitive, rules-and-judgement work in your business (reading documents, updating systems, chasing follow-ups) and hand it to reliable AI workflows with humans in the loop where it matters.",
      highlights: ["Document & email AI", "CRM & ERP sync", "Human-in-the-loop approvals"],
    },
    problems: [
      {
        title: "Copy-paste operations",
        body: "Skilled people spend hours moving data between emails, PDFs, spreadsheets and your CRM.",
      },
      {
        title: "Slow responses",
        body: "Leads and customer requests wait in inboxes for hours, and competitors reply first.",
      },
      {
        title: "Brittle point automations",
        body: "A few Zaps hold critical processes together, then fail silently when a format changes.",
      },
    ],
    solution: {
      title: "Automation with judgement, monitored like software",
      body: "We combine LLMs for understanding unstructured inputs with deterministic workflows for the steps that must never go wrong. Every automation has logging, alerts, fallbacks and a clear owner.",
      points: [
        "Automation audit to find the highest-ROI workflows",
        "LLM + rules hybrid for accuracy you can trust",
        "Dashboards showing hours saved and error rates",
      ],
    },
    deliverables: [
      {
        icon: "file",
        title: "Document AI",
        body: "Extract data from invoices, KYC, POs and contracts into your systems.",
      },
      {
        icon: "workflow",
        title: "Workflow orchestration",
        body: "Multi-step automations across email, CRM, ERP, sheets and WhatsApp.",
      },
      {
        icon: "message",
        title: "Email & ticket triage",
        body: "Classify, route, draft replies and escalate with full context.",
      },
      {
        icon: "chart",
        title: "Automated reporting",
        body: "Daily summaries and dashboards generated and delivered automatically.",
      },
      {
        icon: "users",
        title: "Human-in-the-loop",
        body: "Approval steps and review queues for decisions that need a person.",
      },
      {
        icon: "shield",
        title: "Governance & security",
        body: "Access controls, PII redaction, audit logs and data-residency choices.",
      },
    ],
    process: [
      {
        title: "Automation audit",
        duration: "1 week",
        body: "Map workflows, estimate hours saved and pick quick wins.",
      },
      {
        title: "Design & guardrails",
        duration: "1 week",
        body: "Define inputs, outputs, edge cases, approvals and fallbacks.",
      },
      {
        title: "Build & test",
        duration: "2–4 weeks",
        body: "Implement, then test on real historical data for accuracy.",
      },
      {
        title: "Pilot",
        duration: "1–2 weeks",
        body: "Run alongside your team, measure and tune before full rollout.",
      },
      {
        title: "Scale & monitor",
        duration: "Ongoing",
        body: "Add workflows, monitor drift and report ROI monthly.",
      },
    ],
    stack: [
      "OpenAI",
      "Anthropic",
      "Google Gemini",
      "LangChain",
      "n8n",
      "Python",
      "Node.js",
      "PostgreSQL",
      "Zapier / Make",
    ],
    useCases: [
      {
        industry: "FinTech",
        title: "Loan document processing",
        body: "Read bank statements and KYC, flag risks and pre-fill credit memos.",
      },
      {
        industry: "E-commerce",
        title: "Order & returns ops",
        body: "Auto-handle return requests, refunds and supplier updates.",
      },
      {
        industry: "Real Estate",
        title: "Lead routing",
        body: "Score portal leads, assign the right agent and trigger WhatsApp follow-ups.",
      },
      {
        industry: "Logistics",
        title: "Invoice reconciliation",
        body: "Match carrier invoices to shipments and surface discrepancies.",
      },
    ],
    pricing: {
      note: "Depends on number of workflows, systems and volume.",
      timeline: "First automation live in 2–4 weeks",
      includes: [
        "Automation audit & ROI estimate",
        "Workflow build with guardrails",
        "Accuracy testing on your data",
        "Monitoring dashboard & handover",
      ],
    },
    faqs: [
      {
        q: "Which processes are good candidates for AI automation?",
        a: "High-volume, repetitive tasks with clear outcomes: reading documents, classifying emails, updating CRMs, generating reports and follow-ups. Our audit ranks them by hours saved and risk.",
      },
      {
        q: "How accurate is it? What happens when AI is unsure?",
        a: "We measure accuracy on your historical data before launch. Low-confidence cases are routed to a human review queue, so nothing critical happens without a check.",
      },
      {
        q: "Is our data safe with AI providers?",
        a: "We use enterprise APIs that don't train on your data, redact personal information where possible, and can deploy open-source models in your own cloud when required.",
      },
      {
        q: "Will this replace our current tools?",
        a: "Usually not. Automations connect the tools you already use (email, CRM, ERP, sheets, WhatsApp) and remove the manual steps between them.",
      },
      {
        q: "How do we measure ROI?",
        a: "Every automation reports volume processed, time saved and error rates on a dashboard, reviewed with you monthly.",
      },
    ],
  },

  /* ───────────────────────── AI chatbots ───────────────────────── */
  {
    slug: "ai-chatbot-development",
    shape: SHAPES.sphere,
    metaTitle: "AI Chatbot Development: Website & WhatsApp Chatbots",
    metaDescription:
      "Custom AI chatbots trained on your business, for website, WhatsApp and apps. Answer questions, qualify leads, book appointments and hand off to humans.",
    hero: {
      eyebrow: "AI Chatbots",
      title: "A chatbot that *actually knows* your business.",
      lead: "We build AI assistants grounded in your own documents, products and policies that answer accurately, capture and qualify leads, and hand over to your team at exactly the right moment.",
      highlights: [
        "Website, WhatsApp & in-app",
        "Trained on your knowledge (RAG)",
        "Lead capture & CRM sync",
      ],
    },
    problems: [
      {
        title: "After-hours silence",
        body: "Most enquiries arrive when your team is offline, and by morning those visitors have moved on.",
      },
      {
        title: "Scripted bots frustrate",
        body: "Button-tree bots can't answer real questions, so customers give up and call anyway.",
      },
      {
        title: "Hallucination risk",
        body: "Generic AI tools make things up about your prices and policies, a real brand and legal risk.",
      },
    ],
    solution: {
      title: "Grounded, on-brand and measurable",
      body: "Your assistant answers only from approved knowledge (retrieval-augmented generation), cites sources, follows your tone of voice and escalates sensitive topics. Every conversation is logged and analysed so it gets better every week.",
      points: [
        "Knowledge base built from your site, PDFs and FAQs",
        "Guardrails for pricing, medical, legal and refund topics",
        "Analytics on top questions, gaps and conversions",
      ],
    },
    deliverables: [
      {
        icon: "bot",
        title: "Custom AI assistant",
        body: "On-brand personality, multilingual answers and smart follow-ups.",
      },
      {
        icon: "database",
        title: "Knowledge base (RAG)",
        body: "Ingest websites, PDFs, catalogues and help-desk articles with auto-refresh.",
      },
      {
        icon: "message",
        title: "WhatsApp Business bot",
        body: "Official API integration with templates, catalogues and payments.",
      },
      {
        icon: "calendar",
        title: "Bookings & lead capture",
        body: "Qualify leads, book appointments and push everything to your CRM.",
      },
      {
        icon: "users",
        title: "Human handoff",
        body: "Seamless transfer to live agents with full conversation context.",
      },
      {
        icon: "chart",
        title: "Conversation analytics",
        body: "Dashboards for resolution rate, CSAT, top intents and revenue influenced.",
      },
    ],
    process: [
      {
        title: "Use-case & knowledge audit",
        duration: "Week 1",
        body: "Define goals, intents, tone and the content the bot can rely on.",
      },
      {
        title: "Prototype",
        duration: "Week 1–2",
        body: "A working assistant on your data for your team to test.",
      },
      {
        title: "Integrations & guardrails",
        duration: "Week 2–4",
        body: "Website widget, WhatsApp, CRM, calendars and safety rules.",
      },
      {
        title: "Evaluation & launch",
        duration: "Week 4–5",
        body: "Test against real questions, measure accuracy, then go live.",
      },
      {
        title: "Optimise",
        duration: "Ongoing",
        body: "Weekly review of conversations, new content and improvements.",
      },
    ],
    stack: [
      "OpenAI",
      "Anthropic",
      "Google Gemini",
      "LangChain",
      "Vector DBs",
      "WhatsApp Business API",
      "Next.js",
      "Python",
      "Supabase",
    ],
    useCases: [
      {
        industry: "E-commerce",
        title: "Shopping assistant",
        body: "Product discovery, sizing help, order status and abandoned-cart recovery.",
      },
      {
        industry: "Healthcare",
        title: "Patient helpdesk",
        body: "Doctor availability, appointment booking and pre-visit instructions.",
      },
      {
        industry: "EdTech",
        title: "Admissions counsellor",
        body: "Course guidance, fee queries, eligibility checks and counsellor booking.",
      },
      {
        industry: "Hospitality",
        title: "Guest concierge",
        body: "Bookings, FAQs, upsells and local recommendations on WhatsApp.",
      },
    ],
    pricing: {
      note: "Depends on channels, integrations and conversation volume. AI usage is billed at cost.",
      timeline: "Typical delivery: 3–5 weeks",
      includes: [
        "Knowledge base setup from your content",
        "Website widget and/or WhatsApp",
        "CRM & calendar integration",
        "Analytics dashboard + 30 days tuning",
      ],
    },
    faqs: [
      {
        q: "Will the chatbot make things up?",
        a: 'We ground answers in your approved content, instruct the model to say "I don\'t know" when information is missing, and add guardrails for sensitive topics. We test accuracy before launch and monitor it after.',
      },
      {
        q: "Can it work on WhatsApp?",
        a: "Yes. We integrate with the official WhatsApp Business Platform, including message templates, catalogues and payment links, plus your website and mobile app.",
      },
      {
        q: "Does it support Hindi and other Indian languages?",
        a: "Yes. Modern models handle Hindi, Hinglish and many regional languages well; we test the languages your customers actually use.",
      },
      {
        q: "What are the running costs?",
        a: "There's the AI model usage (typically a few paise to a few rupees per conversation, billed at cost) plus an optional monthly support plan. We estimate this upfront from your expected volume.",
      },
      {
        q: "How is customer data handled?",
        a: "Conversations are stored securely with access controls and retention limits, chat widgets show a privacy notice, and we use providers that don't train on your data.",
      },
    ],
  },

  /* ───────────────────────── AI voice agents ───────────────────────── */
  {
    slug: "ai-voice-agents",
    shape: SHAPES.wave,
    metaTitle: "AI Voice Agents: 24/7 AI Calling in Hindi & English",
    metaDescription:
      "Human-sounding AI voice agents that answer inbound calls, qualify leads, book appointments and make reminder calls 24/7, in Hindi, English and Hinglish.",
    hero: {
      eyebrow: "AI Voice Agents",
      title: "Never miss a call *again.*",
      lead: "Our AI voice agents answer every call in seconds, speak naturally in Hindi, English and Hinglish, qualify callers, book appointments into your calendar and pass hot leads to your team.",
      highlights: ["Inbound & outbound", "Hindi + English + Hinglish", "Books directly into CRM"],
    },
    problems: [
      {
        title: "Missed calls = lost revenue",
        body: "Calls after hours, at lunch or during peak times go unanswered, and those callers rarely call back.",
      },
      {
        title: "Slow lead follow-up",
        body: "Leads from ads and portals wait hours for a callback, while conversion drops sharply after the first five minutes.",
      },
      {
        title: "Repetitive calling",
        body: "Your team spends the day on reminders, confirmations and the same ten questions.",
      },
    ],
    solution: {
      title: "A tireless voice team that sounds human",
      body: "We design call flows with your best salespeople, then deploy low-latency voice agents that listen, understand intent, look up information, take actions in your systems and hand over to a human whenever needed, with full transcripts and analytics.",
      points: [
        "Sub-second response latency for natural conversation",
        "Live transfer to humans with a call summary",
        "Call recording disclosure & consent handled in-flow",
      ],
    },
    deliverables: [
      {
        icon: "phone",
        title: "Inbound reception",
        body: "Answer, route and resolve calls 24/7 on your existing number.",
      },
      {
        icon: "mic",
        title: "Outbound campaigns",
        body: "Lead callbacks, reminders, renewals and feedback calls at scale.",
      },
      {
        icon: "languages",
        title: "Multilingual voices",
        body: "Natural Hindi, English, Hinglish and regional-language voices.",
      },
      {
        icon: "calendar",
        title: "Booking & CRM actions",
        body: "Check availability, book slots and update HubSpot, Zoho or your CRM.",
      },
      {
        icon: "chart",
        title: "Call analytics",
        body: "Transcripts, sentiment, outcomes and conversion dashboards.",
      },
      {
        icon: "shield",
        title: "Compliance controls",
        body: "Call-recording notices, DND/opt-out handling and secure data storage.",
      },
    ],
    process: [
      {
        title: "Call-flow design",
        duration: "Week 1",
        body: "Listen to real calls, define goals, scripts, objections and handoff rules.",
      },
      {
        title: "Voice & persona",
        duration: "Week 1–2",
        body: "Choose voice, language mix and tone that fits your brand.",
      },
      {
        title: "Integrations",
        duration: "Week 2–3",
        body: "Telephony, CRM, calendars and knowledge base connected.",
      },
      {
        title: "Test & pilot",
        duration: "Week 3–4",
        body: "Internal test calls, then a pilot on a share of real traffic.",
      },
      {
        title: "Scale & optimise",
        duration: "Ongoing",
        body: "Review transcripts weekly and improve conversion.",
      },
    ],
    stack: [
      "OpenAI Realtime",
      "Google Gemini",
      "ElevenLabs",
      "Deepgram",
      "Twilio / Exotel",
      "WebRTC",
      "Python",
      "Node.js",
      "HubSpot / Zoho",
    ],
    useCases: [
      {
        industry: "Real Estate",
        title: "Lead qualification",
        body: "Call portal leads within 60 seconds, qualify budget and book site visits.",
      },
      {
        industry: "Healthcare",
        title: "Appointment desk",
        body: "Book, reschedule and remind patients without hold music.",
      },
      {
        industry: "FinTech",
        title: "Collections & renewals",
        body: "Polite, compliant reminder calls with payment links by SMS.",
      },
      {
        industry: "Hospitality",
        title: "Reservations line",
        body: "Take table and room bookings around the clock.",
      },
    ],
    pricing: {
      note: "Setup fee plus usage-based calling minutes (telephony + AI at cost).",
      timeline: "Typical go-live: 3–4 weeks",
      includes: [
        "Call-flow & persona design",
        "Telephony + CRM/calendar integration",
        "Pilot with real calls",
        "Analytics dashboard + 30 days tuning",
      ],
    },
    faqs: [
      {
        q: "Will callers know they're talking to an AI?",
        a: "We recommend transparent disclosure at the start of the call. It builds trust and is increasingly expected by regulators. The agent still sounds natural and friendly.",
      },
      {
        q: "Can it use our existing phone number?",
        a: "Yes. We connect through providers such as Exotel, Twilio or your existing telephony using call forwarding or SIP, so customers keep calling the number they know.",
      },
      {
        q: "What happens if the caller wants a human?",
        a: "The agent transfers the call live to your team (or books a callback if nobody is available) and sends a short summary so the caller never repeats themselves.",
      },
      {
        q: "Is outbound AI calling legal in India?",
        a: "Outbound calls must respect TRAI regulations, including DND preferences and consent for promotional calls. We build opt-out handling and calling windows into every campaign; your compliance team should confirm the use case.",
      },
      {
        q: "How much does a voice agent cost to run?",
        a: "Running costs are per minute (telephony + AI) and usually far below a human agent's cost per call. We share a cost model based on your call volume before you commit.",
      },
    ],
  },
];

export const getServiceDetail = (slug: string) => serviceDetails.find((s) => s.slug === slug);

/** Natural-language phrasing per service for headings (avoids awkward lower-casing of titles). */
export const servicePhrases: Record<string, { noun: string; cta: string }> = {
  "custom-software-development": {
    noun: "custom software",
    cta: "Let's build software that *fits your business.*",
  },
  "website-development": {
    noun: "websites",
    cta: "Let's build a website that *works as hard as you do.*",
  },
  "saas-development": {
    noun: "SaaS products",
    cta: "Let's turn your idea into *a SaaS people pay for.*",
  },
  "mobile-app-development": {
    noun: "mobile apps",
    cta: "Let's build an app *your users will love.*",
  },
  "ai-automation": { noun: "AI automation", cta: "Let's automate *your busiest workflow first.*" },
  "ai-chatbot-development": { noun: "AI chatbots", cta: "Let's launch your *AI assistant.*" },
  "ai-voice-agents": { noun: "AI voice agents", cta: "Let's make sure you *never miss a call.*" },
};
