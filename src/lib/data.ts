import {
  Megaphone,
  Clapperboard,
  TrendingUp,
  PenTool,
  Globe,
  Zap,
  Radar,
  Send,
  Activity,
  LayoutTemplate,
  type LucideIcon,
} from "lucide-react";

/* ── Products (VAKIN's own marketing product suite) ─────────── */

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  stage: string; // where it sits in the marketing funnel
  features: string[];
};

export const products: Product[] = [
  {
    slug: "pulse-prospect",
    name: "Pulse Prospect",
    tagline: "Finds the leads worth chasing.",
    description:
      "Pulse Prospect scans your market, scores every lead against your real ideal customer profile, and hands you a ranked list instead of a raw export. Less scrolling through spreadsheets, more time on the leads that actually close.",
    icon: Radar,
    stage: "Find",
    features: ["Ideal customer profile scoring", "Live market scanning", "Ranked lead lists", "CRM sync"],
  },
  {
    slug: "outreach-node",
    name: "Outreach Node",
    tagline: "Sends the message, at the right moment.",
    description:
      "Outreach Node runs multi channel sequences across email, LinkedIn, and SMS on autopilot, adjusting timing and tone per reply. Set the sequence once; it handles the follow ups so your team can handle the conversations.",
    icon: Send,
    stage: "Reach",
    features: ["Multi channel sequencing", "Reply detection", "Send time optimization", "Human handoff on interest"],
  },
  {
    slug: "funnel-forge",
    name: "Funnel Forge",
    tagline: "Builds the page that turns a click into a lead.",
    description:
      "Funnel Forge is a landing page builder made for campaigns, not portfolios: pick a conversion pattern, drop in your copy, and ship a page built to capture the click you just paid for.",
    icon: LayoutTemplate,
    stage: "Convert",
    features: ["Conversion focused templates", "Built in analytics", "A/B testing", "Live in under an hour"],
  },
  {
    slug: "signal-loop",
    name: "Signal Loop",
    tagline: "Shows you what actually worked.",
    description:
      "Signal Loop pulls every campaign, channel, and touchpoint into one readable dashboard, so the next campaign gets built on evidence instead of guesses. No more exporting five tools into one spreadsheet just to answer 'did that work.'",
    icon: Activity,
    stage: "Learn",
    features: ["Cross channel attribution", "Plain language reporting", "Weekly digest", "Export anywhere"],
  },
];

/* ── Services ──────────────────────────────────────────────── */

export type Service = {
  slug: string;
  title: string;
  blurb: string;
  icon: LucideIcon;
  deliverables: string[];
  timeline: string;
  from: number | null; // null = custom pricing
  featured?: boolean;
};

export const services: Service[] = [
  {
    slug: "campaigns",
    title: "Campaigns, end to end",
    blurb: "Brief, concept, content, launch, iterate. One team owns the whole loop.",
    icon: Megaphone,
    deliverables: ["Campaign strategy + concept", "All creative assets", "Launch + channel setup", "Weekly iteration reports"],
    timeline: "First concepts in 72h, launch within 2 weeks",
    from: 990,
    featured: true,
  },
  {
    slug: "content-social",
    title: "Content & Social",
    blurb: "Calendars, posts, edits that stop thumbs.",
    icon: Clapperboard,
    deliverables: ["Monthly content calendar", "12–20 posts per month", "Short-form video edits", "Community replies playbook"],
    timeline: "Rolling monthly",
    from: 690,
  },
  {
    slug: "performance-ads",
    title: "Performance Ads",
    blurb: "Paid that pays for itself.",
    icon: TrendingUp,
    deliverables: ["Ad account setup + tracking", "Creative testing matrix", "Weekly optimization", "Readable reporting"],
    timeline: "Live within 1 week",
    from: 590,
  },
  {
    slug: "brand-design",
    title: "Brand & Design",
    blurb: "Identity, decks, assets.",
    icon: PenTool,
    deliverables: ["Logo + identity system", "Brand guidelines", "Pitch/sales decks", "Asset templates"],
    timeline: "2–3 weeks",
    from: 790,
  },
  {
    slug: "web-landing",
    title: "Web & Landing pages",
    blurb: "Pages that convert, built fast.",
    icon: Globe,
    deliverables: ["Landing page design + build", "Copywriting included", "Analytics + event tracking", "Speed + SEO pass"],
    timeline: "First version in 1 week",
    from: 890,
  },
  {
    slug: "on-demand",
    title: "On-demand execution",
    blurb: "A brief in, work out. Our team takes your lead and runs.",
    icon: Zap,
    deliverables: ["Dedicated point of contact", "48h turnaround on briefs", "Any channel, one invoice", "Cancel anytime"],
    timeline: "Ongoing",
    from: null,
  },
];

