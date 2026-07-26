# VAKIN. — Website

The VAKIN marketing site: Next.js (App Router) + Tailwind CSS v4 + Framer Motion + Lucide.
Built from `website-idea.md` (the full design brief).

## Quickstart

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## The one file you edit: `src/lib/site.ts`

Every founder-owned value lives there, commented:

- **Domain** — replace `https://vakin.co` before launch (drives sitemap, canonicals, OG).
- **Proof stats & results numbers** — placeholders. Edit to TRUE numbers or the honest empty-state renders.
- **Pricing** — "from" prices per tier.
- **Testimonials & founders** — empty by default; those sections show honest fallbacks until you add real people.
- **Cal.com link, socials, email** — contact wiring.
- **Sample flags** — sample work/drops render with SAMPLE badges until you replace them.

Notable touches: a once-per-session VAKIN intro animation (skipped for reduced-motion users),
a yellow scroll-progress line, word-by-word headline reveals, an auto-hiding navbar,
and a glassmorphic footer. All motion honors `prefers-reduced-motion`.

## Structure

```
src/
├── app/                  Routes (App Router) + sitemap/robots/OG image
├── components/ui/        Primitives (Button, Marquee, StatCounter, …)
├── components/sections/  Page sections (Hero, ServicesBento, ResultsBand, …)
└── lib/                  site.ts (founder-editable values — START HERE),
                          data.ts (services, FAQs, case studies), utils, audience context
```

Blog posts and case studies are typed data in `src/lib/data.ts` — edit like text, no CMS needed.

## Forms

`/api/waitlist` and `/api/contact` validate (zod + honeypot) and log to `.data/*.json` locally.
Wire them to your email tool at the `TODO` markers in each route before launch.

## Deploy

Push to GitHub → import in Vercel → done. Set the domain in `site.config.ts` first.

© 2026 VAKIN — Built loud by students who ship.
