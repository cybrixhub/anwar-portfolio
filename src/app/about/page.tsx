import type { Metadata } from "next";
import Image from "next/image";
import { WordsReveal } from "@/components/animations/WordsReveal";
import { Experience } from "@/components/sections/Experience";
import { ConsultCta } from "@/components/ui/ConsultCta";
import { SectionTag } from "@/components/ui/SectionTag";
import { aboutChapters } from "@/data/content";
import { site } from "@/lib/site";
import deskPortrait from "../../../public/images/abdullah-portrait-desk.jpg";
import smilePortrait from "../../../public/images/abdullah-portrait-smile.jpg";

export const metadata: Metadata = {
  title: "About Abdullah",
  description:
    "Meet Abdullah Anwaar: real experience in Dubai across technology, business services and real estate, and a consultancy built on one belief — keep your word.",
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
        <div className="frame relative grid gap-10 pb-16 pt-10 sm:pt-14 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pb-24 lg:pt-20">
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
                  Anwaar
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
                alt="Abdullah Anwaar at his desk in Dubai"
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
      <section aria-labelledby="words-title" className="bg-bone py-20 sm:py-28 lg:py-36">
        <div className="frame">
          <SectionTag index="01" label="In his words" note="Real experience in Dubai" />
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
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
                  Over the past three years, I&apos;ve worked in technology, business services, and real estate, with
                  businesses in industries including real estate, e-commerce, health and fitness, shipping, and logistics.
                </p>
                <p>
                  Along the way, I met business owners who struggled with unreliable providers, wasted time, and broken
                  promises. Those experiences inspired me to build this consultancy around one simple belief.
                </p>
              </div>
              <p className="serif mt-10 text-3xl text-ink">Because your business deserves more than empty promises.</p>
              <p className="label mt-4 text-ink-soft">— Abdullah Anwaar</p>
            </div>
            <figure className="relative mx-auto w-full max-w-xs lg:col-span-3 lg:col-start-10 lg:max-w-none lg:self-end">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image src={smilePortrait} alt="Abdullah Anwaar" fill sizes="(min-width: 1024px) 22vw, 70vw" className="object-cover object-top" />
              </div>
              <figcaption className="label mt-3 text-ink-soft">Dubai, UAE</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Dubai journey */}
      <section aria-labelledby="journey-title" className="bg-limestone py-20 sm:py-28">
        <div className="frame">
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
          <p className="mt-6 text-sm text-ink-soft">
            The 500+ figure refers to Abdullah&apos;s previous work with REM. These were not clients of his current
            consultancy.
          </p>
        </div>
      </section>

      {/* Founding principle + client relationships */}
      <section aria-labelledby="principle-title" className="relative overflow-hidden bg-forest py-20 text-bone sm:py-28 lg:py-36">
        <div aria-hidden className="facade absolute inset-0" />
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
