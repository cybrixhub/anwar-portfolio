import { InView } from "@/components/visuals/InView";
import { MuseumRing } from "@/components/visuals/RealEstateVisuals";
import Image from "next/image";
import Link from "next/link";
import { SectionTag } from "@/components/ui/SectionTag";
import { webinars } from "@/data/webinars";

export function WebinarTeaser() {
  return (
    <section aria-labelledby="webinar-teaser-title" className="relative overflow-hidden bg-limestone py-14 sm:py-20 lg:py-24">
      <InView className="absolute -right-12 top-4 w-60 text-ink/[0.22] sm:w-80 lg:right-[3%] lg:top-8 lg:w-[26rem]">
        <MuseumRing className="h-auto w-full" />
      </InView>
      <div className="frame relative">
        <SectionTag index="07" label="Webinars" note="Educational sessions with Abdullah" />
        <h2 id="webinar-teaser-title" className="serif mt-12 max-w-4xl text-[clamp(2.4rem,6vw,5.8rem)] leading-[0.95] text-ink">
          Learn the ground before you <em className="text-copper-deep">build on it.</em>
        </h2>
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {webinars.map((w) => (
            <li key={w.slug}>
              <Link
                href={`/webinars/${w.slug}`}
                className={`group grid h-full grid-cols-[1fr_7rem] gap-5 p-6 transition-colors sm:grid-cols-[1fr_9rem] sm:p-8 ${
                  w.theme === "forest" ? "bg-forest text-bone" : "bg-bone text-ink ring-1 ring-ink/10"
                }`}
              >
                <div className="flex flex-col">
                  <span className={`label ${w.theme === "forest" ? "text-sage" : "text-copper-deep"}`}>Webinar {w.number}</span>
                  <span className="serif mt-4 text-3xl leading-tight sm:text-4xl">{w.title}</span>
                  <span className={`mt-auto pt-8 text-sm ${w.theme === "forest" ? "text-bone/75" : "text-ink-soft"}`}>
                    Presented by Abdullah Anwaar · <span className="underline underline-offset-4">View details</span>
                  </span>
                </div>
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={w.portrait}
                    alt=""
                    fill
                    sizes="9rem"
                    className="object-cover object-top grayscale-[30%] transition-[filter,transform] duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