/* ── Process steps ─────────────────────────────────────────── */

export type Step = { number: string; title: string; body: string };

export const brandSteps: Step[] = [
  { number: "01", title: "Tell us the goal", body: "A 20-minute call. We listen more than we talk." },
  { number: "02", title: "Get the plan", body: "Scope, price, timeline in 48h. No 40-page deck." },
  { number: "03", title: "We build & launch", body: "You review, we ship. First output within the week." },
  { number: "04", title: "Watch the numbers", body: "Reporting that's readable. Double down on what works." },
];

export const memberSteps: Step[] = [
  { number: "01", title: "Join the list", body: "One email. That's the whole signup." },
  { number: "02", title: "Get the drops", body: "Curated launches, early access. Never spam." },
  { number: "03", title: "Back what's good", body: "Your attention decides what wins." },
];

/* ── FAQ ───────────────────────────────────────────────────── */

export type Faq = { q: string; a: string; audience: "brand" | "member" | "both" };

export const faqs: Faq[] = [
  {
    q: "What exactly does VAKIN do?",
    a: "VAKIN is a marketing platform with a real team behind it. Brands bring a product and a goal, and we plan, build, and run the marketing: campaigns, content, ads, design, landing pages. You get in-house speed without hiring in-house.",
    audience: "both",
  },
  {
    q: "How fast is \"fast\"?",
    a: "First concepts within 72 hours of the kickoff call. A full plan with scope, price, and timeline within 48 hours. Most first campaigns launch inside two weeks. We're students, and speed is our home turf.",
    audience: "brand",
  },
  {
    q: "What does it cost?",
    a: "Sprints start at $490 and monthly engines at $1,490. Every scope gets a fixed price upfront: no hourly billing, no surprise line items. If the plan doesn't fit your budget, we'll say so on the call and shrink the scope, not the quality.",
    audience: "brand",
  },
  {
    q: "Who's behind VAKIN?",
    a: "Student founders. We're young, hungry, and allergic to mediocre work. The work speaks; judge it. Every project gets founder-level attention because the founders are the team.",
    audience: "both",
  },
  {
    q: "Do you lock me into a retainer?",
    a: "No. Sprints are one-off. Monthly plans cancel anytime with 14 days' notice. We'd rather earn next month than contract it.",
    audience: "brand",
  },
  {
    q: "What is The Drop?",
    a: "The Drop is VAKIN's member side: a curated feed of the products we help launch. Members get early access and founding deals, no spam, no clutter. It's free for members, always.",
    audience: "member",
  },
  {
    q: "Can you handle my industry?",
    a: "Probably. The mechanics of attention (positioning, creative, distribution) transfer across industries. If we genuinely can't help, we'll tell you on the first call and point you somewhere better. That's cheaper for both of us.",
    audience: "brand",
  },
];

/* ── The Drop (sample cards until real drops exist) ────────── */

export type Drop = { title: string; blurb: string; tone: "yellow" | "ink" | "paper" };

