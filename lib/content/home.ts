/**
 * Home page copy & data. Values tagged [PLACEHOLDER] must be replaced with verified facts.
 */

export const heroWords = ["Software", "Apps", "SaaS", "AI Agents"];

/** [PLACEHOLDER] — replace with real, verifiable figures before launch. */
export const trustStats = [
  { value: 120, suffix: "+", label: "Projects delivered" },
  { value: 80, suffix: "+", label: "Happy clients" },
  { value: 9, suffix: "", label: "Countries served" },
  { value: 6, suffix: "+", label: "Years building" },
];
export const statsArePlaceholders = true;

export const processSteps = [
  {
    title: "Discovery",
    duration: "Week 1",
    body: "We dig into your business, users and goals, then audit what exists, so we're solving the right problem from day one.",
  },
  {
    title: "Strategy",
    duration: "Week 1–2",
    body: "Scope, architecture, tech stack and a fixed, transparent quote, with a milestone plan you can hold us to.",
  },
  {
    title: "UI/UX Design",
    duration: "Week 2–4",
    body: "Wireframes to high-fidelity, clickable prototypes. You test real flows before a line of production code is written.",
  },
  {
    title: "Development & QA",
    duration: "Week 4–12",
    body: "Two-week sprints with live demo builds, code reviews, automated tests and security checks baked into every release.",
  },
  {
    title: "Launch",
    duration: "Week 12+",
    body: "App-store submissions, cloud deployment, analytics and monitoring, plus a zero-drama go-live checklist.",
  },
  {
    title: "Support & Growth",
    duration: "Ongoing",
    body: "SLA-backed maintenance, performance tuning, new features and AI upgrades as your product and users grow.",
  },
];

export const whyPoints = [
  {
    icon: "users",
    title: "A dedicated senior team",
    body: "Your project gets a named product lead, designer and engineers, not a rotating bench.",
  },
  {
    icon: "receipt",
    title: "Transparent fixed quotes",
    body: "Itemised scopes and milestone-based billing. No surprise invoices, ever.",
  },
  {
    icon: "cpu",
    title: "AI-ready architecture",
    body: "Clean data models and APIs designed so adding LLMs, agents and automation later is easy.",
  },
  {
    icon: "shield",
    title: "Secure & DPDP-compliant builds",
    body: "Privacy-by-design, encryption, consent flows and audit trails aligned with India's DPDP Act and GDPR.",
  },
  {
    icon: "lifebuoy",
    title: "Post-launch support",
    body: "Free stabilisation period, then flexible SLA plans that keep your product fast and healthy.",
  },
  {
    icon: "clock",
    title: "On-time delivery",
    body: "Sprint demos every two weeks mean you always know exactly where things stand.",
  },
] as const;

export const engagementModels = [
  {
    name: "Fixed Price",
    best: "Best for well-defined scopes & MVPs",
    points: [
      "Fixed scope, cost and timeline",
      "Milestone-based payments",
      "Ideal for MVPs, websites and v1 products",
    ],
    featured: false,
  },
  {
    name: "Dedicated Team",
    best: "Best for growing products",
    points: [
      "Your own full-time pod of designers & engineers",
      "Monthly billing, scale up or down",
      "Works in your tools, rituals and time zone",
    ],
    featured: true,
  },
  {
    name: "Time & Material",
    best: "Best for evolving requirements",
    points: [
      "Pay for hours actually spent",
      "Maximum flexibility to change direction",
      "Weekly timesheets & transparent reporting",
    ],
    featured: false,
  },
];

export const homeFaqs = [
  {
    q: "How much does it cost to build software, an app or an AI agent?",
    a: "It depends on scope, platforms and integrations. As a guide, websites start from [PLACEHOLDER: ₹XX,XXX], AI chatbots from [PLACEHOLDER: ₹XX,XXX] and custom apps or SaaS products from [PLACEHOLDER: ₹X,XX,XXX]. After a free discovery call we send an itemised, fixed quote, usually within 48 hours.",
  },
  {
    q: "How long will my project take?",
    a: "A marketing website typically takes 3–6 weeks, an AI chatbot or automation 2–6 weeks, and an MVP app or SaaS 8–16 weeks. You'll get a milestone timeline with your quote, and demo builds every two weeks.",
  },
  {
    q: "Which technology should I choose?",
    a: "We recommend a stack based on your goals, budget and team, not trends. Common choices are Next.js and React for web, Flutter or React Native for mobile, Node.js or Python for back-ends, and AWS or Google Cloud for hosting. For AI we work with leading LLM providers and open-source models.",
  },
  {
    q: "Will you sign an NDA? Who owns the code and IP?",
    a: "Yes, we're happy to sign your NDA before you share any details. On full payment, 100% of the source code, designs and intellectual property belong to you. It's written into every contract.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Every project includes a free stabilisation period [PLACEHOLDER: X days] after launch. After that, you can choose a monthly maintenance & growth plan covering updates, monitoring, security patches and new features.",
  },
  {
    q: "What happens after I contact you?",
    a: "We reply within 24 hours to schedule a free 30-minute call. Then we share a short proposal with scope, timeline and a fixed quote. Once approved, we kick off discovery within a week.",
  },
];

export const industries = [
  { icon: "heart", name: "Healthcare", blurb: "Telemedicine, patient apps & clinic automation" },
  { icon: "landmark", name: "FinTech", blurb: "Lending, payments & compliance-ready platforms" },
  { icon: "graduation", name: "EdTech", blurb: "LMS, live classes & AI tutors" },
  { icon: "bag", name: "E-commerce", blurb: "D2C stores, marketplaces & AI shopping assistants" },
  { icon: "building", name: "Real Estate", blurb: "Listings, CRM & AI voice lead qualification" },
  { icon: "truck", name: "Logistics", blurb: "Fleet tracking, dispatch & route optimisation" },
  { icon: "utensils", name: "Hospitality", blurb: "Booking engines, ordering & guest chatbots" },
  { icon: "factory", name: "Manufacturing", blurb: "ERP, IoT dashboards & document AI" },
] as const;

/** [PLACEHOLDER] — sample testimonials. Replace with real, written-approval client quotes. */
export const testimonials = [
  {
    quote:
      "[PLACEHOLDER: Sample testimonial] Cognibrisk took our idea from a napkin sketch to a live app in eleven weeks. Communication was clear, demos were on time and the quality is excellent.",
    name: "[PLACEHOLDER: Client name]",
    role: "[PLACEHOLDER: Founder & CEO]",
    company: "[PLACEHOLDER: Company]",
    rating: 5,
  },
  {
    quote:
      "[PLACEHOLDER: Sample testimonial] Their AI voice agent now handles most of our inbound enquiries and books site visits straight into our CRM. Our sales team finally focuses on closing.",
    name: "[PLACEHOLDER: Client name]",
    role: "[PLACEHOLDER: Head of Sales]",
    company: "[PLACEHOLDER: Company]",
    rating: 5,
  },
  {
    quote:
      "[PLACEHOLDER: Sample testimonial] Transparent pricing, no surprises, and a team that genuinely cares about the business outcome, not just shipping tickets.",
    name: "[PLACEHOLDER: Client name]",
    role: "[PLACEHOLDER: Product Director]",
    company: "[PLACEHOLDER: Company]",
    rating: 5,
  },
];
