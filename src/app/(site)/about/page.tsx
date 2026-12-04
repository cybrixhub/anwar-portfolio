import { EmiratesTowers, FlightPath, PromiseLinks } from "@/components/visuals/DubaiScenes";
import { InView } from "@/components/visuals/InView";
import { ArchArcade } from "@/components/visuals/RealEstateVisuals";
import type { Metadata } from "next";
import Image from "next/image";
import { WordsReveal } from "@/components/animations/WordsReveal";
import { Experience } from "@/components/sections/Experience";
import { ConsultCta } from "@/components/ui/ConsultCta";
import { SectionTag } from "@/components/ui/SectionTag";
import { aboutChapters } from "@/data/content";
import { site } from "@/lib/site";
import deskPortrait from "../../../../public/images/abdullah-portrait-desk.jpg";
import smilePortrait from "../../../../public/images/abdullah-portrait-smile.jpg";

export const metadata: Metadata = {
  title: "About Abdullah",
  description:
    "Meet Abdullah Anwar: real experience in Dubai across technology, business services and real estate, and a consultancy built on one belief — keep your word.",
  alternates: { canonical: "/about" },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

const commitments = [
  { title: "Understand your needs", body: "Every engagement starts with your business, your goals and the challenges you're facing." },
  { title: "Connect the right specialists", body: "Introductions are based on what your project needs, not on a fixed package." },
  { title: "Coordinate what's agreed", body: "Abdullah takes responsibility for coordinating the work you agree on and following up on commitments." },
  { title: "Stay reachable", body: "One main contact you can ask for an update — instead of chasing several providers." },
];

export default function AboutPage() {
  return (
    <>
      {/* Opening: name and portrait sit side by side, never on top of each other */}
      <section className="relative overflow-hidden bg-limestone">
        <div aria-hidden className="facade-dark absolute inset-0" />
        <InView className="absolute inset-x-0 bottom-0 h-32 text-ink/[0.22] sm:h-44">
        <EmiratesTowers className="h-full w-full" />
      </InView>
        <div className="frame relative grid gap-10 pb-16 pt-10 sm:pt-14 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pb-16 lg:pt-14">
          <div className="lg:col-span-7">
            <p className="label fade-up flex items-center gap-3 text-copper-deep" style={d(50)}>
              <span aria-hidden className="h-px w-8 bg-copper-deep" />
              About Abdullah
            </p>
            <h1 className="serif mt-6 text-[clamp(4rem,15vw,13rem)] leading-[0.8] text-ink">
              <span className="line-mask">
                <span style={d(120)}>Abdullah</span>
              </span>
              <span className="line-mask">
                <span className="italic text-copper-deep" style={d(260)}>
                  Anwar
                </span>
              </span>
            </h1>
            <p className="fade-up mt-8 max-w-xl text-lg leading-relaxed text-ink-soft" style={d(450)}>
              {site.role} in Dubai. Real experience in a new market — and a commitment to keeping his word.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="hero-unveil relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={deskPortrait}
                alt="Abdullah Anwar at his desk in Dubai"
                fill
                preload
                placeholder="blur"
                sizes="(min-width: 1024px) 38vw, 92vw"
                className="object-cover object-[50%_28%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* In his words (PDF page 7) */}
      <section aria-labelledby="words-title" className="relative isolate overflow-hidden bg-bone py-14 sm:py-20 lg:py-24">
        <InView className="-z-10 absolute inset-x-0 bottom-0 h-28 text-ink/[0.2] sm:h-40">
          <ArchArcade className="h-full w-full" />
        </InView>
        <div className="frame">
          <SectionTag index="01" label="In his words" note="Real experience in Dubai" />
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 id="words-title" className="sr-only">
                Abdullah in his own words
              </h2>
              <WordsReveal
                as="p"
                text="“I came to Dubai from abroad, so I know how difficult it can be to find your way in a new market.”"
                accent={["new", "market.”"]}
                accentClassName="italic text-copper-deep"
                className="serif text-[clamp(2.2rem,5vw,4.6rem)] leading-[1] text-ink"
              />
              <div className="mt-10 grid gap-6 text-lg leading-relaxed text-ink-soft md:grid-cols-2">
                <p>
                  Over the past three years, I&apos;ve worked in technology, business services, and real estate — with more
                  than 500 real-estate companies and businesses across e-commerce, shipping and logistics, healthcare and medical, food and beverages, watches and perfumery, and fashion and design.
                </p>
                <p>
                  Along the way, I met business owners who struggled with unreliable providers, wasted time, and broken
                  promises. Those experiences inspired me to build this consultancy around one simple belief.
                </p>
              </div>
              <p className="serif mt-10 text-3xl text-ink">Because your business deserves more than empty promises.</p>
              <p className="label mt-4 text-ink-soft">— Abdullah Anwar</p>
            </div>
            <figure className="relative mx-auto w-full max-w-xs lg:col-span-4 lg:col-start-9 lg:max-w-none">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image src={smilePortrait} alt="Abdullah Anwar" fill sizes="(min-width: 1024px) 30vw, 70vw" className="object-cover object-top" />
              </div>
              <figcaption className="label mt-3 text-ink-soft">Dubai, UAE</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Dubai journey */}
      <section aria-labelledby="journey-title" className="relative overflow-hidden bg-limestone py-14 sm:py-20">
        <InView className="absolute -right-10 top-4 w-60 text-ink/[0.24] sm:w-72 lg:right-[3%] lg:w-[24rem]">
        <FlightPath className="h-auto w-full" />
      </InView>
        <div className="frame relative">
          <SectionTag index="02" label="The Dubai journey" note="From technology to a consultancy" />
          <h2 id="journey-title" className="serif mt-12 max-w-4xl text-[clamp(2.4rem,5.6vw,5.4rem)] leading-[0.95] text-ink">
            Problems beyond his role became <em className="text-copper-deep">the reason for his work.</em>
          </h2>
          <ol className="mt-14 grid gap-px bg-ink/12 sm:grid-cols-2 lg:grid-cols-4">
            {aboutChapters.map((c) => (
              <li key={c.numeral} className="group bg-limestone p-6 pt-8 transition-colors duration-500 hover:bg-bone lg:p-8">
                <span className="serif block text-6xl text-copper-deep transition-transform duration-700 group-hover:-translate-y-1">{c.numeral}</span>
                <h3 className="serif mt-8 text-3xl text-ink">{c.title}</h3>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">{c.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Founding principle + client relationships */}
      <section aria-labelledby="principle-title" className="relative overflow-hidden bg-forest py-14 text-bone sm:py-20 lg:py-24">
        <div aria-hidden className="facade absolute inset-0" />
        <InView className="absolute right-[3%] top-14 hidden h-[24rem] w-[17rem] text-bone/[0.2] md:block">
        <PromiseLinks className="h-full w-full" />
      </InView>
        <div className="frame relative">
          <SectionTag index="03" label="The founding principle" note="How he works with clients" tone="dark" />
          <div className="mt-12 grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 id="principle-title" className="serif text-[clamp(3.6rem,11vw,10rem)] leading-[0.85]">
                Keep your <em className="text-copper-light">word.</em>
              </h2>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-bone/85">
                Understand your needs, connect you with the right specialists, and take responsibility for coordinating
                the work you agree on.
              </p>
            </div>
            <ol className="lg:col-span-6">
              {commitments.map((c, i) => (
                <li key={c.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-bone/20 py-6 last:border-b">
                  <span className="serif text-3xl text-copper-light">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="serif text-2xl sm:text-3xl">{c.title}</h3>
                    <p className="mt-2 leading-relaxed text-bone/75">{c.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Experience />

      <ConsultCta secondary={{ label: "See how it works", href: "/how-it-works" }} />
    </>
  );
}
