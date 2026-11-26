import Image from "next/image";
import portrait from "../../../public/images/abdullah-portrait-desk.jpg";

const remFacts: [string, string][] = [
  ["Role", "Business systems implementation"],
  ["Context", "Previous role at REM"],
  ["Sector", "Real estate"],
  ["Location", "Dubai, UAE"],
  ["Duration", "Approximately three years"],
];

/**
 * Editorial case files. Only verified experience appears here.
 * Add consultancy case studies once engagements are complete and clients approve publication.
 */
export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative overflow-hidden bg-limestone py-24 md:py-36">
      <div className="frame">
        <div className="grid gap-6 border-t border-ink/15 pt-6 lg:grid-cols-12">
          <p className="label text-copper-deep lg:col-span-3">(08) — Experience</p>
          <p className="label text-ink-soft lg:col-span-6">Case files</p>
        </div>

        <h2 id="experience-title" className="serif mt-14 max-w-5xl text-[clamp(3rem,7vw,7rem)] text-ink">
          Credibility earned <em className="text-copper">inside real businesses.</em>
        </h2>

        {/* Case file 01 */}
        <article className="mt-20 grid gap-10 border-t border-ink pt-8 lg:grid-cols-12">
          <header className="lg:col-span-3">
            <p className="label text-copper-deep">Case file 01</p>
            <h3 className="serif mt-4 text-4xl text-ink">Business systems for Dubai real estate</h3>
          </header>

          <div className="relative lg:col-span-5">
            <p aria-hidden className="serif outline-text select-none text-[clamp(8rem,22vw,20rem)] leading-[0.75] text-copper">
              500+
            </p>
            <p className="mt-6 max-w-md leading-relaxed text-ink-soft">
              Through his previous work with REM, Abdullah helped implement business systems for more than 500
              real-estate companies — working directly with owners, sales teams and operations staff so the systems were
              actually adopted in day-to-day work.
            </p>
            <p className="label mt-6 text-ink-soft">
              <span className="sr-only">More than 500 companies. </span>Attribution: previous role at REM · not clients
              of the current consultancy
            </p>
          </div>

          <div className="lg:col-span-4">
            <div className="relative aspect-[4/3] overflow-hidden grayscale-[35%] transition-[filter] duration-700 hover:grayscale-0">
              <Image src={portrait} alt="Abdullah Anwaar at work" fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover object-[50%_28%]" />
            </div>
            <dl className="mt-6">
              {remFacts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7rem_1fr] border-b border-ink/15 py-2.5 text-sm">
                  <dt className="label self-center text-ink-soft">{k}</dt>
                  <dd className="text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>

        {/* Case file 02 */}
        <article className="mt-16 grid gap-10 border-t border-ink pt-8 lg:grid-cols-12">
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
            <a href="#journey" className="label self-start border-b border-copper-deep pb-1 text-copper-deep transition-colors hover:text-ink">
              Travel the journey ↗
            </a>
          </div>
        </article>

        <p className="mt-16 border-t border-ink/15 pt-6 text-sm text-ink-soft">
          Consultancy case studies will be published here as engagements are completed and clients approve.
        </p>
      </div>
    </section>
  );
}
