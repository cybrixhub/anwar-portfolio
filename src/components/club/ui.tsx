import Link from "next/link";
import { BadgeCheck, EyeOff, MapPin } from "lucide-react";
import type { ProfileView } from "@/lib/club/access";
import type { Opportunity } from "@/lib/club/db";

/* Server-safe building blocks shared by the member, company and admin areas. */

type Tone = "good" | "wait" | "bad" | "plain";
const tones: Record<Tone, string> = {
  good: "bg-sage/35 text-forest",
  wait: "bg-copper-light/30 text-copper-deep",
  bad: "bg-[#a33a2b]/12 text-[#7d2a1f]",
  plain: "bg-ink/8 text-ink-soft",
};
const toneOf: Record<string, Tone> = {
  approved: "good", verified: "good", accepted: "good", hired: "good", active: "good", open: "good",
  pending: "wait", submitted: "wait", sent: "wait", requested: "wait", reviewing: "wait", shortlisted: "wait", interview: "wait",
  rejected: "bad", suspended: "bad",
};

/** Status in words; colour only supports it. */
export function Pill({ status, children, tone }: { status?: string; children: React.ReactNode; tone?: Tone }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${tones[tone ?? toneOf[status ?? ""] ?? "plain"]}`}>{children}</span>;
}

export function Panel({ title, note, children, className = "" }: { title?: string; note?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-3xl bg-bone p-5 ring-1 ring-ink/10 sm:p-8 ${className}`}>
      {title && <h2 className="serif text-2xl leading-tight sm:text-3xl">{title}</h2>}
      {note && <div className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">{note}</div>}
      <div className={title ? "mt-6" : ""}>{children}</div>
    </section>
  );
}

export function Empty({ title, children, href, cta }: { title: string; children: React.ReactNode; href?: string; cta?: string }) {
  return (
    <div className="rounded-3xl border border-dashed border-ink/25 px-6 py-14 text-center">
      <p className="serif text-3xl leading-tight">{title}</p>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-soft">{children}</p>
      {href && cta && (
        <Link href={href} className="mt-6 inline-flex min-h-12 items-center rounded-full bg-forest px-6 text-sm text-bone hover:bg-copper-deep">
          {cta}
        </Link>
      )}
    </div>
  );
}

export function Notice({ tone = "wait", title, children }: { tone?: Tone; title: string; children?: React.ReactNode }) {
  return (
    <div className={`rounded-2xl px-5 py-4 text-sm leading-relaxed ${tones[tone]}`}>
      <p className="font-medium">{title}</p>
      {children && <div className="mt-1">{children}</div>}
    </div>
  );
}

export function Facts({ items }: { items: [string, React.ReactNode][] }) {
  return (
    <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
      {items
        .filter(([, v]) => v !== "" && v != null)
        .map(([k, v]) => (
          <div key={k} className="min-w-0">
            <dt className="text-xs text-ink-soft">{k}</dt>
            <dd className="mt-0.5 break-words text-[15px]">{v}</dd>
          </div>
        ))}
    </dl>
  );
}

/* ---------- Search, filters, pages ---------- */

export type Search = Record<string, string | string[] | undefined>;
export const one = (sp: Search, k: string) => String((Array.isArray(sp[k]) ? sp[k][0] : sp[k]) ?? "").slice(0, 100);

const PAGE = 20;
export function paginate<T>(list: T[], sp: Search) {
  const pages = Math.max(1, Math.ceil(list.length / PAGE));
  const page = Math.min(pages, Math.max(1, Number.parseInt(one(sp, "page"), 10) || 1));
  return { items: list.slice((page - 1) * PAGE, page * PAGE), page, pages, total: list.length };
}

export function Pager({ page, pages, sp }: { page: number; pages: number; sp: Search }) {
  if (pages < 2) return null;
  const href = (n: number) => `?${new URLSearchParams([...Object.keys(sp).filter((k) => k !== "page" && one(sp, k)).map((k) => [k, one(sp, k)]), ["page", String(n)]])}`;
  const cls = "inline-flex min-h-11 items-center rounded-full px-5 text-sm ring-1 ring-ink/15 hover:ring-copper";
  return (
    <nav aria-label="Pages" className="mt-8 flex items-center justify-between gap-4">
      {page > 1 ? <Link href={href(page - 1)} className={cls}>Previous</Link> : <span />}
      <p className="text-sm text-ink-soft">
        Page {page} of {pages}
      </p>
      {page < pages ? <Link href={href(page + 1)} className={cls}>Next</Link> : <span />}
    </nav>
  );
}

export type FilterDef = { name: string; label: string; all: string; options: readonly (string | { value: string; label: string })[] };

/** Plain GET form: the filters live in the address, so a view can be reloaded or bookmarked. */
export function Filters({ sp, placeholder, filters = [] }: { sp: Search; placeholder: string; filters?: FilterDef[] }) {
  const cls = "min-h-12 w-full rounded-full bg-white px-5 text-sm ring-1 ring-ink/15 outline-none focus:ring-2 focus:ring-copper";
  return (
    <form role="search" className="mt-8 flex flex-col gap-3 lg:flex-row">
      <input type="search" name="q" aria-label="Search" defaultValue={one(sp, "q")} placeholder={placeholder} className={`${cls} lg:flex-1`} />
      {filters.map((f) => (
        <select key={f.name} name={f.name} aria-label={f.label} defaultValue={one(sp, f.name)} className={`${cls} lg:w-auto`}>
          <option value="">{f.all}</option>
          {f.options.map((o) => {
            const v = typeof o === "string" ? { value: o, label: o } : o;
            return (
              <option key={v.value} value={v.value}>
                {v.label}
              </option>
            );
          })}
        </select>
      ))}
      <button type="submit" className="min-h-12 rounded-full bg-forest px-7 text-sm font-medium text-bone hover:bg-copper-deep">
        Search
      </button>
    </form>
  );
}

