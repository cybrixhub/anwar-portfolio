import Link from "next/link";
import Image from "next/image";
import { EyeOff, Minus, Plus } from "lucide-react";
import { VerifiedMark } from "./ui";
import type { Opportunity } from "@/lib/club/db";
import portrait from "../../../public/images/abdullah-portrait-desk.jpg";

const joinLink = { label: "Become a Founding Member", href: "/brokers-club/join" };

/* Sections shared by the club's public pages. */

export const JoinButton = ({ className = "" }: { className?: string }) => (
  <Link
    href={joinLink.href}
    className={`inline-flex min-h-14 items-center justify-center rounded-full bg-copper-deep px-8 text-base font-medium text-bone transition-colors hover:bg-copper ${className}`}
  >
    {joinLink.label}
  </Link>
);

export const H2 = ({ children, id, className = "" }: { children: React.ReactNode; id?: string; className?: string }) => (
  <h2 id={id} className={`serif text-[clamp(2.4rem,5.4vw,4.6rem)] leading-[0.98] text-balance ${className}`}>
    {children}
  </h2>
);

const Hidden = ({ w }: { w: string }) => (
  <span className={`inline-block h-[0.8em] rounded-sm bg-bone/20 align-middle ${w}`}>
    <span className="sr-only">hidden</span>
  </span>
);

const example: [string, string, string?][] = [
  ["Experience", "5 to 8 years"],
  ["Specialties", "Off-plan sales, luxury"],
  ["Brokerage", "Shown", "w-28"],
  ["Areas", "Dubai Marina, Palm Jumeirah", "w-36"],
  ["Languages", "English, Arabic", "w-24"],
];

/** The same broker, as an approved company sees them with the profile open and in Discreet Mode. */
export function SeenBy() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <figure className="rounded-[1.6rem] bg-bone p-6 ring-1 ring-ink/10 sm:p-9">
        <figcaption className="text-sm text-ink-soft">Club only</figcaption>
        <p className="serif mt-5 text-4xl leading-none">Your name</p>
        <p className="mt-3">
          <VerifiedMark />
        </p>
        <dl className="mt-7 divide-y divide-ink/10 border-t border-ink/10 text-sm">
          {example.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-6 py-3">
              <dt className="text-ink-soft">{k}</dt>
              <dd className="text-right">{v}</dd>
            </div>
          ))}
        </dl>
      </figure>
      <figure className="rounded-[1.6rem] bg-forest p-6 text-bone sm:p-9">
        <figcaption className="text-sm text-bone/70">Discreet Mode, with offers allowed</figcaption>
        <p className="serif mt-5 flex items-center gap-3 text-4xl leading-none">
          <EyeOff aria-hidden className="size-6 shrink-0 text-copper-light" /> Discreet member
        </p>
        <p className="mt-3 text-sm text-copper-light">Verified by the club</p>
        <dl className="mt-7 divide-y divide-bone/15 border-t border-bone/15 text-sm">
          {example.map(([k, v, w]) => (
            <div key={k} className="flex justify-between gap-6 py-3">
              <dt className="text-bone/70">{k}</dt>
              <dd className="text-right">{w ? <Hidden w={w} /> : v}</dd>
            </div>
          ))}
        </dl>
      </figure>
    </div>
  );
}

export function RoleRows({ list }: { list: Opportunity[] }) {
  return (
    <ul className="divide-y divide-ink/12 border-y border-ink/12">
      {list.map((o) => (
        <li key={o.id}>
          <a href={`/brokers-club/opportunities#role-${o.id}`} className="group grid gap-x-8 gap-y-1 py-6 sm:grid-cols-[1.5fr_1fr] sm:items-baseline">
            <span className="serif text-2xl leading-tight group-hover:text-copper-deep sm:text-3xl">{o.title}</span>
            <span className="text-sm leading-relaxed text-ink-soft sm:text-right">
              {o.companyName || "Curated by the club"}
              <br />
              {o.areas.slice(0, 2).join(", ")}
              {o.areas.length > 2 && ` and ${o.areas.length - 2} more`}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Numbered steps, in the order they happen. */
export function Steps({ list }: { list: [string, string][] }) {
  return (
    <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
      {list.map(([t, b], i) => (
        <li key={t} className="border-t-2 border-forest pt-5">
          <p className="serif text-3xl leading-tight">
            <span className="text-copper-deep">{i + 1}.</span> {t}
          </p>
          <p className="mt-3 leading-relaxed text-ink-soft">{b}</p>
        </li>
      ))}
    </ol>
  );
}

export function Founder() {
  return (
    <section aria-labelledby="founder" className="bg-limestone">
      <div className="frame grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
        <div className="relative mx-auto aspect-[4/5] max-h-[38rem] w-full overflow-hidden rounded-t-full">
          <Image src={portrait} alt="Abdullah Anwar at his desk in Dubai" fill placeholder="blur" sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover object-[50%_25%]" />
        </div>
        <div>
          <H2 id="founder">Founded by Abdullah Anwar</H2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
            Abdullah has worked with more than 500 real estate companies. The club brings the brokers and companies he meets into one private, checked network.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
            <Link href="/about" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-copper-deep">
              Meet Abdullah
            </Link>
            <Link href="/" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-copper-deep">
              Abdullah&apos;s consultancy
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faqs({ list }: { list: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-ink/12 border-y border-ink/12">
      {list.map((f) => (
        <details key={f.q} className="faq group">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg sm:text-xl [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden className="shrink-0 text-copper-deep">
              <Plus className="size-5 group-open:hidden" />
              <Minus className="hidden size-5 group-open:block" />
            </span>
          </summary>
          <p className="max-w-2xl pb-6 leading-relaxed text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function FinalCall() {
  return (
    <section className="relative isolate overflow-hidden bg-forest text-bone">
      <div aria-hidden className="facade absolute inset-0 -z-10" />
      <div className="frame grid gap-8 py-16 sm:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <H2>Join while the club is still small.</H2>
        <div>
          <p className="leading-relaxed text-bone/80">Joining is free for brokers at launch, and you control who sees you from the first day.</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <JoinButton />
            <Link href="/brokers-club/companies" className="inline-flex min-h-14 items-center justify-center rounded-full px-7 ring-1 ring-bone/30 hover:ring-bone">
              For companies
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Split layout of the sign-in, registration and password pages. */
export function AccessPage({ title, intro, children, aside }: { title: string; intro: React.ReactNode; children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="bg-limestone">
      <div className="frame grid gap-10 py-10 sm:py-16 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <div className="lg:sticky lg:top-32">
            <h1 className="serif text-[clamp(2.6rem,6vw,4.6rem)] leading-[0.96] text-balance">{title}</h1>
            <div className="mt-5 max-w-md leading-relaxed text-ink-soft">{intro}</div>
            {aside && <div className="mt-10 hidden max-w-sm lg:block">{aside}</div>}
          </div>
        </div>
        <div className="relative rounded-[1.6rem] bg-bone p-5 ring-1 ring-ink/10 sm:p-10">{children}</div>
      </div>
    </div>
  );
}
