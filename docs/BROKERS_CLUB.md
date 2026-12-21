# The Brokers Club

The club is one section of Abdullah Anwar's website. The consultancy site (`/`, `/about`, `/services`, `/how-it-works`, `/webinars`, `/careers`, `/faq`, `/contact`) is unchanged; the club lives under `/brokers-club` with its own header, footer and look, and shares the one admin panel.

A private club for UAE real estate brokers whose registration is checked by a person, with hiring built in.
Brokers join free. Companies are the customers: they post roles, search verified brokers and send private offers.

This is phase 1. Online payment, email and later-phase features are designed for but not active (see "Not in phase 1").

## Areas

| Area | Who | Routes |
| --- | --- | --- |
| Club public pages | Everyone | `/brokers-club`, `/brokers-club/opportunities`, `/brokers-club/companies`, `/brokers-club/join`, `/brokers-club/companies/join`, `/brokers-club/login`, `/brokers-club/reset/[token]`, `/brokers-club/members/[slug]`, `/brokers-club/privacy` |
| Member area | Brokers | `/brokers-club/dashboard`, `profile`, `verification`, `opportunities`, `applications`, `offers`, `privacy`, `account` |
| Company area | Companies | `/brokers-club/company`, `profile`, `posts`, `applications`, `brokers`, `offers`, `packages`, `account` |
| Admin panel | Club team | `/admin`: members, companies, hiring posts, curated roles, member applications, private offers, packages, reports, activity log, club settings, plus the existing form queries, content, FAQs and form fields |

No consultancy route changed. The main navigation gained one item, "The Brokers Club". The four guest forms still post to `/api/forms`, and `/careers` keeps the site's own job board, separate from the club's opportunities. `robots.txt` keeps the signed-in areas, reset links and member profiles out of search.

## Code map

| Path | Holds |
| --- | --- |
| `src/lib/club/types.ts` | Types, labels, default settings. Safe in the browser |
| `src/lib/club/db.ts` | Collections, queries, audit log, expiring keys |
| `src/lib/club/session.ts` | Sign-in sessions, `requireMember`, `requireCompany` |
| `src/lib/club/access.ts` | Who may see which member, and which fields |
| `src/lib/club/actions/*` | Server actions by role: `auth`, `member`, `company`, `admin` |
| `src/components/club/*` | Shared interface parts |
| `src/lib/server/store.ts` | Storage: Upstash Redis, or JSON files when not on Vercel |

## Data model

Stored in the existing Upstash Redis database (Vercel Marketplace, connected to Production and Preview). The club does not use a second database: the site's forms, content and the club share it, and every club key starts with `aa:club-` so the club's data stays apart from the site's. Collections are Redis hashes: record id to JSON.

**Why Redis, and what it does not do.** Redis was kept because it is the site's existing, persistent store (eviction off) and needs no new service. It is a key-value store: there are no SQL tables, foreign keys or database-level permissions. Records point to each other by id (`memberId`, `companyId`, `postId`), and `db.ts` keeps them consistent, for example deleting a member removes their applications and offers. The server holds one access token, so every permission rule is enforced in server code (see "Rules the server enforces"), never in the browser and never by hiding links.

| Key | Record | Main fields |
| --- | --- | --- |
| `club-accounts` | Sign-in | `id`, `role`, `email`, `passwordHash` (scrypt), `sessionVersion` |
| `club-emails` | Email to account id | Makes each email unique |
| `club-members` | Broker | profile fields, `status`, `visibility`, `discreetReach`, `blockedCompanies`, `founding`, `ref`, `slug`, `verification` |
| `club-companies` | Company | company and contact fields, `status`, `featuredUntil` |
| `club-posts` | Hiring post | role fields, `companyId`, `audience`, `review`, `status`, `featuredUntil` |
| `club-applications` | Application | id is `memberId.postId`, so one per role; `status`, `message` |
| `club-invitations` | Private offer | `companyId`, `memberId`, `anonymous`, `status` |
| `club-orders` | Package request | `product`, proposed price, `status`, `endsAt`, empty payment fields |
| `club-settings` | One document | registration switches, post review, WhatsApp link, prices |
| `club-audit` | List | `at`, `actor`, `action`, `target`, `detail`; newest 5,000 |
| `t:s:*` / `t:r:*` / `t:rl:*` | Expiring keys | sessions (14 days), one-time password links (24 hours), rate limits |