export const has = (q: string, ...fields: (string | string[])[]) => !q || fields.flat().join(" ").toLowerCase().includes(q.trim().toLowerCase());

/* ---------- Profiles ---------- */

export function VerifiedMark({ label = "Verified by the club" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-copper-deep">
      <BadgeCheck aria-hidden className="size-4" /> {label}
    </span>
  );
}

export function ProfileBody({ p }: { p: ProfileView }) {
  return (
    <div className="space-y-8">
      {p.bio && <p className="max-w-2xl whitespace-pre-line text-lg leading-relaxed">{p.bio}</p>}
      <Facts
        items={[
          ["Experience", p.experience],
          ["Current brokerage", p.brokerage],
          ["Specialties", p.specialties.join(", ")],
          ["Areas", p.areas.join(", ")],
          ["Languages", p.languages.join(", ")],
        ]}
      />
      {p.salesRecord && (
        <div>
          <h3 className="serif text-2xl">Sales record</h3>
          <p className="mt-1 text-xs text-ink-soft">Stated by the member. The club verifies licences, not sales figures.</p>
          <p className="mt-3 max-w-2xl whitespace-pre-line leading-relaxed">{p.salesRecord}</p>
        </div>
      )}
      {p.history.length > 0 && (
        <div>
          <h3 className="serif text-2xl">Experience</h3>
          <ul className="mt-3 divide-y divide-ink/10 border-y border-ink/10">
            {p.history.map((h, i) => (
              <li key={i} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3">
                <span>
                  {h.title}
                  {h.company && <span className="text-ink-soft"> · {h.company}</span>}
                </span>
                <span className="text-sm text-ink-soft">{h.years}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {p.awards.length > 0 && (
        <div>
          <h3 className="serif text-2xl">Awards and achievements</h3>
          <ul className="mt-3 list-disc space-y-1 pl-5 leading-relaxed">
            {p.awards.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/** Name line used wherever a company meets a member. */
export function ProfileHeading({ p }: { p: ProfileView }) {
  return (
    <div>
      <p className="serif flex items-center gap-2 text-2xl leading-tight sm:text-3xl">
        {p.anonymous && <EyeOff aria-hidden className="size-5 shrink-0 text-copper-deep" />}
        {p.name}
      </p>
      {p.headline && <p className="mt-1 text-ink-soft">{p.headline}</p>}
      <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
        {p.verified && <VerifiedMark />}
        {p.founding && <span className="text-sm text-copper-deep">Founding member</span>}
      </p>
    </div>
  );
}

/* ---------- Opportunities ---------- */

export function OpportunityCard({ o, href, children }: { o: Opportunity; href: string; children?: React.ReactNode }) {
  return (
    <li className="group relative rounded-3xl bg-bone p-5 ring-1 ring-ink/10 transition hover:ring-copper sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        {o.featured && <Pill tone="wait">Featured</Pill>}
        {o.membersOnly && <Pill tone="good">Members only</Pill>}
        {children}
      </div>
      <Link href={href} className="serif mt-3 block text-2xl leading-tight after:absolute after:inset-0 group-hover:text-copper-deep sm:text-3xl">
        {o.title}
      </Link>
      <p className="mt-1 text-sm">{o.companyName || "Curated by the club"}</p>
      <p className="mt-3 flex items-start gap-2 text-sm text-ink-soft">
        <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-deep" />
        {o.areas.join(", ")}
      </p>
      <p className="mt-1 text-sm text-ink-soft">
        {o.experience}, {o.type.toLowerCase()}, {o.package.toLowerCase()}
      </p>
    </li>
  );
}

/* ---------- The membership card ---------- */

/** The club's signature object. `name` is the member's own; on public pages it is a blank specimen. */
export function MembershipCard({ name, line, state, reference, className = "" }: { name: string; line: string; state: string; reference: string; className?: string }) {
  return (
    <div className={`club-card relative isolate aspect-[1.586] w-full overflow-hidden rounded-[1.4rem] p-[6.5%] text-bone ${className}`}>
      <svg aria-hidden viewBox="0 0 400 252" className="absolute inset-0 -z-10 size-full" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor">
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M${214 + i * 11} 260V${130 + i * 3}a${92 - i * 11} ${96 - i * 11} 0 0 1 ${184 - i * 22} 0V260`} strokeWidth="0.8" opacity={0.16 + i * 0.045} className="text-copper-light" />
        ))}
      </svg>
      <div className="flex h-full flex-col justify-between">
        <div className="flex items-start justify-between gap-4">
          <p className="serif text-[clamp(1.2rem,5.2cqw,1.9rem)] leading-none">The Brokers Club</p>
          <p className="text-right text-[clamp(0.65rem,2.6cqw,0.85rem)] text-copper-light">{line}</p>
        </div>
        <div>
          <p className="serif text-[clamp(1.6rem,8cqw,3rem)] leading-none">{name}</p>
          <div className="mt-[4%] flex items-end justify-between gap-4 text-[clamp(0.65rem,2.6cqw,0.85rem)] text-bone/80">
            <span>{state}</span>
            <span className="tabular-nums">{reference}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
