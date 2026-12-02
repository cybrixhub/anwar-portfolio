import { InView } from "@/components/visuals/InView";
import { TowerElevation } from "@/components/visuals/RealEstateVisuals";
import Link from "next/link";
import Image from "next/image";
import portrait from "../../../public/images/abdullah-portrait-desk.jpg";

const facts: [string, string][] = [
  ["Real estate", "More than 500 companies"],
  ["Retail & trade", "E-commerce · Watches & perfumery · Fashion & design"],
  ["Services", "Shipping & logistics · Healthcare & medical · Food & beverages"],
  ["Location", "Dubai, UAE"],
];

/**
 * Editorial case files. Only verified experience appears here.
 * Add consultancy case studies once engagements are complete and clients approve publication.
 */
export function Experience() {
  return (
    <section aria-labelledby="experience-title" className="relative overflow-hidden bg-limestone py-14 sm:py-20 lg:py-24">
      <InView className="absolute -right-8 top-8 h-60 w-40 text-ink/[0.22] sm:h-80 sm:w-52 lg:right-[3%] lg:h-[26rem] lg:w-[16rem]">
        <TowerElevation className="h-full w-full" />
      </InView>
      <div className="frame relative">
        <div className="grid gap-6 border-t border-ink/15 pt-6 lg:grid-cols-12">
          <p className="label text-copper-deep lg:col-span-3">Experience</p>
          <p className="label text-ink-soft lg:col-span-6">Case files</p>
        </div>

        <h2 id="experience-title" className="serif mt-10 max-w-5xl text-[clamp(3rem,7vw,7rem)] text-ink">
          Credibility earned <em className="text-copper">inside real businesses.</em>
        </h2>

        {/* Case file 01 */}
        <article className="mt-12 grid gap-10 border-t border-ink pt-8 lg:grid-cols-12">
          <header className="lg:col-span-3">
            <p className="label text-copper-deep">Case file 01</p>
            <h3 className="serif mt-4 text-4xl text-ink">Real estate and beyond</h3>
          </header>

          <div className="relative lg:col-span-5">
            <p aria-hidden className="serif outline-text select-none text-[clamp(8rem,22vw,20rem)] leading-[0.75] text-copper">
              500+
            </p>
            <p className="mt-6 max-w-md leading-relaxed text-ink-soft">
              Abdullah has worked with more than 500 real-estate companies, along with businesses across e-commerce, shipping and logistics, healthcare and medical, food and beverages, watches and perfumery, and fashion and design — working directly with owners, sales teams and operations staff.
            </p>
            <p className="label mt-6 text-ink-soft">
              <span className="sr-only">More than 500 companies. </span>Real-estate companies Abdullah has worked with
            </p>
          </div>

          <div className="lg:col-span-4">
            <div className="relative aspect-[4/3] overflow-hidden grayscale-[35%] transition-[filter] duration-700 hover:grayscale-0">
              <Image src={portrait} alt="Abdullah Anwaar at work" fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover object-[50%_28%]" />
            </div>
            <dl className="mt-6">
              {facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-3 border-b border-ink/15 py-3 text-sm">
                  <dt className="label self-center text-ink-soft">{k}</dt>
                  <dd className="text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>

        {/* Case file 02 */}
        <article className="mt-12 grid gap-10 border-t border-ink pt-8 lg:grid-cols-12">
          <header className="lg:col-span-3">
            <p className="label text-copper-deep">Case file 02</p>
            <h3 className="serif mt-4 text-4xl text-ink">The setup framework</h3>
          </header>
          <div className="lg:col-span-6">
            <p className="serif text-3xl leading-tight text-ink sm:text-4xl">
              &ldquo;From Idea to Revenue&rdquo; — a ten-step business setup flow for the UAE, from feasibility report to
              weekly sales reviews.
            </p>
          </div>
          <div className="flex flex-col justify-between gap-6 lg:col-span-3">
            <p className="text-sm leading-relaxed text-ink-soft">
              The working method behind each engagement, with five phases and a concrete deliverable at every step.
            </p>
            <Link href="/#journey" className="label inline-flex min-h-11 items-center self-start text-copper-deep underline decoration-copper-deep underline-offset-[6px] transition-colors hover:text-ink">
              Travel the journey ↗
            </Link>
          </div>
        </article>

        <p className="mt-12 border-t border-ink/15 pt-6 text-sm text-ink-soft">
          Consultancy case studies will be published here as engagements are completed and clients approve.
        </p>
      </div>
    </section>
  );
}