**Migrations:** none needed. The new keys are created on first use. Existing records (`submissions`, `jobs`, `content`, form options) are read as before; `content` gained optional club fields that fall back to defaults.

## Rules the server enforces

- **Two separate decisions.** Membership (`pending`, `approved`, `rejected`, `suspended`) and broker verification (`none`, `submitted`, `verified`, `rejected`). The verified badge needs an admin to confirm both register checks, and stops when the card expires. A verified name can only change through a new verification, which goes back to review.
- **Who sees a broker.** Only approved and verified members can be discovered, and only by approved companies.

  | Visibility | Website | Approved companies |
  | --- | --- | --- |
  | Public showcase | Profile page, not indexed | Full profile |
  | Club only | Nothing | Full profile |
  | Discreet, offers allowed | Nothing | Experience and specialties only |
  | Discreet, offers off | Nothing | Nothing |

  Email and phone are never on a profile. A company gets them when the member applies to it or accepts its offer, and loses them if the application is withdrawn. Blocked companies never find the member. Searching by name, area or language never matches a discreet member, so a search can't reveal one.
- **Posts** go live after admin review. Editing a live post sends it back to review (can be switched off in Club settings). Members-only posts are never sent to the public site.
- **Roles.** Every page and every action checks the session on the server. Company and member ids come from the session, never from the form.
- **Suspending** signs the account out everywhere and hides a company's posts.
- **Passwords** are hashed with scrypt. Sessions are random tokens, stored hashed, in an HTTP-only cookie separate from the admin one.
- **Fail closed.** On Vercel, the club stays closed until `ADMIN_PASSWORD` is set.

## Environment variables (names only)

| Name | Needed | Use |
| --- | --- | --- |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Yes on Vercel | Upstash Redis (or the `UPSTASH_REDIS_REST_*` names) |
| `ADMIN_PASSWORD` | Yes on Vercel | Admin sign-in; opens the club |
| `ADMIN_EMAIL` | Recommended | Admin sign-in |
| `ADMIN_SESSION_SECRET` | Recommended | Signs the admin session |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical address |
| `FORMS_WEBHOOK_URL`, `FORMS_WEBHOOK_SECRET` | Optional | Copy of guest form submissions |
| `DATA_DIR`, `ADMIN_INSECURE_COOKIE` | Never on Vercel | Local use only |

## Deploying

1. In Vercel, check that Redis is connected and set `ADMIN_EMAIL`, `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` for Production. Until `ADMIN_PASSWORD` is set, `/admin` uses the fallback in the source code and the club stays closed.
2. Preview deployments use the same Redis as Production. A pushed branch therefore reads and writes live data. To keep previews away from it, set the database's Allowed Environments to "Production environment only" in Vercel (previews then have no storage).
3. Merge to `main`. Vercel builds and deploys it.
4. Sign in to `/admin`, open Club settings, and check registration, prices and the WhatsApp link.
5. Check persistence: register one labelled TEST member and one TEST company, run them through approval, and confirm the `aa:club-*` keys in the Upstash data browser. Redeploy, sign in again and confirm the records are still there. Then delete only the TEST records in admin.

To go back, promote the previous deployment in Vercel. The old version ignores the new keys, so no data is lost.

## Known limits

- The site sends no email. People see decisions when they sign in, email addresses aren't confirmed, and a forgotten password needs a one-time link created by an admin.
- The sign-up form has to say when it can't register an email, which hints that it's already used. Attempts are rate limited.
- Lists are read whole, then filtered and paged. That suits a few thousand records; beyond that, move to indexed queries or a SQL database behind `db.ts`.
- Verification evidence is the card details plus an optional link. There is no file upload.
- Webinar dates are still edited in `src/data/webinars.ts`.
- There is one shared admin sign-in, so the activity log says "Admin", not which person.
- The privacy notice should be reviewed by a lawyer before launch.

## Not in phase 1

- **Payments:** `club-orders` has empty `paymentProvider` and `paymentReference` fields. Choose and approve a provider first.
- **Premium membership and sponsorship:** listed in settings, not offered to anyone.
- **Other professions, events, analytics and wider networking:** not built. Members and companies are separate records from sign-in, so more roles can be added.
