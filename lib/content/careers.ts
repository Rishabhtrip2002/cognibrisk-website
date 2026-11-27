/**
 * Open roles. [PLACEHOLDER]: these are sample roles. Only list genuinely open positions.
 * JobPosting structured data is emitted only when NEXT_PUBLIC_PUBLISH_JOBS=true, so placeholder
 * roles never reach Google for Jobs.
 */
export type Role = {
  slug: string;
  title: (typeof import("@/lib/forms/schemas").roles)[number];
  team: string;
  location: string;
  type: "Full-time" | "Contract" | "Internship";
  experience: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  datePosted: string;
  salary?: { min: number; max: number; currency: "INR" };
};

export const roles: Role[] = [
  {
    slug: "frontend-engineer",
    title: "Frontend Engineer (React/Next.js)",
    team: "Engineering",
    location: "[PLACEHOLDER: City] / Hybrid",
    type: "Full-time",
    experience: "2–5 years",
    summary: "Build fast, beautifully animated web products for clients across India and abroad.",
    responsibilities: [
      "Ship production features in Next.js, React and TypeScript",
      "Turn Figma designs into accessible, pixel-perfect, animated interfaces",
      "Own performance: Core Web Vitals, bundle size, rendering strategy",
      "Review code and mentor junior engineers",
    ],
    requirements: [
      "Strong React + TypeScript fundamentals",
      "Experience with Next.js App Router and Tailwind CSS",
      "An eye for motion and detail (GSAP / Framer Motion a plus)",
      "Working knowledge of accessibility (WCAG 2.1)",
    ],
    datePosted: "2026-11-01",
  },
  {
    slug: "flutter-developer",
    title: "Flutter Developer",
    team: "Mobile",
    location: "[PLACEHOLDER: City] / Hybrid",
    type: "Full-time",
    experience: "2–4 years",
    summary: "Craft cross-platform apps that feel native on both iOS and Android.",
    responsibilities: [
      "Build and release Flutter apps to the App Store and Play Store",
      "Integrate REST/GraphQL APIs, payments and push notifications",
      "Write widget and integration tests; profile performance",
      "Collaborate closely with designers and backend engineers",
    ],
    requirements: [
      "2+ shipped Flutter apps (links appreciated)",
      "State management (Riverpod / Bloc) and clean architecture",
      "Familiarity with native modules (Swift / Kotlin) is a plus",
      "Comfort with CI/CD for mobile (Fastlane / Codemagic)",
    ],
    datePosted: "2026-11-01",
  },
  {
    slug: "ai-ml-engineer",
    title: "AI/ML Engineer",
    team: "AI",
    location: "Remote (India)",
    type: "Full-time",
    experience: "3–6 years",
    summary:
      "Design reliable LLM agents, voice bots and automations that clients trust in production.",
    responsibilities: [
      "Build RAG pipelines, tool-using agents and evaluation harnesses",
      "Ship low-latency voice agents with STT/TTS and telephony",
      "Measure accuracy, cost and latency; add guardrails",
      "Translate business workflows into robust automations",
    ],
    requirements: [
      "Strong Python; production experience with LLM APIs",
      "Vector databases, prompt design and evals",
      "Understanding of data privacy and PII handling",
      "Bonus: speech, Hindi/Indic NLP, or n8n / workflow tooling",
    ],
    datePosted: "2026-11-01",
  },
  {
    slug: "ui-ux-designer",
    title: "UI/UX Designer",
    team: "Design",
    location: "[PLACEHOLDER: City] / Hybrid",
    type: "Full-time",
    experience: "2–5 years",
    summary: "Design premium web and app experiences, from research to polished, animated UI.",
    responsibilities: [
      "Run discovery workshops and user interviews",
      "Create wireframes, prototypes and design systems in Figma",
      "Define motion and micro-interaction specs with engineers",
      "Champion accessibility and clarity in every screen",
    ],
    requirements: [
      "A portfolio showing web and mobile product work",
      "Strong typography, layout and visual craft",
      "Prototyping and motion design skills",
      "Clear communication with clients and developers",
    ],
    datePosted: "2026-11-01",
  },
];

export const perks = [
  {
    title: "Senior mentors",
    body: "Pair with experienced engineers and designers on real client work from week one.",
  },
  { title: "Learning budget", body: "[PLACEHOLDER: ₹X/yr] for courses, books and conferences." },
  { title: "Hybrid & flexible", body: "Flexible hours, hybrid or remote depending on the role." },
  {
    title: "Health cover",
    body: "[PLACEHOLDER: Health insurance details] for you and your family.",
  },
  {
    title: "Ship meaningful work",
    body: "Products used by real businesses, with no endless internal decks.",
  },
  {
    title: "Modern stack",
    body: "Next.js, Flutter, LLMs, voice AI: the tools you actually want to use.",
  },
];
