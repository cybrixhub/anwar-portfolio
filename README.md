# Abdullah Anwaar — Business & IT Consultant

Single-page website built with Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, Motion and Three.js.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

## Before launch: configuration points

All in [`src/lib/site.ts`](src/lib/site.ts). Empty values are hidden in the UI, never replaced with placeholder details.

| Setting | Effect |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` (env) | Canonical URL, sitemap, robots, Open Graph, JSON-LD |
| `contact.bookingUrl` | Every "Book a Consultation" button opens this page directly |
| `contact.email` | The enquiry form opens the visitor's email app, pre-filled |
| `contact.whatsapp` | Used by the form if no email is set; shown in the footer |
| `contact.phone` | Shown in the footer and in structured data |
| `socials` | Footer links and `sameAs` in structured data (verified profiles only) |

Until an email or WhatsApp number is set, submitting the letter-style enquiry tells visitors that contact details are being finalised. Nothing is sent or stored.

## Content

- `src/data/content.ts`: navigation, the moving-parts story, the accountability loop and the About chapters
- `src/data/services.ts`: the five service chapters, each split into what Abdullah advises on and what partners deliver
- `src/data/journey.ts`: the 10-step "From Idea to Revenue" setup flow
- `src/components/sections/Experience.tsx`: verified case files only. Add consultancy case studies once clients approve publication.

The 500+ figure refers to Abdullah's previous work at REM and is labelled that way everywhere it appears.

## Motion and 3D

- Motion (`motion/react`) drives every scroll-linked effect: the pinned moving-parts story, the horizontal journey, image unmasking and the portrait iris. GSAP isn't needed.
- One Three.js scene (`src/components/three/AssemblyScene.tsx`) assembles seven volumes into a building as you scroll. It loads only on screens 1024px or wider with more than four CPU cores, renders only while visible, and is disposed on unmount.
- Everything respects `prefers-reduced-motion`.
