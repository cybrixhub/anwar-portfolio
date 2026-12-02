import { WindTowers, BrowserBuild, Lanterns } from "@/components/visuals/DubaiScenes";
import { InView } from "@/components/visuals/InView";
import { DubaiFrame } from "@/components/visuals/RealEstateVisuals";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ConsultCta } from "@/components/ui/ConsultCta";
import { PageHero } from "@/components/ui/PageHero";
import { ScheduleList } from "@/components/webinars/ScheduleList";
import { webinars } from "@/data/webinars";

export const metadata: Metadata = {
  title: "Webinars",
  description: "Educational webinars with Abdullah Anwar: How to Start Business in Dubai, and How to Represent Your Business Digitally.",
  alternates: { canonical: "/webinars" },
};

export default function WebinarsPage() {
  return (
    <>
      <PageHero
        tone="dark"
        eyebrow="Webinars"
        visual={
          <InView className="absolute -right-6 bottom-0 h-52 w-44 text-bone/[0.2] sm:h-72 sm:w-60 lg:right-[5%] lg:h-[88%] lg:w-auto lg:aspect-[320/380]">
            <DubaiFrame className="h-full w-full" />
          </InView>
        }
        title={
          <>
            Learn the ground <em className="block text-copper-light">before you build.</em>
          </>
        }
        intro="Two practical sessions presented by Abdullah Anwar — one on starting a business in Dubai, one on how your business shows up online."
      />

      {webinars.map((w, i) => {
        const forest = w.theme === "forest";
        const flip = i % 2 === 1;
        return (
          <section
            key={w.slug}
            aria-labelledby={`${w.slug}-title`}
            className={`relative isolate overflow-hidden py-12 sm:py-16 ${forest ? "bg-limestone text-ink" : "bg-bone text-ink"}`}
          >
            {i % 2 === 0 ? (
              <InView className="-z-10 absolute -right-16 bottom-4 w-64 text-ink/[0.2] lg:right-[2%] lg:w-[24rem]">
                <WindTowers className="h-auto w-full" />
              </InView>
            ) : (
              <InView className="-z-10 absolute -left-16 bottom-4 w-64 text-ink/[0.2] lg:left-[2%] lg:w-[22rem]">
                <BrowserBuild className="h-auto w-full" />
              </InView>
            )}
            <div className="frame grid gap-10 lg:grid-cols-12 lg:items-stretch">
              <Link
                href={`/webinars/${w.slug}`}
                className={`group relative block overflow-hidden lg:col-span-5 ${flip ? "lg:order-2 lg:col-start-8" : ""}`}
                aria-label={`${w.title} — details`}
              >
                <div className="relative aspect-[4/5] lg:aspect-auto lg:h-full">
                  <Image
                    src={w.portrait}
                    alt={w.portraitAlt}
                    fill
                    sizes="(min-width: 1024px) 38vw, 92vw"
                    className="object-cover object-[50%_22%] transition-transform duration-1000 group-hover:scale-[1.04]"
                  />
                </div>
                <span className={`label absolute left-0 top-0 px-4 py-3 text-bone ${forest ? "bg-forest" : "bg-copper-deep"}`}>Webinar {w.number}</span>
              </Link>

              <div className={`lg:col-span-6 ${flip ? "lg:order-1" : "lg:col-start-7"}`}>
                <p className={`label ${forest ? "text-forest" : "text-copper-deep"}`}>Presented by Abdullah Anwar</p>
                <h2 id={`${w.slug}-title`} className="serif mt-5 text-[clamp(2.6rem,6vw,5.6rem)] leading-[0.92]">
                  {w.title}
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{w.intro}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {w.topics.slice(0, 5).map((t) => (
                    <li key={t.title} className="border border-ink/20 px-3 py-1.5 text-xs text-ink">
                      {t.title}
                    </li>
                  ))}
                  <li className="px-1 py-1.5 text-xs text-ink-soft">+{w.topics.length - 5} more</li>
                </ul>
                <div className="mt-8 max-w-md">
                  <ScheduleList schedule={{ ...w.schedule, deadline: null }} />
                </div>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href={`/webinars/${w.slug}/register`}
                    className={`inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-7 text-sm font-medium text-bone transition-colors ${
                      forest ? "bg-forest hover:bg-forest-soft" : "bg-copper-deep hover:bg-ink"
                    }`}
                  >
                    Register
                    <ArrowUpRight aria-hidden className="size-4" />
                  </Link>
                  <Link
                    href={`/webinars/${w.slug}`}
                    className="inline-flex min-h-14 items-center justify-center rounded-full border border-ink/25 px-7 text-sm text-ink transition-colors hover:border-ink"
                  >
                    View details
                  </Link>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <ConsultCta
        visual={<Lanterns className="h-full w-full" />}
        title={
          <>
            Prefer to talk about <em className="text-copper-light">your own business?</em>
          </>
        }
        body="A webinar covers the general picture. A consultation looks at your goals, your challenges and the specialists that could help."
      />
    </>
  );
}
