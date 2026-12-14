import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ApplyForm } from "@/components/careers/ApplyForm";
import { EmployerForm } from "@/components/careers/EmployerForm";
import { JobBoard } from "@/components/careers/JobBoard";
import { ReadinessCheck } from "@/components/careers/ReadinessCheck";
import { WordsReveal } from "@/components/animations/WordsReveal";
import { SectionTag } from "@/components/ui/SectionTag";
import { BrnCard, HiringSkyline, OfferEnvelope, OpenDoor, TalentOrbit } from "@/components/visuals/CareerScenes";
import { InView } from "@/components/visuals/InView";
import { brokerPath, jobCategories } from "@/data/brokerJobs";
import { getPublicOpportunities } from "@/lib/club/db";
import { getContent, getFormOptions } from "@/lib/server/data";

export const metadata: Metadata = {
  title: "Opportunities for Real Estate Brokers in Dubai",
  description:
    "Open roles for real estate brokers in Dubai, from approved companies and The Brokers Club: off-plan, secondary, leasing, commercial and prime.",
  alternates: { canonical: "/careers" },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default async function CareersPage() {
  const [jobs, options, content] = await Promise.all([getPublicOpportunities(), getFormOptions(), getContent()]);
  const communities = options.areas;
  const careerFaqs = content.careerFaqs;
  const applyOptions = {
    // Company posts take applications from signed-in members, so the public form lists only the club's own roles
    roles: jobs.filter((j) => !j.companyId).map((j) => ({ id: j.id, title: j.title })),
    experienceLevels: options.experienceLevels,
    brnStatuses: options.brnStatuses,
    visaStatuses: options.visaStatuses,
  };
  const stats = [
    [String(jobs.length), "Open roles"],
    [String(jobCategories.length), "Specialities"],
    [String(communities.length), "Communities"],
  ];
  return (
    <>
      {/* Hero */}
      <section aria-labelledby="careers-title" className="relative isolate overflow-hidden bg-forest text-bone">
        <div aria-hidden className="facade absolute inset-0 -z-10" />
        <div aria-hidden className="absolute -right-40 -top-40 -z-10 size-[36rem] rounded-full bg-copper/20 blur-[120px]" />
        <InView className="-z-10 absolute -right-24 bottom-16 w-[26rem] text-bone/[0.2] sm:w-[34rem] lg:right-[2%] lg:bottom-20 lg:w-[44rem]">
          <HiringSkyline className="h-auto w-full" />
        </InView>
        <div className="frame grid gap-12 pb-12 pt-12 sm:pt-16 lg:grid-cols-12 lg:pb-16 lg:pt-20">
          <div className="lg:col-span-8">
            <p className="label fade-up flex items-center gap-3 text-sage" style={d(50)}>
              <span aria-hidden className="h-px w-8 bg-sage" />
              Opportunities · Dubai
            </p>
            <h1 id="careers-title" className="serif mt-6 text-[clamp(2.9rem,10vw,8rem)] leading-[0.9]">
              <span className="line-mask">
                <span style={d(120)}>Opportunities for</span>
              </span>
              <span className="line-mask">
                <span style={d(260)}>
                  brokers in <em className="text-copper-light">Dubai.</em>
                </span>
              </span>
            </h1>
            <p className="fade-up mt-8 max-w-2xl text-base leading-relaxed text-bone/85 sm:text-lg" style={d(450)}>
              {content.careersIntro}
            </p>
            <div className="fade-up mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center" style={d(600)}>
              <a
                href="#roles"
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-copper px-8 text-sm font-medium text-bone transition-colors hover:bg-copper-deep"
              >
                Browse roles <ArrowDown aria-hidden className="size-4 transition-transform group-hover:translate-y-0.5" />
              </a>
              <a href="#talent-pool" className="inline-flex min-h-14 items-center justify-center rounded-full border border-bone/30 px-8 text-sm transition-colors hover:border-bone">
                Join the talent pool
              </a>
              <a href="#employers" className="label inline-flex min-h-11 items-center gap-2 text-copper-light sm:ml-3">
                Hiring brokers? <ArrowUpRight aria-hidden className="size-4" />
              </a>
            </div>
          </div>
          <dl className="fade-up grid grid-cols-3 gap-px self-end overflow-hidden border border-bone/15 bg-bone/15 lg:col-span-4 lg:grid-cols-1" style={d(750)}>
            {stats.map(([n, l]) => (
              <div key={l} className="bg-forest/90 p-4 backdrop-blur sm:p-6">
                <dt className="label text-bone/65">{l}</dt>
                <dd className="serif mt-2 text-4xl text-copper-light sm:text-5xl">{n}</dd>
              </div>
            ))}
          </dl>
        </div>
        {/* Communities ticker */}
        <div className="border-t border-bone/15 py-5" aria-label="Communities covered">
          <div className="marquee flex w-max gap-10">
            {[...communities, ...communities].map((a, i) => (
              <span key={i} aria-hidden={i >= communities.length} className="serif flex items-center gap-10 whitespace-nowrap text-2xl text-bone/70 sm:text-3xl">
                {a}
                <span aria-hidden className="size-1.5 rounded-full bg-copper-light" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Board */}
      <section id="roles" aria-labelledby="roles-title" className="relative scroll-mt-16 bg-bone py-14 sm:py-20 lg:scroll-mt-20">
        <div className="frame">
          <SectionTag index="01" label="Open roles" note="Filter by speciality, community, experience and licence" />
          <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-end">
            <WordsReveal
              as="h2"
              id="roles-title"
              text="Find the desk that fits you."
              accent={["fits", "you."]}
              accentClassName="italic text-copper-deep"
              className="serif text-[clamp(2.6rem,6.5vw,6rem)] leading-[0.94] text-ink lg:col-span-8"
            />
            <p className="max-w-md leading-relaxed text-ink-soft lg:col-span-4">
              Pick a speciality, narrow by community or search by language. Save roles to compare, then open one to see the
              details and apply.
            </p>
          </div>
          <div className="mt-12">
            <JobBoard jobs={jobs} areas={communities} options={applyOptions} />
          </div>
        </div>
      </section>

      {/* BRN path + readiness */}
      <section aria-labelledby="path-title" className="relative isolate overflow-hidden bg-limestone py-14 sm:py-20 lg:py-24">
        <InView className="-z-10 absolute -right-16 top-10 w-64 text-ink/[0.22] sm:w-80 lg:right-[3%] lg:w-[26rem]">
          <BrnCard className="h-auto w-full" />
        </InView>
        <div className="frame">
          <SectionTag index="02" label="Becoming a broker" note="The licence route in Dubai" />
          <WordsReveal
            as="h2"
            id="path-title"
            text="From first course to BRN card."
            accent={["BRN", "card."]}
            accentClassName="italic text-copper-deep"
            className="serif mt-10 max-w-4xl text-[clamp(2.6rem,6.5vw,6rem)] leading-[0.94] text-ink"
          />
          <ol className="mt-14 grid gap-px overflow-hidden bg-ink/12 ring-1 ring-ink/12 sm:grid-cols-2 lg:grid-cols-4">
            {brokerPath.map((s, i) => (
              <li key={s.title} className="group relative bg-limestone p-6 transition-colors duration-500 hover:bg-bone sm:p-8">
                <span className="serif outline-text block text-7xl leading-none text-copper-deep">0{i + 1}</span>
                <h3 className="serif mt-8 text-3xl leading-tight text-ink">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{s.body}</p>
                <span aria-hidden className="absolute bottom-0 left-0 h-0.5 w-0 bg-copper transition-all duration-700 group-hover:w-full" />
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs text-ink-soft">Requirements can change — always confirm the current process with DLD and RERA.</p>
          <div className="mt-14">
            <ReadinessCheck />
          </div>
        </div>
      </section>

      {/* Talent pool */}
      <section id="talent-pool" aria-labelledby="pool-title" className="relative isolate scroll-mt-16 overflow-hidden bg-forest-deep py-14 text-bone sm:py-20 lg:scroll-mt-20 lg:py-24">
        <div aria-hidden className="facade absolute inset-0 -z-10" />
        <InView className="-z-10 absolute -left-24 bottom-6 w-72 text-bone/[0.18] sm:w-96 lg:-left-10 lg:bottom-10 lg:w-[30rem]">
          <TalentOrbit className="h-auto w-full" />
        </InView>
        <div className="frame grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionTag index="03" label="Talent pool" tone="dark" />
            <WordsReveal as="h2" id="pool-title" text="No perfect role yet? Be first in line." accent={["first", "in", "line."]} accentClassName="italic text-copper-light" className="serif mt-10 text-[clamp(2.6rem,5.5vw,5.2rem)] leading-[0.95]" />
            <p className="mt-6 max-w-md leading-relaxed text-bone/80">
              Share your experience once. When a brokerage in the network needs someone like you, you&apos;ll be considered —
              whether you hold a BRN today or are just starting out.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-bone/80">
              {["One application, many brokerages", "Entry-level and senior roles", "Guidance on the BRN route"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span aria-hidden className="size-1.5 rounded-full bg-copper-light" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <div className="border border-bone/15 bg-forest/70 p-6 backdrop-blur sm:p-10">
              <ApplyForm tone="dark" options={applyOptions} />
            </div>
          </div>
        </div>
      </section>

      {/* Employers */}
      <section id="employers" aria-labelledby="employers-title" className="relative isolate scroll-mt-16 overflow-hidden bg-limestone py-14 sm:py-20 lg:scroll-mt-20 lg:py-24">
        <InView className="-z-10 absolute -right-16 top-8 w-60 text-ink/[0.2] sm:w-80 lg:right-[3%] lg:w-[24rem]">
          <OfferEnvelope className="h-auto w-full" />
        </InView>
        <div className="frame grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionTag index="04" label="For brokerages" />
            <WordsReveal as="h2" id="employers-title" text="Hiring brokers? Tell us who you need." accent={["who", "you", "need."]} accentClassName="italic text-copper-deep" className="serif mt-10 text-[clamp(2.6rem,5.5vw,5.2rem)] leading-[0.95] text-ink" />
            <p className="mt-6 max-w-md leading-relaxed text-ink-soft">
              Share the roles, communities and languages you&apos;re hiring for. Abdullah&apos;s team will get back to you to
              understand the brief and introduce suitable brokers.
            </p>
          </div>
          <div className="lg:col-span-7">
            <EmployerForm hiringSizes={options.hiringSizes} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="careers-faq-title" className="relative isolate overflow-hidden bg-bone py-14 sm:py-20">
        <InView className="-z-10 absolute -left-10 bottom-0 hidden h-80 w-60 text-ink/[0.2] md:block lg:left-[3%] lg:h-[26rem] lg:w-[20rem]">
          <OpenDoor className="h-full w-full" />
        </InView>
        <div className="frame grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionTag index="05" label="Questions" />
            <h2 id="careers-faq-title" className="serif mt-10 text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.95] text-ink">
              Broker careers, <em className="text-copper-deep">answered.</em>
            </h2>
          </div>
          <div className="divide-y divide-ink/12 border-y border-ink/12 lg:col-span-8">
            {careerFaqs.map((f) => (
              <details key={f.q} className="faq group">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg text-ink sm:text-xl [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full border border-ink/20 text-copper-deep transition-transform duration-500 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
