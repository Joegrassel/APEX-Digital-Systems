export const SITE = {
  name: "Lumen",
  tagline: "Product analytics, finally clear",
  urlHash: {
    product: "product",
    features: "features",
    pricing: "pricing",
    customers: "customers",
    signup: "signup",
  },
} as const;

export const NAV_LINKS = [
  { href: "#product", label: "Product" },
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#customers", label: "Customers" },
] as const;

export const LOGOS = ["Northwind", "Kindred", "Helix", "Cove", "Paloma", "Fable"] as const;

export const FEATURES = [
  {
    title: "Session stories",
    body: "Watch a user journey as a narrative, not a heatmap graveyard. Every click, pause, and drop-off in one timeline.",
    icon: "eye",
  },
  {
    title: "Funnels that explain themselves",
    body: "Lumen writes the brief: where people stall, which cohorts convert, and which release moved the number.",
    icon: "funnel",
  },
  {
    title: "Private by default",
    body: "No cookies. No fingerprinting. First-party events with EU residency if you need it. Legal actually says yes.",
    icon: "shield",
  },
  {
    title: "Live, not sampled",
    body: "Dashboards stay fast at tens of millions of events. You see today, not last Tuesday’s batch job.",
    icon: "zap",
  },
  {
    title: "Alerts that earn the ping",
    body: "Slack and email only when activation, retention, or a release actually moves. Silence is a feature.",
    icon: "bell",
  },
  {
    title: "SQL when you need it",
    body: "The UI is enough for most questions. Warehouse sync and SQL for the ones that aren’t.",
    icon: "database",
  },
] as const;

export const STEPS = [
  {
    n: "01",
    title: "Drop in one snippet",
    body: "A first-party script or SDK. Events start landing in under two minutes — no tag manager archaeology.",
  },
  {
    n: "02",
    title: "Name the moments that matter",
    body: "Mark signup, activate, subscribe. Lumen builds the story around those beats automatically.",
  },
  {
    n: "03",
    title: "Ship with evidence",
    body: "Share a session, a funnel, or a brief. Product, design, and growth finally look at the same picture.",
  },
] as const;

export const PLANS = [
  {
    id: "starter",
    name: "Starter",
    blurb: "For side projects and early tests.",
    monthly: 0,
    annual: 0,
    cta: "Start free",
    featured: false,
    features: [
      "10k events / month",
      "7-day session replay",
      "3 funnels",
      "Community support",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    blurb: "For teams shipping every week.",
    monthly: 49,
    annual: 39,
    cta: "Start 14-day trial",
    featured: true,
    features: [
      "1M events / month",
      "90-day session replay",
      "Unlimited funnels",
      "Slack alerts",
      "SSO (Google)",
      "Priority support",
    ],
  },
  {
    id: "scale",
    name: "Scale",
    blurb: "For products with real volume.",
    monthly: 149,
    annual: 119,
    cta: "Talk to us",
    featured: false,
    features: [
      "10M events / month",
      "1-year session replay",
      "Warehouse sync",
      "EU data residency",
      "SAML SSO",
      "Named success manager",
    ],
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "We replaced Mixpanel and a part-time analyst. Lumen paid for itself in the first week — the briefs write themselves.",
    name: "Amina Okonkwo",
    role: "Head of Product, Kindred",
    initials: "AO",
  },
  {
    quote:
      "The first analytics tool our designers actually open. Session stories beat another dashboard they ignore.",
    name: "Jonah Ellison",
    role: "Design lead, Cove",
    initials: "JE",
  },
  {
    quote:
      "Activation jumped 18% after we watched where people stalled. We had the data. We just couldn’t see it.",
    name: "Priya Raman",
    role: "Founder, Paloma",
    initials: "PR",
  },
] as const;

export const FAQS = [
  {
    q: "Do you use cookies or fingerprinting?",
    a: "No. Lumen is first-party and cookieless. We never stitch identities across sites, and you can run fully anonymous if you want.",
  },
  {
    q: "How is this different from Mixpanel or Amplitude?",
    a: "Those tools are warehouses with charts. Lumen is a narrative: session stories, self-writing funnels, and alerts that only fire when something actually moved. Most teams set it up in an afternoon.",
  },
  {
    q: "Is there a free plan?",
    a: "Yes. Starter is free up to 10k events a month — enough to instrument a real product and see if the story is useful.",
  },
  {
    q: "Can we keep data in the EU?",
    a: "Scale plans include EU residency. Growth can add it as an add-on. We never train models on your events.",
  },
  {
    q: "What happens if we go over our event cap?",
    a: "We never drop events silently. You’ll get a warning at 80%, then we pause ingest until you upgrade or the month resets. You choose.",
  },
] as const;
