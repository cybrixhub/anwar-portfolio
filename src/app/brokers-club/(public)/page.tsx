import type { Metadata } from "next";
import Link from "next/link";
import { Faqs, FinalCall, Founder, H2, JoinButton, RoleRows, SeenBy, Steps } from "@/components/club/public";
import { MembershipCard } from "@/components/club/ui";
import { JsonLd } from "@/components/ui/JsonLd";
import { getPublicOpportunities, getSettings } from "@/lib/club/db";
import { getContent } from "@/lib/server/data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "The Brokers Club: a private, verified club for UAE real estate brokers" },
  description:
    "A private club for UAE real estate brokers, founded by Abdullah Anwar. Every BRN is checked by a person, Discreet Mode keeps your search private, and approved companies hire through the club.",
  alternates: { canonical: "/brokers-club" },
  openGraph: { url: "/brokers-club", title: "The Brokers Club by Abdullah Anwar" },
};

const benefits = [
  ["A verified profile", "Experience, areas, languages, awards and sales record in one place, with a mark that says your registration was checked."],
  ["Members-only opportunities", "Some companies post only inside the club. You apply with your profile and follow every step."],
  ["Private offers", "Approved companies write to you directly. You read the role first, then decide whether they get your details."],
  ["Discreet Mode", "Hide completely, or let companies see an anonymous summary. Block your current employer by name."],
  ["The community", "Approved members are invited to the club's WhatsApp community."],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/brokers-club#club`,
  name: "The Brokers Club",
  url: `${site.url}/brokers-club`,
  description: "A private, verified professional club for real estate brokers in the UAE, with hiring for approved companies.",
  areaServed: { "@type": "Country", name: "United Arab Emirates" },
  founder: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name, url: `${site.url}/about` },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default async function BrokersClubPage() {
  const [{ club, clubFaqs }, roles, { foundingOpen }] = await Promise.all([getContent(), getPublicOpportunities(), getSettings()]);
  return (
    <>
      <JsonLd data={jsonLd} />

      <section aria-labelledby="home-title" className="relative isolate overflow-hidden bg-forest-deep text-bone">
        <div aria-hidden className="facade absolute inset-0 -z-10 opacity-60" />
        <div className="frame grid items-center gap-12 py-14 sm:py-20 lg:min-h-[min(calc(100svh-5rem),54rem)] lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <h1 id="home-title" className="serif mt-6 text-[clamp(2.7rem,10.5vw,6.2rem)] leading-[0.94] lg:text-[clamp(3.4rem,6vw,6.4rem)]">
              <span className="line-mask">
                <span style={d(80)}>{club.line1}</span>
              </span>
              <span className="line-mask">
                <span className="italic text-copper-light" style={d(200)}>
                  {club.line2}
                </span>
              </span>
            </h1>
            <p className="label text-copper-light">The Brokers Club · by Abdullah Anwar</p>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-bone/85">{club.intro}</p>
            <p className="mt-4 max-w-xl leading-relaxed text-bone/70">
              Free for brokers at launch.{foundingOpen && " Members approved now become founding members."}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <JoinButton />
              <Link href="/brokers-club/companies" className="inline-flex min-h-14 items-center justify-center rounded-full px-7 ring-1 ring-bone/30 transition hover:ring-bone">
                Hire verified brokers
              </Link>
            </div>
          </div>
          <MembershipCard className="mx-auto max-w-xl lg:-rotate-3" name="Your name here" line="Founding member" state="BRN checked by the club" reference="Dubai, UAE" />
        </div>
      </section>

      <section aria-labelledby="check" className="bg-limestone">
        <div className="frame py-16 sm:py-24">
          <H2 id="check" className="max-w-3xl">
            The verified mark means a person checked.
          </H2>
          <Steps
            list={[
              ["You register", "Create your account and write your professional profile: experience, areas, languages and results."],
              ["We check your BRN", "A person at the club compares your broker card with the Dubai Land Department's public register."],
              ["Companies can meet you", "Approved companies find you, or send a private offer. You choose how much they see."],
            ]}
          />
        </div>
      </section>

      <section aria-labelledby="benefits" className="bg-bone">
        <div className="frame grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <H2 id="benefits">What members get</H2>
          <dl className="divide-y divide-ink/12 border-y border-ink/12">
            {benefits.map(([t, b]) => (
              <div key={t} className="grid gap-2 py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <dt className="serif text-2xl leading-tight">{t}</dt>
                <dd className="leading-relaxed text-ink-soft">{b}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="discreet" className="bg-limestone">
        <div className="frame py-16 sm:py-24">
          <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
            <H2 id="discreet">Hear about better roles without anyone knowing it&apos;s you.</H2>
            <p className="leading-relaxed text-ink-soft">
              This is what an approved company sees. In Discreet Mode your name, brokerage, areas and contact details stay hidden until you accept an offer. You can also block any company, including your current employer.
            </p>
          </div>
          <div className="mt-12">
            <SeenBy />
          </div>
          <p className="mt-4 text-sm text-ink-soft">Example profile. Without “offers allowed”, Discreet Mode hides you completely.</p>
        </div>
      </section>

      <section aria-labelledby="roles" className="bg-bone">
        <div className="frame grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <H2 id="roles">Open now</H2>
            <p className="mt-5 max-w-sm leading-relaxed text-ink-soft">These roles are public. Members also see posts that companies share only inside the club.</p>
            <Link href="/brokers-club/opportunities" className="mt-5 inline-flex min-h-11 items-center underline underline-offset-4 hover:text-copper-deep">
              See all opportunities
            </Link>
          </div>
          {roles.length ? (
            <RoleRows list={roles.slice(0, 4)} />
          ) : (
            <p className="self-center border-y border-ink/12 py-8 leading-relaxed text-ink-soft">No public roles today. New ones are added as companies post them.</p>
          )}
        </div>
      </section>

      <section aria-labelledby="companies" className="relative isolate overflow-hidden bg-forest text-bone">
        <div aria-hidden className="facade absolute inset-0 -z-10" />
        <div className="frame grid gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
          <div>
            <H2 id="companies">Hiring? Start with brokers whose registration is checked.</H2>
            <Link href="/brokers-club/companies" className="mt-8 inline-flex min-h-14 items-center rounded-full bg-bone px-7 text-forest transition-colors hover:bg-copper-light">
              Hire verified brokers
            </Link>
          </div>
          <dl className="self-start divide-y divide-bone/15 border-y border-bone/15">
            {[
              ["Post a role", "Publish on the website, or only to members."],
              ["Find brokers", "Filter verified members by specialty, area and experience."],
              ["Send a private offer", "Reach experienced brokers who wouldn't apply in public."],
            ].map(([t, b]) => (
              <div key={t} className="grid gap-1 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="serif text-2xl leading-tight">{t}</dt>
                <dd className="leading-relaxed text-bone/80">{b}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Founder />

      <section aria-labelledby="questions" className="bg-bone">
        <div className="frame grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <H2 id="questions">Questions</H2>
          <Faqs list={clubFaqs} />
        </div>
      </section>
      <FinalCall />
    </>
  );
}
