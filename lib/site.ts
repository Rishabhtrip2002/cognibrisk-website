/**
 * Single source of truth for company facts, navigation and services.
 * Every value wrapped in [PLACEHOLDER: …] must be replaced with real, verified data before launch.
 */

export const site = {
  name: "Cognibrisk Technologies",
  shortName: "Cognibrisk",
  tagline: "AI-first product engineering studio",
  description:
    "Cognibrisk Technologies builds custom software, mobile apps, SaaS platforms and AI agents — chatbots, voice agents and automations — for ambitious businesses in India and worldwide.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.cognibrisk.com",
  locale: "en-IN",
  email: "official@cognibrisk.com",
  phone: "+91 7887888436",
  phoneHref: "tel:+917887888436",
  phones: [
    { label: "+91 7887888436", href: "tel:+917887888436" },
    { label: "+91 9834856749", href: "tel:+919834856749" },
    { label: "+91 7517913795", href: "tel:+917517913795" },
  ],
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "917887888436",
  replyPromise: "We reply within 24 hours",
  legal: {
    legalName: "Cognibrisk Technologies",
    cin: "[PLACEHOLDER: CIN U00000XX0000PTC000000]",
    gstin: "[PLACEHOLDER: GSTIN 00XXXXX0000X0XX]",
    registeredOffice:
      "Plot No. 27, Vaishnomata Society, Near Gajanan Maharaj Mandir, Wadi, Nagpur - 440023",
    jurisdictionCity: "Nagpur",
    grievanceOfficer: {
      name: "Rishabh Tripathi",
      email: "official@cognibrisk.com",
    },
  },
  social: {
    linkedin: "https://www.linkedin.com/company/cognibrisk",
    instagram: "https://www.instagram.com/cognibrisk",
    x: "https://x.com/cognibrisk",
    youtube: "https://www.youtube.com/@cognibrisk",
    clutch: "https://clutch.co/profile/cognibrisk",
    goodfirms: "https://www.goodfirms.co/company/cognibrisk",
  },
} as const;

export type ServiceGroup = "build" | "mobile" | "ai";

export type Service = {
  slug: string;
  title: string;
  short: string;
  tagline: string;
  group: ServiceGroup;
  icon: "code" | "globe" | "layers" | "smartphone" | "workflow" | "message" | "mic";
  tags: string[];
  startingFrom: string;
};

export const services: Service[] = [
  {
    slug: "custom-software-development",
    title: "Customised Software Development",
    short: "Custom Software",
    tagline: "Software shaped around how your business actually works.",
    group: "build",
    icon: "code",
    tags: ["ERP & CRM", "Internal tools", "Integrations", "Cloud-native"],
    startingFrom: "[PLACEHOLDER: ₹X,XX,XXX]",
  },
  {
    slug: "website-development",
    title: "Website Development",
    short: "Websites",
    tagline: "Fast, animated, conversion-first websites that rank.",
    group: "build",
    icon: "globe",
    tags: ["Next.js", "Headless CMS", "SEO & AEO", "E-commerce"],
    startingFrom: "[PLACEHOLDER: ₹XX,XXX]",
  },
  {
    slug: "saas-development",
    title: "SaaS Development",
    short: "SaaS Platforms",
    tagline: "Multi-tenant products engineered to scale from day one.",
    group: "build",
    icon: "layers",
    tags: ["MVP to scale", "Billing & auth", "Multi-tenant", "Analytics"],
    startingFrom: "[PLACEHOLDER: ₹X,XX,XXX]",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    short: "Mobile Apps",
    tagline: "Native-feel iOS & Android apps people keep on their home screen.",
    group: "mobile",
    icon: "smartphone",
    tags: ["iOS", "Android", "Flutter", "React Native"],
    startingFrom: "[PLACEHOLDER: ₹X,XX,XXX]",
  },
  {
    slug: "ai-automation",
    title: "AI Automations",
    short: "AI Automations",
    tagline: "Hand repetitive work to reliable AI workflows.",
    group: "ai",
    icon: "workflow",
    tags: ["Workflow AI", "Document AI", "CRM sync", "n8n & custom"],
    startingFrom: "[PLACEHOLDER: ₹XX,XXX]",
  },
  {
    slug: "ai-chatbot-development",
    title: "AI Chatbots",
    short: "AI Chatbots",
    tagline: "Chatbots trained on your knowledge that answer, qualify and convert.",
    group: "ai",
    icon: "message",
    tags: ["RAG", "WhatsApp", "Website widget", "Lead capture"],
    startingFrom: "[PLACEHOLDER: ₹XX,XXX]",
  },
  {
    slug: "ai-voice-agents",
    title: "AI Voice Agents",
    short: "AI Voice Agents",
    tagline: "Human-sounding agents that pick up every call, 24/7.",
    group: "ai",
    icon: "mic",
    tags: ["Inbound & outbound", "Hindi + English", "CRM booking", "Call analytics"],
    startingFrom: "[PLACEHOLDER: ₹XX,XXX]",
  },
];

export const serviceGroups: { id: ServiceGroup; label: string; blurb: string }[] = [
  { id: "build", label: "Build", blurb: "Software, web & SaaS products" },
  { id: "mobile", label: "Mobile", blurb: "iOS, Android & cross-platform" },
  { id: "ai", label: "AI & Automation", blurb: "Agents that work around the clock" },
];

export type NavLink = { label: string; href: string };

export const mainNav: (NavLink | { label: string; children: NavLink[] })[] = [
  { label: "Work", href: "/work" },
  { label: "Industries", href: "/industries" },
  { label: "About", href: "/about" },
  {
    label: "Resources",
    children: [
      { label: "Blog", href: "/blog" },
      { label: "Pricing", href: "/pricing" },
      { label: "FAQ", href: "/faq" },
      { label: "Careers", href: "/careers" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  company: [
    { label: "About", href: "/about" },
    { label: "Work", href: "/work" },
    { label: "Industries", href: "/industries" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  resources: [
    { label: "Blog", href: "/blog" },
    { label: "Pricing", href: "/pricing" },
    { label: "FAQ", href: "/faq" },
    { label: "Get a Quote", href: "/get-a-quote" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/legal/privacy-policy" },
    { label: "Cookie Policy", href: "/legal/cookie-policy" },
    { label: "Terms & Conditions", href: "/legal/terms" },
    { label: "Refund & Cancellation", href: "/legal/refund-policy" },
    { label: "Disclaimer", href: "/legal/disclaimer" },
    { label: "Grievance Redressal", href: "/legal/grievance-redressal" },
    { label: "Accessibility", href: "/legal/accessibility" },
    { label: "Security", href: "/legal/security" },
  ],
} satisfies Record<string, NavLink[]>;
