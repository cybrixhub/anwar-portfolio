import { InView } from "@/components/visuals/InView";
import { TowerElevation } from "@/components/visuals/RealEstateVisuals";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionTag } from "@/components/ui/SectionTag";
import { services } from "@/data/services";
import { ServiceArt } from "./services/ServiceArt";

/** Homepage overview of the five departments; the full catalogue lives on /services. */
export function ServiceHighlights() {
  return (
    <section aria-labelledby="highlights-title" className="relative overflow-hidden bg-forest py-14 text-bone sm:py-20 lg:py-24">
      <div aria-hidden className="facade absolute inset-0" />
      <InView className="absolute -right-6 top-8 h-60 w-40 text-bone/[0.2] sm:h-80 sm:w-52 lg:right-[3%] lg:top-10 lg:h-[26rem] lg:w-[16rem]">
        <TowerElevation className="h-full w-full" />
      </InView>
      <div className="frame relative">
        <SectionTag index="04" label="Services" note="From company setup to sales" tone="dark" />
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 id="highlights-title" className="serif text-[clamp(2.8rem,7.5vw,7.5rem)] leading-[0.92] lg:col-span-8">
            Everything a business needs. <em className="text-copper-light">One door.</em>
          </h2>
          <p className="max-w-md leading-relaxed text-bone/80 lg:col-span-4">
            From setup to sales — and real estate and property services too. Abdullah finds the right specialists and
            coordinates them; each handles their own area of work.
          </p>
        </div>

        <ul className="mt-14 border-t border-bone/20">
          {services.map((s) => (
            <li key={s.id} className="border-b border-bone/20">
              <Link
                href={`/services#${s.id}`}
                className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 py-6 sm:grid-cols-[4rem_1fr_auto] sm:py-8 lg:grid-cols-[5rem_1fr_20rem_7rem_auto]"
              >
                <span className="label text-copper-light">{s.index}</span>
                <span>
                  <span className="serif block text-[clamp(1.8rem,4.6vw,4.2rem)] leading-none transition-transform duration-700 group-hover:translate-x-3">
                    {s.title}
                  </span>
                  <span className="mt-2 block text-sm text-bone/70 lg:hidden">{s.items.length} services</span>
                </span>
                <span className="hidden text-sm leading-relaxed text-bone/75 lg:block">{s.summary}</span>
                <span className="hidden text-copper-light lg:block">
                  <ServiceArt id={s.id} className="h-14 w-auto opacity-80 transition-opacity group-hover:opacity-100" />
                </span>
                <span className="grid size-11 place-items-center rounded-full border border-bone/30 transition-colors group-hover:border-copper-light group-hover:bg-copper">
                  <ArrowUpRight aria-hidden className="size-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/services" className="label mt-10 inline-flex min-h-11 items-center border-b border-copper-light text-copper-light">
          View the full service catalogue
        </Link>
      </div>
    </section>
  );
}
