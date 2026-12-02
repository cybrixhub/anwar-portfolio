import { InfinityBridge, AinDubai } from "@/components/visuals/DubaiScenes";
import { InView } from "@/components/visuals/InView";
import { MetroLine, BurjTower } from "@/components/visuals/RealEstateVisuals";
import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { ProcessScroller } from "@/components/process/ProcessScroller";
import { ConsultCta } from "@/components/ui/ConsultCta";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTag } from "@/components/ui/SectionTag";
import { comparisonColumns, comparisonNote, comparisonRows, processSteps } from "@/data/content";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "Get the right support for your Dubai business in five simple steps: tell us what you need, get a clear plan, choose your support, let us coordinate the work, and stay focused on your business.",
  alternates: { canonical: "/how-it-works" },
};

function Mark({ yes, dark }: { yes: boolean; dark?: boolean }) {
  return yes ? (
    <span className="inline-flex items-center gap-1.5">
      <Check aria-hidden className={`size-4 ${dark ? "text-copper-light" : "text-forest"}`} />
      <span>Yes</span>
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 opacity-60">
      <Minus aria-hidden className="size-4" />
      <span className="sr-only">No</span>
    </span>
  );
}

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        tone="dark"
        eyebrow="How it works"
        visual={
          <InView className="absolute inset-x-0 bottom-2 h-28 text-bone/[0.2] sm:h-40">
            <MetroLine className="h-full w-full" />
          </InView>
        }
        title={
          <>
            Five simple steps. <em className="block text-copper-light">One contact.</em>
          </>
        }
        intro="Get the right support for your Dubai business — from the first conversation to coordinated delivery."
      />

      <section aria-labelledby="steps-title" className="relative isolate overflow-hidden bg-bone py-14 sm:py-20">
        <InView className="-z-10 absolute -right-6 top-8 h-72 w-32 text-ink/[0.22] sm:h-96 sm:w-44 lg:right-[3%] lg:h-[30rem] lg:w-52">
          <BurjTower className="h-full w-full" />
        </InView>
        <div className="frame">
          <SectionTag index="01" label="The process" note="Scroll through each step" />
          <h2 id="steps-title" className="sr-only">
            The five steps
          </h2>
          <div className="mt-10">
            <ProcessScroller steps={processSteps} />
          </div>
        </div>
      </section>

      <section aria-labelledby="compare-title" className="relative isolate overflow-hidden bg-limestone py-14 sm:py-20">
        <InView className="-z-10 absolute inset-x-0 bottom-0 h-28 text-ink/[0.2] sm:h-40">
          <InfinityBridge className="h-full w-full" />
        </InView>
        <div className="frame">
          <SectionTag index="02" label="Comparison" note="Why manage multiple providers?" />
          <h2 id="compare-title" className="serif mt-12 max-w-4xl text-[clamp(2.3rem,5.4vw,5rem)] leading-[0.95] text-ink">
            Why manage multiple providers when one contact can <em className="text-copper-deep">coordinate them?</em>
          </h2>

          {/* Desktop: full table */}
          <div className="mt-12 hidden overflow-hidden ring-1 ring-ink/12 md:block">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Comparison of support models</caption>
              <thead>
                <tr className="bg-ink text-bone">
                  <th scope="col" className="p-5 font-medium">What matters to your business</th>
                  {comparisonColumns.map((c, i) => (
                    <th key={c} scope="col" className={`p-5 font-medium ${i === 0 ? "bg-forest" : ""}`}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((r) => (
                  <tr key={r.label} className="border-t border-ink/10 bg-bone">
                    <th scope="row" className="p-5 font-normal text-ink">{r.label}</th>
                    {r.values.map((v, i) => (
                      <td key={i} className={`p-5 ${i === 0 ? "bg-forest/[0.06] font-medium text-ink" : "text-ink-soft"}`}>
                        <Mark yes={v} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile: the three alternatives score identically in the source, so they share one column */}
          <div className="mt-10 md:hidden">
            <div className="grid grid-cols-[1fr_5.5rem_5.5rem] gap-2 border-b border-ink/20 pb-3 text-xs font-medium text-ink">
              <span>What matters</span>
              <span className="text-forest">Abdullah</span>
              <span>Agencies, freelancers or DIY</span>
            </div>
            <ul>
              {comparisonRows.map((r) => (
                <li key={r.label} className="grid grid-cols-[1fr_5.5rem_5.5rem] items-center gap-2 border-b border-ink/12 py-4 text-sm">
                  <span className="text-ink">{r.label}</span>
                  <Mark yes={r.values[0]} />
                  <Mark yes={r.values[1]} />
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-ink-soft">{comparisonNote}</p>
        </div>
      </section>

      <ConsultCta
        visual={<AinDubai className="h-full w-full" />}
        title={
          <>
            Step one is <em className="text-copper-light">a conversation.</em>
          </>
        }
        body="Book a consultation with Abdullah and tell us about your business, your goals, and the challenges you're facing."
        secondary={{ label: "Browse services", href: "/services" }}
      />
    </>
  );
}
