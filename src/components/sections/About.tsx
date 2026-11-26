import Image from "next/image";
import { ScrollUnmask } from "@/components/animations/ScrollUnmask";
import { WordsReveal } from "@/components/animations/WordsReveal";
import { aboutChapters } from "@/data/content";
import deskPortrait from "../../../public/images/abdullah-portrait-desk.jpg";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-bone py-24 md:py-36">
      <div className="frame">
        <div className="grid gap-6 border-t border-ink/15 pt-6 lg:grid-cols-12">
          <p className="label text-copper-deep lg:col-span-3">(05) — About</p>
          <p className="label text-ink-soft lg:col-span-6">A human story, told briefly</p>
        </div>

        {/* Name and portrait composed as one image: the type overlaps the photograph */}
        <div className="relative mt-16 grid lg:grid-cols-12">
          <h2
            id="about-title"
            className="serif pointer-events-none relative z-10 text-[clamp(4.5rem,17vw,17rem)] leading-[0.8] text-bone mix-blend-difference lg:col-span-12"
          >
            <span className="block">Abdullah</span>
            <span className="block text-right italic">Anwaar</span>
          </h2>
          <ScrollUnmask className="relative -mt-[11vw] aspect-[4/5] w-full sm:w-4/5 lg:col-span-6 lg:col-start-4 lg:w-full">
            <Image
              src={deskPortrait}
              alt="Abdullah Anwaar at his desk in Dubai"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 50vw, 90vw"
              className="object-cover object-[50%_30%]"
            />
          </ScrollUnmask>
        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-12">
          <figure className="lg:col-span-7 lg:col-start-2">
            <WordsReveal
              as="p"
              text="“For around three years, I’ve worked closely with business owners across Dubai.”"
              accent={["owners"]}
              accentClassName="italic text-copper"
              className="serif text-[clamp(2.2rem,4.8vw,4.6rem)] leading-[1] text-ink"
            />
            <figcaption className="label mt-6 text-ink-soft">— Abdullah Anwaar</figcaption>
          </figure>
          <p className="self-end leading-relaxed text-ink-soft lg:col-span-3">
            Abdullah is a Dubai-based business and IT consultant. His perspective comes from years spent inside other
            people&apos;s businesses: implementing systems, sitting with owners and their teams, and seeing exactly where
            things go wrong.
          </p>
        </div>

        <ol className="mt-24 grid gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {aboutChapters.map((c) => (
            <li key={c.numeral} className="group bg-bone p-6 pt-8 transition-colors duration-500 hover:bg-limestone lg:p-8">
              <span className="serif block text-6xl text-copper transition-transform duration-700 group-hover:-translate-y-1">{c.numeral}</span>
              <h3 className="serif mt-8 text-3xl text-ink">{c.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">{c.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-xs text-ink-soft">
          The 500+ figure refers to Abdullah&apos;s previous work with REM. These were not clients of his current
          consultancy.
        </p>
      </div>
    </section>
  );
}