export const sampleDrops: Drop[] = [
  { title: "Aurora Sleep", blurb: "Smart sleep tracking, minus the subscription.", tone: "ink" },
  { title: "Plot Coffee", blurb: "Single-origin, student-priced.", tone: "paper" },
  { title: "Kitely", blurb: "The portfolio builder that takes 10 minutes.", tone: "paper" },
  { title: "Nordwind", blurb: "Weather-proof backpacks, crowd-designed.", tone: "ink" },
  { title: "Halftone", blurb: "Print-on-demand posters from local artists.", tone: "paper" },
];

/* ── Case studies (SAMPLE templates until real work ships) ─── */

export type CaseStudy = {
  slug: string;
  client: string;
  headline: string;
  category: string;
  sample: boolean;
  year: string;
  challenge: string;
  approach: string[];
  stats: { value: string; label: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "sample-launch-campaign",
    client: "Sample Client",
    headline: "+212% reach in 30 days",
    category: "Campaign",
    sample: true,
    year: "2026",
    challenge:
      "This is a SAMPLE case study showing the template. A great product launching into a crowded feed with zero existing audience and a founder doing marketing at midnight.",
    approach: [
      "Positioned around the one claim competitors couldn't copy",
      "Built a 30-day content engine: 16 posts, 4 short-form edits",
      "Launched with a founding-users offer and a single landing page",
    ],
    stats: [
      { value: "+212%", label: "Reach in 30 days" },
      { value: "6 days", label: "Brief to launch" },
      { value: "3.1%", label: "Landing conversion" },
    ],
  },
  {
    slug: "sample-brand-sprint",
    client: "Sample Client",
    headline: "A brand in one week",
    category: "Brand & Design",
    sample: true,
    year: "2026",
    challenge:
      "This is a SAMPLE case study showing the template. A pre-launch startup with a pitch next Friday and a logo made in a slideshow tool.",
    approach: [
      "One-week identity sprint: logo, type, color, voice",
      "Rebuilt the deck around one sharp narrative",
      "Shipped brand guidelines the team actually uses",
    ],
    stats: [
      { value: "7 days", label: "Full identity" },
      { value: "1", label: "Deck that closed the room" },
      { value: "100%", label: "Assets delivered on time" },
    ],
  },
];

/* ── The Lab (founders' open-source & shipped systems) ─────── */

export type LabProject = {
  name: string;
  owner: "mughees" | "mannan";
  tagline: string;
  description: string;
  stack: string[];
  github: string;
  live?: string;
  fromScratch?: boolean;
};

