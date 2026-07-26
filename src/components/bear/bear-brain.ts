/**
 * The Marketer's brain: a scripted, fully client-side concierge.
 * No API calls, no cost, instant replies, works offline. Each entry
 * pairs trigger keywords with a brand-voice answer and an optional
 * link chip. Swap this file for a real LLM endpoint later without
 * touching the bear UI.
 */

export type BearReply = {
  text: string;
  link?: { href: string; label: string };
};

type Rule = { keywords: string[]; reply: BearReply };

const rules: Rule[] = [
  {
    keywords: ["hello", "hi", "hey", "salam", "yo", "hii"],
    reply: {
      text: "Hey! I am the Marketer, VAKIN's resident bear. Ask me about our products, services, pricing, or how we can make your marketing easier.",
    },
  },
  {
    keywords: [
      "product", "products", "pulse", "prospect", "outreach", "node",
      "funnel", "forge", "signal", "loop", "tool", "tools", "suite",
    ],
    reply: {
      text: "We build four products, one for each stage of the funnel. Pulse Prospect finds and scores your leads. Outreach Node runs multi channel outreach on autopilot. Funnel Forge ships conversion focused landing pages. Signal Loop shows you what actually worked. All four are in early access right now.",
      link: { href: "/products", label: "See the products" },
    },
  },
  {
    keywords: [
      "service", "services", "campaign", "campaigns", "ads", "content",
      "social", "design", "brand", "landing", "website", "seo", "agency",
    ],
    reply: {
      text: "Our team plans, builds, and runs marketing for you: campaigns end to end, content and social, performance ads, brand and design, web and landing pages, plus on demand execution. First concepts land within 72 hours of the kickoff call.",
      link: { href: "/services", label: "Browse services" },
    },
  },
  {
    keywords: [
      "price", "pricing", "cost", "costs", "budget", "cheap", "expensive",
      "pay", "money", "$", "rate", "rates",
    ],
    reply: {
      text: "Sprints start at $490 and monthly engines at $1,490, always a fixed price upfront. No hourly billing, no retainer lock in, and monthly plans cancel anytime with 14 days notice.",
      link: { href: "/pricing", label: "Full pricing" },
    },
  },
  {
    keywords: ["drop", "member", "members", "discover", "waitlist", "deals"],
    reply: {
      text: "The Drop is our member side: a curated feed of the products we help launch, with early access and founding deals. Free for members, always.",
      link: { href: "/discover", label: "Join The Drop" },
    },
  },
  {
    keywords: [
      "founder", "founders", "team", "who", "mughees", "mannan", "ceo",
      "cto", "student", "students", "about",
    ],
    reply: {
      text: "VAKIN is run by its two founders: Mughees Tayyab (CEO, multi agent AI systems) and Abdul Mannan (CTO, workflow automation). When you work with us, you work with them directly. No handoffs, no account managers.",
      link: { href: "/about", label: "Meet the founders" },
    },
  },
  {
    keywords: [
      "start", "call", "contact", "book", "talk", "meeting", "demo",
      "begin", "help me", "grow", "business", "startup", "launch",
    ],
    reply: {
      text: "Easiest first step: a free 20 minute strategy call. No deck, no pressure. Tell us the goal and you will have a plan with scope, price, and timeline within 48 hours.",
      link: { href: "/contact", label: "Book the call" },
    },
  },
  {
    keywords: ["lab", "github", "code", "open source", "repo", "ai", "agent"],
    reply: {
      text: "Check The Lab: the open source systems our founders built, from multi agent research pipelines to a transformer written from scratch in NumPy. The same engineering powers every client campaign.",
      link: { href: "/lab", label: "Visit The Lab" },
    },
  },
  {
    keywords: ["thanks", "thank", "great", "awesome", "nice", "love"],
    reply: { text: "Anytime. That is what bears are for." },
  },
];

export const bearGreeting: BearReply = {
  text: "I am the Marketer. How can we help you?",
};

export const bearSuggestions = [
  "What can VAKIN do for my business?",
  "What do your products do?",
  "How much does it cost?",
  "How do I start?",
];

export function getBearReply(input: string): BearReply {
  const q = input.toLowerCase();
  for (const rule of rules) {
    if (rule.keywords.some((k) => q.includes(k))) return rule.reply;
  }
  return {
    text: "Good question. The short version: VAKIN's whole purpose is to make marketing easier. We build the tools (Pulse Prospect, Outreach Node, Funnel Forge, Signal Loop) and we run campaigns for brands. Ask me about products, services, pricing, or just tell me what you are building.",
    link: { href: "/contact", label: "Talk to a human" },
  };
}
