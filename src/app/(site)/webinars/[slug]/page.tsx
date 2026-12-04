import { MicWave, CompassRose, CayanTwist, AtlantisArch, CoffeeDallah } from "@/components/visuals/DubaiScenes";
import { InView } from "@/components/visuals/InView";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { SectionTag } from "@/components/ui/SectionTag";
import { JsonLd } from "@/components/ui/JsonLd";
import { ScheduleList } from "@/components/webinars/ScheduleList";
import { getWebinar, webinars } from "@/data/webinars";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return webinars.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps<"/webinars/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const w = getWebinar(slug);
  if (!w) return {};
  return {
    title: w.title,
    description: w.intro,
    alternates: { canonical: `/webinars/${w.slug}` },
    openGraph: { title: `${w.title} — Webinar with ${site.name}`, description: w.intro, images: [{ url: w.portrait.src, alt: w.portraitAlt }] },
  };
}

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default async function WebinarPage({ params }: PageProps<"/webinars/[slug]">) {
  const { slug } = await params;
  const w = getWebinar(slug);
  if (!w) notFound();

  const forest = w.theme === "forest";
  const heroBg = forest ? "bg-forest" : "bg-copper-deep";
  const other = webinars.find((x) => x.slug !== w.slug)!;

  return (
    <>
      {/* Event structured data is only valid with a confirmed start date */}
      {w.schedule.date && (
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "EducationEvent",
          name: w.title,
          description: w.intro,
          image: `${site.url}${w.portrait.src}`,
          performer: { "@type": "Person", name: site.name },
          organizer: { "@type": "Person", name: site.name, url: site.url },
          startDate: w.schedule.date,
          eventStatus: "https://schema.org/EventScheduled",
        }}
      />
      )}

      {/* Hero: title column + presenter portrait, never overlapping */}
      <section className={`relative overflow-hidden text-bone ${heroBg}`}>
        <div aria-hidden className="facade absolute inset-0" />
        <InView className="absolute bottom-6 left-[46%] hidden h-[78%] aspect-[320/380] text-bone/[0.2] lg:block">
        <MicWave className="h-full w-full" />
      </InView>
        <div className="frame relative grid gap-10 pb-14 pt-10 sm:pt-14 lg:grid-cols-12 lg:items-end lg:pb-20 lg:pt-20">
          <div className="lg:col-span-7">
            <Link href="/webinars" className="label fade-up inline-flex min-h-11 items-center text-bone/75 hover:text-bone" style={d(0)}>
              ← All webinars
            </Link>
            <p className="label fade-up mt-8 text-bone/80" style={d(80)}>
              Webinar {w.number} · Educational session
            </p>
            <h1 className="serif mt-5 text-[clamp(2.8rem,8vw,7.4rem)] leading-[0.9]">
              <span className="line-mask">
                <span style={d(150)}>{w.title}</span>
              </span>
            </h1>
            <p className="fade-up mt-7 max-w-xl text-lg leading-relaxed text-bone/85" style={d(400)}>
              {w.intro}
            </p>
            <div className="fade-up mt-9 flex flex-col gap-3 sm:flex-row" style={d(550)}>
              <Link
                href={`/webinars/${w.slug}/register`}
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-bone px-8 text-sm font-medium text-ink transition-colors hover:bg-limestone"
              >
                Register now
                <ArrowUpRight aria-hidden className="size-4" />
              </Link>
              <a href="#topics" className="inline-flex min-h-14 items-center justify-center rounded-full border border-bone/35 px-7 text-sm hover:border-bone">
                See what&apos;s covered
              </a>
            </div>
          </div>
          <figure className="hero-unveil lg:col-span-4 lg:col-start-9">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image src={w.portrait} alt={w.portraitAlt} fill preload placeholder="blur" sizes="(min-width: 1024px) 30vw, 92vw" className="object-cover object-[50%_22%]" />
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-t border-bone/25 pt-4">
              <span className="serif text-2xl">{site.name}</span>
              <span className="label text-bone/75">Presenter</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Logistics + objectives */}
      <section aria-labelledby="learn-title" className="relative isolate overflow-hidden bg-bone py-12 sm:py-16">
        <InView className="-z-10 absolute -right-20 top-6 w-64 text-ink/[0.18] lg:right-[2%] lg:w-[22rem]">
          <CompassRose className="h-auto w-full" />
        </InView>
        <div className="frame grid gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="label text-copper-deep">Session details</p>
              <div className="mt-4">
                <ScheduleList schedule={w.schedule} />
              </div>
              <p className="mt-4 text-xs leading-relaxed text-ink-soft">Details are published here as soon as they are confirmed.</p>
            </div>
          </aside>
          <div className="lg:col-span-8">
            <SectionTag index="01" label="What you'll learn" />
            <h2 id="learn-title" className="sr-only">
              Learning objectives
            </h2>
            <ol className="mt-10 space-y-px bg-ink/10">
              {w.objectives.map((o, i) => (
                <li key={o} className="grid grid-cols-[3rem_1fr] items-baseline gap-4 bg-bone py-5">
                  <span className="serif text-3xl text-copper-deep">{String(i + 1).padStart(2, "0")}</span>
                  <span className="serif text-2xl leading-snug text-ink sm:text-3xl">{o}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Topics */}
      <section id="topics" aria-labelledby="topics-title" className="relative isolate scroll-mt-24 overflow-hidden bg-limestone py-12 sm:py-16">
        <InView className="-z-10 absolute -right-6 top-6 h-72 w-32 text-ink/[0.2] sm:h-96 sm:w-40 lg:right-[3%] lg:h-[28rem] lg:w-48">
          <CayanTwist className="h-full w-full" />
        </InView>
        <div className="frame">
          <SectionTag index="02" label="Key discussion topics" note={`${w.topics.length} areas`} />
          <h2 id="topics-title" className="serif mt-10 max-w-3xl text-[clamp(2.2rem,5vw,4.6rem)] leading-[0.95] text-ink">
            What the session <em className="text-copper-deep">covers.</em>
          </h2>
          <ul className={`mt-10 grid gap-px bg-ink/12 sm:grid-cols-2 ${w.topics.length % 5 === 0 ? "xl:grid-cols-5" : "xl:grid-cols-4"}`}>
            {w.topics.map((t, i) => (
              <li key={t.title} className="group bg-limestone p-6 transition-colors duration-500 hover:bg-bone sm:p-8 xl:p-6">
                <span className="label text-copper-deep">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="serif mt-4 text-2xl leading-tight text-ink sm:text-3xl">{t.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{t.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Audience */}
      <section aria-labelledby="audience-title" className="relative overflow-hidden bg-ink py-12 text-bone sm:py-16">
        <InView className="absolute inset-x-0 bottom-0 h-32 text-bone/[0.2] sm:h-44">
        <AtlantisArch className="h-full w-full" />
      </InView>
        <div className="frame relative grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionTag index="03" label="Who should attend" tone="dark" />
            <h2 id="audience-title" className="serif mt-10 text-[clamp(2.2rem,5vw,4.4rem)] leading-[0.95]">
              Made for people <em className="text-copper-light">at this stage.</em>
            </h2>
          </div>
          <ul className="lg:col-span-6 lg:col-start-7">
            {w.audience.map((a) => (
              <li key={a} className="flex gap-4 border-b border-bone/15 py-5 text-lg">
                <Check aria-hidden className="mt-1 size-5 shrink-0 text-copper-light" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Register band */}
      <section className={`relative isolate overflow-hidden py-12 text-bone sm:py-16 ${heroBg}`}>
        <InView className="-z-10 absolute inset-x-0 bottom-0 h-32 text-bone/[0.2] sm:h-44">
          <CoffeeDallah className="h-full w-full" />
        </InView>
        <div className="frame grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 className="serif text-[clamp(2.4rem,6vw,5.4rem)] leading-[0.92]">Reserve your place.</h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-bone/80">{w.disclaimer}</p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-4">
            <Link
              href={`/webinars/${w.slug}/register`}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-bone px-8 text-sm font-medium text-ink hover:bg-limestone"
            >
              Register for this webinar
              <ArrowUpRight aria-hidden className="size-4" />
            </Link>
            <Link href={`/webinars/${other.slug}`} className="inline-flex min-h-11 items-center justify-center text-center text-sm text-bone/80 underline underline-offset-4 hover:text-bone">
              Also see: {other.title}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
