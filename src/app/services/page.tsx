import { AbraBoats, Balloons } from "@/components/visuals/DubaiScenes";
import { InView } from "@/components/visuals/InView";
import { VillaRow } from "@/components/visuals/RealEstateVisuals";
import type { Metadata } from "next";
import Link from "next/link";
import { ServiceChapterBlock } from "@/components/services/ServiceChapterBlock";
import { ConsultCta } from "@/components/ui/ConsultCta";
import { PageHero } from "@/components/ui/PageHero";
import { catalogueNote, services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Business setup, office and infrastructure, marketing and growth, people and sales, and flexible support in Dubai — coordinated through one point of contact.",
  alternates: { canonical: "/services" },
};

const variants = ["index", "split", "feature", "rows", "trio"] as const;

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        visual={
          <InView className="absolute inset-x-0 bottom-0 h-32 text-ink/[0.22] sm:h-44">
            <VillaRow className="h-full w-full" />
          </InView>
        }
        title={
          <>
            From company setup <em className="text-copper-deep">to sales.</em>
          </>
        }
        intro="Whether you're starting a company or growing an existing business in Dubai, Abdullah helps you find the right specialists and coordinates the services you need to move forward."
        aside={
          <div className="border-l-2 border-copper pl-5 text-sm leading-relaxed text-ink-soft">
            <p className="font-medium text-ink">How the work is shared</p>
            <p className="mt-2">
              Abdullah is your main contact: he plans, connects and coordinates. Each specialist handles their own area of
              work, with responsibilities confirmed when the scope is agreed.
            </p>
          </div>
        }
      />

      {/* Department index: horizontal scroller on phones, sticky under the header */}
      <nav aria-label="Service departments" className="sticky top-16 z-30 border-b border-ink/12 bg-bone/95 backdrop-blur lg:top-20">
        <ul className="frame flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {services.map((s) => (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-ink/20 px-4 text-sm text-ink transition-colors hover:border-ink hover:bg-ink hover:text-bone"
              >
                <span className="font-serif text-copper-deep">{s.index}</span>
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {services.map((s, i) => (
        <ServiceChapterBlock key={s.id} chapter={s} variant={variants[i]} />
      ))}

      <section className="relative isolate overflow-hidden bg-bone pb-28 pt-14 sm:pb-36">
        <InView className="-z-10 absolute inset-x-0 bottom-0 h-24 text-ink/[0.2] sm:h-32">
          <AbraBoats className="h-full w-full" />
        </InView>
        <div className="frame grid gap-6 border-t border-ink/15 pt-6 md:grid-cols-12">
          <p className="text-sm text-ink-soft md:col-span-7">{catalogueNote}</p>
          <p className="text-sm md:col-span-5 md:text-right">
            Not sure where to start?{" "}
            <Link href="/webinars" className="font-medium text-ink underline decoration-copper underline-offset-4">
              Join a webinar
            </Link>{" "}
            or{" "}
            <Link href="/faq" className="font-medium text-ink underline decoration-copper underline-offset-4">
              read the FAQ
            </Link>
            .
          </p>
        </div>
      </section>

      <ConsultCta
        visual={<Balloons className="h-full w-full" />}
        title={
          <>
            Need one service, or <em className="block text-copper-light">all of them?</em>
          </>
        }
        body="You can start with a single service or a broader engagement covering several stages of your business. Pricing depends on scope, and third-party costs are discussed before you decide."
        secondary={{ label: "See how it works", href: "/how-it-works" }}
      />
    </>
  );
}
