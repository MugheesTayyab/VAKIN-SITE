/**
 * VAKIN SITE SETTINGS - the single file the founder edits.
 * Everything here flows into the site automatically.
 * Lines marked EDIT-ME hold placeholder values to replace before launch.
 */

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  linkedin?: string;
};

export type Founder = {
  name: string;
  role: string;
  initials: string;
  headline: string;
  bio: string;
  statLine: string;
  focus: string[];
  linkedin: string;
  github: string;
};

export const siteConfig = {
  name: "VAKIN",
  // EDIT-ME: real domain (drives sitemap, canonicals, OG images)
  domain: "https://vakin.co",
  title: "VAKIN: Marketing Products & Services for Brands",
  description:
    "VAKIN builds marketing products and runs marketing for brands: campaigns, content, ads, design, all handled like an in-house team you don't have to hire.",
  // EDIT-ME: founder inbox shown on the contact page
  email: "hello@vakin.co",
  // EDIT-ME: Cal.com link, e.g. "vakin/intro". Empty = plain form only.
  calLink: "",
  // EDIT-ME: real profile URLs (also feeds JSON-LD sameAs)
  socials: {
    linkedin: "#",
    x: "#",
    instagram: "#",
  },
  // EDIT-ME: TRUE numbers only — these render in the credibility strip.
  // Honesty is the brand. Never ship numbers you can't back up.
  proofStats: [
    { value: 12, prefix: "", suffix: "", label: "PROJECTS SHIPPED" },
    { value: 6, prefix: "", suffix: "", label: "BRANDS SERVED" },
    { value: 40, prefix: "", suffix: "K+", label: "CONTENT VIEWS DRIVEN" },
    { value: 2, prefix: "", suffix: "", label: "FOUNDERS, ZERO EXCUSES" },
  ],
  // false = render the honest founding-clients pitch instead of stats
  // (the right call at launch, before real receipts exist).
  hasRealResults: false,
  // EDIT-ME: TRUE numbers only, shown when hasRealResults is true.
  resultsStats: [
    { value: 312, prefix: "+", suffix: "%", label: "Peak campaign reach lift" },
    { value: 72, prefix: "", suffix: "h", label: "Brief to first concepts" },
    { value: 9, prefix: "", suffix: "/10", label: "Clients who came back" },
  ],
  // EDIT-ME: "from" prices per tier (USD)
  pricing: {
    launch: 490,
    growth: 1490,
  },
  // Real testimonials only. Empty array = section stays hidden.
  testimonials: [] as Testimonial[],
  // false = product CTAs read "Request early access" and route to /contact.
  // Flip true once real checkout links exist per product.
  productsLive: false,
  founders: [
    {
      name: "Mughees Tayyab",
      role: "Co-founder & CEO",
      initials: "MT",
      headline:
        "Builds AI systems that catch their own failures, before a human has to.",
      bio:
        "LLM and RAG researcher at FAST Islamabad and AI engineer intern at Dataquartz, where he builds autonomous multi-agent pipelines with human approval gates. He's shipped self-correcting research agents, sandboxed code evaluators, and a transformer language model written from scratch in pure NumPy, because he refuses to use tools he can't explain equation by equation. At VAKIN he owns strategy, product, and the agent systems that do the heavy lifting.",
      statLine: "52 APPLICATIONS · 11 INTERVIEWS · 7 OFFERS · 1 YES",
      focus: [
        "Multi-agent systems",
        "RAG pipelines",
        "LangGraph",
        "FastAPI",
        "Product & strategy",
      ],
      linkedin: "https://www.linkedin.com/in/mugheestayyabkundi/",
      github: "https://github.com/MugheesTayyab",
    },
    {
      name: "Abdul Mannan",
      role: "Co-founder & CTO",
      initials: "AM",
      headline: "Automates the boring parts of business until they disappear.",
      bio:
        "Workflow automation engineer and AI intern at Galvan AI, where he builds lead generation platforms that scrape, enrich, and reach out on autopilot. His discipline: build it in no-code first to move fast, then rebuild it from scratch in Python to own every failure mode, webhook timeouts, retry loops, all of it. At VAKIN he owns engineering, delivery, and the automation engine behind every campaign.",
      statLine: "BUILDS IT IN NO-CODE · REBUILDS IT FROM SCRATCH · SHIPS BOTH",
      focus: [
        "Workflow automation",
        "Make.com / n8n",
        "Python + FastAPI",
        "Lead-gen systems",
        "Ops & delivery",
      ],
      linkedin: "https://www.linkedin.com/in/abdul-mannan-cs/",
      github: "https://github.com/abdulmannan-05",
    },
  ] as Founder[],
  // Sample case studies / drops render with SAMPLE badges until replaced.
  showSampleWork: true,
  showSampleDrops: true,
};

export type SiteConfig = typeof siteConfig;
