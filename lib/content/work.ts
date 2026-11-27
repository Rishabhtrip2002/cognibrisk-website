/**
 * Case studies. All projects/metrics are [PLACEHOLDER] until replaced with real, client-approved work.
 * `art` picks a generated brand illustration (no stock photography).
 */
export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  platform: string;
  services: string[];
  metric: { value: string; label: string };
  summary: string;
  art: "health" | "fintech" | "realestate" | "commerce";
  year: string;
  duration: string;
  challenge: string[];
  solution: string[];
  features: string[];
  results: { value: string; label: string }[];
  stack: string[];
  testimonial: { quote: string; name: string; role: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "telehealth-platform",
    title: "A telehealth platform that books 3× more consults",
    client: "[PLACEHOLDER: Healthcare client]",
    industry: "Healthcare",
    platform: "iOS · Android · Web",
    services: ["mobile-app-development", "ai-chatbot-development"],
    metric: { value: "[PLACEHOLDER: 3×]", label: "more consultations booked" },
    summary:
      "Video consults, e-prescriptions and an AI symptom-triage chatbot in one patient app, with a doctor dashboard on the web.",
    art: "health",
    year: "[PLACEHOLDER: 2025]",
    duration: "14 weeks",
    challenge: [
      "A multi-specialty clinic chain was taking bookings over phone and WhatsApp. Front-desk staff were overwhelmed, patients waited on hold, and no-shows ran high.",
      "They needed a patient app that felt as easy as a food-delivery app, plus tools for doctors to run video consultations and issue prescriptions securely.",
    ],
    solution: [
      "We designed a Flutter app with a three-tap booking flow, UPI payments, reminders and in-app video consults, and a Next.js dashboard for doctors and front-desk teams.",
      "An AI triage assistant, grounded in clinic-approved content, helps patients pick the right specialist and answers pre-visit questions, escalating anything clinical to staff.",
    ],
    features: [
      "3-tap booking with live slots",
      "Video consults & e-prescriptions",
      "AI triage chatbot with safe escalation",
      "Automated reminders on WhatsApp & SMS",
      "Role-based doctor & admin dashboard",
      "Encrypted health records",
    ],
    results: [
      { value: "[PLACEHOLDER: 3×]", label: "online consultations" },
      { value: "[PLACEHOLDER: −42%]", label: "no-show rate" },
      { value: "[PLACEHOLDER: 4.8★]", label: "app store rating" },
    ],
    stack: ["Flutter", "Next.js", "Node.js", "PostgreSQL", "WebRTC", "OpenAI"],
    testimonial: {
      quote: "[PLACEHOLDER: Client quote, add only with written approval]",
      name: "[PLACEHOLDER: Name]",
      role: "[PLACEHOLDER: Role, Company]",
    },
  },
  {
    slug: "lending-saas",
    title: "Lending SaaS that approves loans in minutes, not days",
    client: "[PLACEHOLDER: FinTech client]",
    industry: "FinTech",
    platform: "SaaS · Web",
    services: ["saas-development", "ai-automation"],
    metric: { value: "[PLACEHOLDER: 92%]", label: "faster loan decisions" },
    summary:
      "Multi-tenant lending platform with document-AI KYC, automated credit rules and real-time dashboards for NBFC partners.",
    art: "fintech",
    year: "[PLACEHOLDER: 2025]",
    duration: "20 weeks",
    challenge: [
      "A lending start-up was underwriting small-business loans with spreadsheets and email. Each application took 3–5 days and credit analysts spent most of their time re-typing bank statements.",
      "To sign NBFC partners, they also needed a secure, white-label platform with audit trails and role-based access.",
    ],
    solution: [
      "We built a multi-tenant SaaS with configurable credit rules, partner branding and full audit logs. Document AI extracts data from bank statements, GST returns and KYC documents.",
      "Low-confidence extractions are routed to a human review queue, so analysts check exceptions instead of every page.",
    ],
    features: [
      "Multi-tenant partner portals",
      "Document AI for KYC & statements",
      "Configurable credit-rule engine",
      "Human-in-the-loop review queue",
      "Audit trail & role-based access",
      "Real-time portfolio dashboards",
    ],
    results: [
      { value: "[PLACEHOLDER: 92%]", label: "faster decisions" },
      { value: "[PLACEHOLDER: 6]", label: "NBFC partners onboarded" },
      { value: "[PLACEHOLDER: 70%]", label: "less manual data entry" },
    ],
    stack: ["Next.js", "Python", "FastAPI", "PostgreSQL", "AWS", "Anthropic"],
    testimonial: {
      quote: "[PLACEHOLDER: Client quote, add only with written approval]",
      name: "[PLACEHOLDER: Name]",
      role: "[PLACEHOLDER: Role, Company]",
    },
  },
  {
    slug: "real-estate-voice-agent",
    title: "An AI voice agent that qualifies every property lead",
    client: "[PLACEHOLDER: Real estate client]",
    industry: "Real Estate",
    platform: "Voice AI · CRM",
    services: ["ai-voice-agents", "ai-automation"],
    metric: { value: "[PLACEHOLDER: 24/7]", label: "lead response in Hindi & English" },
    summary:
      "Bilingual voice agent that calls new leads within 60 seconds, qualifies budget and books site visits directly in the CRM.",
    art: "realestate",
    year: "[PLACEHOLDER: 2026]",
    duration: "5 weeks",
    challenge: [
      "A developer was generating thousands of leads a month from property portals and ads, but sales callbacks took hours, and many leads went cold or were never called at all.",
    ],
    solution: [
      "We deployed a Hindi/English voice agent that calls every new lead within a minute, answers project questions from an approved knowledge base, qualifies budget and timeline, and books site visits straight into the CRM.",
      "Hot leads are transferred live to the sales team with a call summary; every call is transcribed and scored.",
    ],
    features: [
      "Sub-60-second lead callbacks",
      "Natural Hindi, English & Hinglish",
      "Live transfer with call summary",
      "Site-visit booking in CRM",
      "DND & opt-out handling",
      "Call analytics dashboard",
    ],
    results: [
      { value: "[PLACEHOLDER: 100%]", label: "of leads called" },
      { value: "[PLACEHOLDER: 2.4×]", label: "site visits booked" },
      { value: "[PLACEHOLDER: <60s]", label: "first response time" },
    ],
    stack: ["Python", "OpenAI Realtime", "Twilio / Exotel", "HubSpot / Zoho", "PostgreSQL"],
    testimonial: {
      quote: "[PLACEHOLDER: Client quote, add only with written approval]",
      name: "[PLACEHOLDER: Name]",
      role: "[PLACEHOLDER: Role, Company]",
    },
  },
  {
    slug: "d2c-commerce",
    title: "A headless D2C store built for speed and conversions",
    client: "[PLACEHOLDER: E-commerce client]",
    industry: "E-commerce",
    platform: "Web · Headless",
    services: ["website-development", "ai-chatbot-development"],
    metric: { value: "[PLACEHOLDER: +68%]", label: "conversion rate" },
    summary:
      "Next.js storefront with sub-second page loads, an AI shopping assistant and WhatsApp order updates.",
    art: "commerce",
    year: "[PLACEHOLDER: 2026]",
    duration: "8 weeks",
    challenge: [
      "A fast-growing apparel brand's theme-based store took 6+ seconds to load on mobile, and most traffic came from Instagram on 4G. Cart abandonment was high and support was buried in sizing questions.",
    ],
    solution: [
      "We rebuilt the storefront as a headless Next.js site with edge caching, optimised imagery and a one-page checkout with UPI. An AI shopping assistant answers sizing, delivery and returns questions using the brand's own policies.",
      "Order updates and abandoned-cart nudges go out on WhatsApp with consent.",
    ],
    features: [
      "Sub-second product pages",
      "One-page UPI checkout",
      "AI shopping & sizing assistant",
      "WhatsApp order updates",
      "Editable CMS for campaigns",
      "Consent-gated analytics",
    ],
    results: [
      { value: "[PLACEHOLDER: +68%]", label: "conversion rate" },
      { value: "[PLACEHOLDER: 0.9s]", label: "mobile LCP" },
      { value: "[PLACEHOLDER: −35%]", label: "support tickets" },
    ],
    stack: ["Next.js", "Shopify Headless", "Sanity", "Vercel", "OpenAI"],
    testimonial: {
      quote: "[PLACEHOLDER: Client quote, add only with written approval]",
      name: "[PLACEHOLDER: Name]",
      role: "[PLACEHOLDER: Role, Company]",
    },
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
