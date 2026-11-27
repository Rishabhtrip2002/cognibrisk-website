import { industries as base } from "@/lib/content/home";

type Detail = { challenge: string; solutions: string[]; services: string[] };

const details: Record<string, Detail> = {
  Healthcare: {
    challenge: "Long queues, missed appointments and paperwork pull clinicians away from patients.",
    solutions: [
      "Telemedicine & patient apps",
      "Clinic & hospital management systems",
      "AI appointment desks and triage chatbots",
    ],
    services: ["mobile-app-development", "custom-software-development", "ai-voice-agents"],
  },
  FinTech: {
    challenge: "Manual underwriting, KYC friction and compliance overhead slow down growth.",
    solutions: [
      "Lending & collections SaaS",
      "Document-AI for KYC and statements",
      "Secure investing & wallet apps",
    ],
    services: ["saas-development", "ai-automation", "mobile-app-development"],
  },
  EdTech: {
    challenge: "Learners expect engaging, personalised experiences on any device.",
    solutions: [
      "LMS and live-class platforms",
      "AI tutors and admissions counsellors",
      "Assessment & analytics dashboards",
    ],
    services: ["saas-development", "ai-chatbot-development", "mobile-app-development"],
  },
  "E-commerce": {
    challenge: "Slow stores and unanswered questions quietly kill conversions.",
    solutions: [
      "Headless storefronts",
      "AI shopping assistants",
      "Order, returns & inventory automation",
    ],
    services: ["website-development", "ai-chatbot-development", "ai-automation"],
  },
  "Real Estate": {
    challenge: "Thousands of leads, but slow follow-up and scattered inventory data.",
    solutions: [
      "AI voice lead qualification",
      "Sales & inventory CRM",
      "Immersive project microsites",
    ],
    services: ["ai-voice-agents", "custom-software-development", "website-development"],
  },
  Logistics: {
    challenge: "Visibility gaps between warehouse, fleet and customer cost money every day.",
    solutions: [
      "Fleet & dispatch consoles",
      "Driver apps with offline mode",
      "Invoice reconciliation automation",
    ],
    services: ["custom-software-development", "mobile-app-development", "ai-automation"],
  },
  Hospitality: {
    challenge: "Guests expect instant answers and frictionless booking, around the clock.",
    solutions: [
      "Booking engines & ordering apps",
      "WhatsApp guest concierge",
      "AI reservation lines",
    ],
    services: ["website-development", "ai-chatbot-development", "ai-voice-agents"],
  },
  Manufacturing: {
    challenge: "Legacy systems and spreadsheets hide what's happening on the shop floor.",
    solutions: [
      "Production & inventory ERP",
      "IoT and OEE dashboards",
      "Document AI for POs and invoices",
    ],
    services: ["custom-software-development", "saas-development", "ai-automation"],
  },
};

export const industryDetails = base.map((b) => ({ ...b, ...details[b.name]! }));