export const labProjects: LabProject[] = [
  {
    name: "Aetheris",
    owner: "mughees",
    tagline: "Autonomous research, with receipts.",
    description:
      "A LangGraph multi-agent pipeline that turns one question into a cited intelligence report: a query analyzer that asks for clarification, three parallel literature searches, a fact-check validator with confidence scoring, and a drafting engine, all streamed live over SSE.",
    stack: ["LangGraph", "FastAPI", "Tavily", "OpenRouter", "Vercel"],
    github: "https://github.com/MugheesTayyab",
  },
  {
    name: "MatteMind",
    owner: "mughees",
    tagline: "A language model with zero frameworks.",
    description:
      "A character-level transformer built entirely in Python and NumPy. Self-attention, backpropagation, and the Adam optimizer, derived and written by hand, with a 60× training speedup from vectorized batching. Deployed with a live text-generation dashboard.",
    stack: ["Python", "NumPy", "Transformers"],
    github: "https://github.com/MugheesTayyab/character-text-generator",
    live: "https://mattemind.vercel.app/",
    fromScratch: true,
  },
  {
    name: "AgentEval",
    owner: "mughees",
    tagline: "Code agents that grade themselves.",
    description:
      "A self-healing code agent that executes inside Docker sandbox isolation and passes its own output through an LLM-as-Judge evaluation layer. It catches, scores, and retries before a human ever sees the failure.",
    stack: ["Python", "Docker", "LLM-as-Judge"],
    github: "https://github.com/MugheesTayyab",
  },
  {
    name: "Nucleus",
    owner: "mughees",
    tagline: "A learning platform that adapts to you.",
    description:
      "An adaptive LMS using item-response-theory diagnostics across 8 skill dimensions to generate personal learning plans, plus a Job-Fit engine that maps what you know to the roles that want it.",
    stack: ["IRT diagnostics", "AI planning", "Full-stack"],
    github: "https://github.com/MugheesTayyab",
  },
  {
    name: "CityMind",
    owner: "mughees",
    tagline: "A city that thinks for itself.",
    description:
      "A full-stack AI city simulator: constraint-satisfaction zoning, a genetic-algorithm road network verified with hand-written Ford-Fulkerson max flow, simulated-annealing ambulance dispatch, live A* re-routing, and a from-scratch random-forest crime predictor.",
    stack: ["Python", "CSP", "Genetic algorithms", "A*"],
    github: "https://github.com/MugheesTayyab",
    fromScratch: true,
  },
  {
    name: "LeadCraft",
    owner: "mannan",
    tagline: "Lead generation on autopilot.",
    description:
      "Scrapes business listings by type and location, deep-crawls each website for emails, phones, and key staff, enriches and dedupes everything into a live Sheets CRM, then runs throttled cold-email campaigns, all fully asynchronous.",
    stack: ["FastAPI", "Celery", "Redis", "Google Sheets"],
    github: "https://github.com/abdulmannan-05",
  },
  {
    name: "AI Appointment Assistant",
    owner: "mannan",
    tagline: "Scheduling that reads plain English.",
    description:
      "A Slack-native scheduler: Gemini parses the request, availability rules live in Sheets, and one Confirm click creates the calendar event and emails both sides. Built in Make.com first, then rebuilt from scratch in Python to own every failure mode.",
    stack: ["Python", "Gemini", "Slack API", "Make.com"],
    github: "https://github.com/abdulmannan-05/AI-Appointment-Assistant",
  },
  {
    name: "WhatsApp Storefront Bot",
    owner: "mannan",
    tagline: "A shop assistant that never sleeps.",
    description:
      "A WhatsApp chatbot for a real storefront: reads a live FAQ from Google Sheets, answers like a person via Gemini, and escalates to a human by email the moment a customer asks for one.",
    stack: ["Make.com", "Gemini", "WhatsApp"],
    github: "https://github.com/abdulmannan-05",
  },
  {
    name: "Buzz Bombers",
    owner: "mannan",
    tagline: "Proof we were always builders.",
    description:
      "The 1983 arcade classic rebuilt in C++ and SFML: game loop, collision detection, dynamic hive spawning, persistent leaderboard. Included here because range matters.",
    stack: ["C++", "SFML"],
    github: "https://github.com/abdulmannan-05",
  },
];

/* ── Blog ──────────────────────────────────────────────────── */

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  author: string;
  draft: boolean;
  /** Paragraphs of the post body. Edit like text. */
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "attention-is-a-budget",
    title: "Attention is a budget. Most brands overspend on nothing.",
    description:
      "Why good products lose to loud ones, and the three cheapest ways to get louder without being annoying.",
    date: "2026-07-20",
    author: "VAKIN Founders",
    draft: true, // ⚠️ SAMPLE POST — rewrite or replace before launch
    body: [
      "Every person you want to reach wakes up with a fixed budget of attention. Every feed they open spends it for them. By the time your product shows up, the budget is mostly gone, which means you're not competing on quality. You're competing on cost of attention.",
      "The brands that win don't shout louder. They cost less to notice. A sharp one-liner costs less attention than a paragraph. A before/after costs less than a feature list. A face costs less than a logo.",
      "Three cheap moves. One: lead with the outcome, not the product. Two: make the first three words do the work. Three: ship weekly; familiarity lowers the cost of every next impression.",
      "This is what we do at VAKIN all day. If you'd rather do it with us than alone, book the call. It's 20 minutes and there's no deck.",
    ],
  },
];
