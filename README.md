# Abdullah Anwar — Real Estate Business Consultant

Abdullah Anwar's consultancy website, with The Brokers Club as a separate section under `/brokers-club`. Built with Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, Motion and Three.js.

The Brokers Club (architecture, data model, access rules and deployment): [docs/BROKERS_CLUB.md](docs/BROKERS_CLUB.md).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

## Pages

- Consultancy: `/` Home · `/about` · `/services` · `/how-it-works` · `/webinars` · `/webinars/[slug]` · `/webinars/[slug]/register` · `/careers` · `/faq` · `/contact` (consultation)
- The Brokers Club: `/brokers-club` · `/brokers-club/opportunities` · `/brokers-club/companies` · `/brokers-club/join` · `/brokers-club/companies/join` · `/brokers-club/login` · `/brokers-club/members/[slug]` · `/brokers-club/privacy`
- Signed in: `/brokers-club/dashboard` (members) · `/brokers-club/company` (companies) · `/admin` (site and club team)

## Before launch: configuration points

**Server settings**: see `.env.example`. On Vercel, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` and a connected Upstash Redis are needed.

**Guest forms** (webinar, consultation, broker application, brokerage request) are saved in the site's own store and appear in `/admin`. `FORMS_WEBHOOK_URL` is optional and receives a copy.

**Webinar logistics** — `src/data/webinars.ts` → each webinar's `schedule` (date, time, duration, format, fee, seats, deadline). `null` shows "To be announced". Event structured data is emitted only once a date is set.

**Site details** — `src/lib/site.ts`:

| Setting | Effect |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` (env) | Canonical URL, sitemap, robots, Open Graph, JSON-LD |
| `contact.bookingUrl` | "Book Your Consultation" on the home finale opens this external booking page |
| `contact.email` / `contact.whatsapp` | Footer and consultation page |
| `contact.phone` | Footer, consultation page, structured data |
| `socials` | Footer and `sameAs` (verified profiles only) |

## Content

- `src/data/content.ts`: navigation, consulting story, process steps, comparison table, FAQ (PDF pages 5, 6, 9), About chapters
- `src/data/services.ts`: the full PDF service catalogue in five departments, each with Abdullah's role vs specialists' role
- `src/data/webinars.ts`: both webinars, their topics, audiences and configurable schedules
- `src/data/journey.ts`: the 10-step "From Idea to Revenue" setup flow
- `src/components/sections/Experience.tsx`: verified case files only (shown on /about). The PDF's page-10 testimonial examples are marked unverified and are intentionally not published.

The 500+ figure refers to real-estate companies Abdullah has worked with; his other sectors are e-commerce, shipping & logistics, healthcare & medical, food & beverages, watches & perfumery, and fashion & design. REM is intentionally not mentioned anywhere on the site.

## Motion and 3D

- Motion (`motion/react`) drives every scroll-linked effect: the pinned moving-parts story, the horizontal journey, image unmasking and the portrait iris. GSAP isn't needed.
- One Three.js scene (`src/components/three/AssemblyScene.tsx`) assembles seven volumes into a building as you scroll. It loads only on screens 1024px or wider with more than four CPU cores, renders only while visible, and is disposed on unmount.
- Everything respects `prefers-reduced-motion`.
