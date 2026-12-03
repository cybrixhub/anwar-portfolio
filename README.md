# Abdullah Anwar — Real Estate Business Consultant

Multi-page website built with Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, Motion and Three.js.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

## Pages

`/` Home · `/about` · `/services` · `/how-it-works` · `/webinars` · `/webinars/[slug]` · `/webinars/[slug]/register` · `/faq` · `/contact` (consultation)

## Before launch: configuration points

**Form submissions (webinar registration + consultation)** — server environment variables, set in Vercel → Project → Settings → Environment Variables:

| Variable | Effect |
| --- | --- |
| `FORMS_WEBHOOK_URL` | Required. HTTPS endpoint that stores submissions (Google Apps Script → Sheet, Make/Zapier webhook, CRM intake). Receives `{ type, submittedAt, data }` as JSON. |
| `FORMS_WEBHOOK_SECRET` | Optional. Sent as `Authorization: Bearer <secret>` so the receiver can reject other callers. |

Until `FORMS_WEBHOOK_URL` is set, `/api/forms` returns 503 and the forms tell visitors nothing was saved. Success is only shown when the webhook answers 2xx.

**Webinar logistics** — `src/data/webinars.ts` → each webinar's `schedule` (date, time, duration, format, fee, seats, deadline). `null` shows "To be announced". Event structured data is emitted only once a date is set.

**Site details** — `src/lib/site.ts`:

| Setting | Effect |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` (env) | Canonical URL, sitemap, robots, Open Graph, JSON-LD |
| `contact.bookingUrl` | "Book Your Consultation" on the home finale opens this external booking page |
| `contact.email` / `contact.whatsapp` | Footer and consultation page; also the hand-off route for the consultation letter if no webhook is configured |
| `contact.phone` | Footer, consultation page, structured data |
| `socials` | Footer and `sameAs` (verified profiles only) |

## Content

- `src/data/content.ts`: navigation, home story, process steps, comparison table, FAQ (PDF pages 5, 6, 9), About chapters
- `src/data/services.ts`: the full PDF service catalogue in five departments, each with Abdullah's role vs specialists' role
- `src/data/webinars.ts`: both webinars, their topics, audiences and configurable schedules
- `src/data/journey.ts`: the 10-step "From Idea to Revenue" setup flow
- `src/components/sections/Experience.tsx`: verified case files only (shown on /about). The PDF's page-10 testimonial examples are marked unverified and are intentionally not published.

The 500+ figure refers to real-estate companies Abdullah has worked with; his other sectors are e-commerce, shipping & logistics, healthcare & medical, food & beverages, watches & perfumery, and fashion & design. REM is intentionally not mentioned anywhere on the site.

## Motion and 3D

- Motion (`motion/react`) drives every scroll-linked effect: the pinned moving-parts story, the horizontal journey, image unmasking and the portrait iris. GSAP isn't needed.
- One Three.js scene (`src/components/three/AssemblyScene.tsx`) assembles seven volumes into a building as you scroll. It loads only on screens 1024px or wider with more than four CPU cores, renders only while visible, and is disposed on unmount.
- Everything respects `prefers-reduced-motion`.
