import { z } from "zod";
import { services } from "@/lib/site";

/** Policy version stamped on every form-consent record. Bump when the Privacy Policy changes. */
export const PRIVACY_POLICY_VERSION = "1.0 (2026-11-01)";

const serviceSlugs = services.map((s) => s.slug) as [string, ...string[]];

const name = z.string().trim().min(2, "Please enter your name.").max(80);
const email = z.email("Please enter a valid email address.").max(254);
const phone = z
  .string()
  .trim()
  .max(20)
  .regex(/^[+()\d\s-]{0,20}$/, "Please enter a valid phone number.")
  .optional()
  .or(z.literal(""));
const optionalText = (max: number) => z.string().trim().max(max).optional().or(z.literal(""));

/** DPDP-aligned consent block shared by every form. */
export const consentFields = {
  consent: z.literal(true, { error: "Please confirm you agree so we can process your request." }),
  ageConfirmed: z.literal(true, { error: "Please confirm you are 18 or older." }),
  marketingOptIn: z.boolean().optional(),
  /** honeypot: must stay empty */
  website: z.string().max(0).optional(),
  turnstileToken: z.string().optional(),
};

export const contactSchema = z.object({
  name,
  email,
  phone,
  company: optionalText(120),
  service: z
    .enum([...serviceSlugs, "other"])
    .optional()
    .or(z.literal("")),
  message: z.string().trim().min(10, "Please tell us a little more (10+ characters).").max(3000),
  ...consentFields,
});
export type ContactInput = z.infer<typeof contactSchema>;

export const budgets = [
  "Under ₹2 lakh",
  "₹2–5 lakh",
  "₹5–15 lakh",
  "₹15–40 lakh",
  "₹40 lakh+",
  "Not sure yet",
] as const;
export const timelines = [
  "ASAP (under 1 month)",
  "1–3 months",
  "3–6 months",
  "6+ months",
  "Flexible",
] as const;
export const models = ["Fixed Price", "Dedicated Team", "Time & Material", "Not sure"] as const;

export const quoteSchema = z.object({
  services: z.array(z.enum(serviceSlugs)).min(1, "Pick at least one service."),
  budget: z.enum(budgets, { error: "Please choose a budget range." }),
  timeline: z.enum(timelines, { error: "Please choose a timeline." }),
  model: z.enum(models).nullish(),
  summary: z
    .string()
    .trim()
    .min(20, "A couple of sentences helps us quote accurately (20+ characters).")
    .max(4000),
  stage: z.enum(["Idea", "Designs ready", "Existing product", "Rebuild / migration"]).nullish(),
  name,
  email,
  phone,
  company: optionalText(120),
  country: optionalText(60),
  ...consentFields,
});
export type QuoteInput = z.infer<typeof quoteSchema>;

export const roles = [
  "Frontend Engineer (React/Next.js)",
  "Flutter Developer",
  "AI/ML Engineer",
  "UI/UX Designer",
  "General application",
] as const;

export const careersSchema = z.object({
  role: z.enum(roles, { error: "Please choose a role." }),
  name,
  email,
  phone,
  linkedin: z.url("Please enter a valid URL.").max(300).optional().or(z.literal("")),
  portfolio: z.url("Please enter a valid URL.").max(300).optional().or(z.literal("")),
  experience: z.enum(["0–1 years", "1–3 years", "3–5 years", "5–8 years", "8+ years"], {
    error: "Please choose your experience.",
  }),
  notice: z.enum(["Immediate", "15 days", "30 days", "60 days", "90 days"], {
    error: "Please choose your notice period.",
  }),
  message: optionalText(2000),
  ...consentFields,
});
export type CareersInput = z.infer<typeof careersSchema>;

export const RESUME_MAX_BYTES = 5 * 1024 * 1024;
export const RESUME_TYPES = {
  "application/pdf": "pdf",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
} as const;

export const requestTypes = [
  { value: "access", label: "Access: get a summary of my personal data" },
  { value: "correction", label: "Correction / completion / update of my data" },
  { value: "erasure", label: "Erasure: delete my personal data" },
  { value: "withdraw", label: "Withdraw consent (e.g. marketing, analytics)" },
  { value: "nominate", label: "Nominate someone to exercise my rights" },
  { value: "grievance", label: "Raise a grievance / complaint" },
] as const;

export const dataRequestSchema = z.object({
  requestType: z.enum(requestTypes.map((r) => r.value) as [string, ...string[]], {
    error: "Please choose a request type.",
  }),
  relationship: z.enum(
    ["Myself", "Nominee", "Parent / lawful guardian", "Authorised representative"],
    { error: "Please tell us who you are making this request for." },
  ),
  name,
  email,
  phone,
  details: z.string().trim().min(10, "Please describe your request (10+ characters).").max(3000),
  consent: z.literal(true, { error: "We need your consent to process this request." }),
  website: z.string().max(0).optional(),
  turnstileToken: z.string().optional(),
});
export type DataRequestInput = z.infer<typeof dataRequestSchema>;
