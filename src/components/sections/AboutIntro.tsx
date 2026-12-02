import { InView } from "@/components/visuals/InView";
import { FloorPlan } from "@/components/visuals/RealEstateVisuals";
import Image from "next/image";
import Link from "next/link";
import { ScrollUnmask } from "@/components/animations/ScrollUnmask";
import { SectionTag } from "@/components/ui/SectionTag";
import deskPortrait from "../../../public/images/abdullah-portrait-desk.jpg";

export function AboutIntro() {
  return (
    <section aria-labelledby="about-intro-title" className="relative overflow-hidden bg-bone py-14 sm:py-20 lg:py-24">
      <InView className="absolute -right-10 bottom-4 w-72 text-ink/[0.22] sm:w-96 lg:-right-6 lg:bottom-6 lg:w-[30rem]">
        <FloorPlan className="h-auto w-full" />
      </InView>
      <div className="frame relative">
        <SectionTag index="05" label="Meet Abdullah" note="Real experience in Dubai" />
        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-center">
          <ScrollUnmask className="aspect-[4/5] w-full max-w-md lg:col-span-5 lg:max-w-none">
            <Image src={deskPortrait} alt="Abdullah Anwaar at his desk" fill placeholder="blur" sizes="(min-width: 1024px) 38vw, 90vw" className="object-cover object-[50%_30%]" />
          </ScrollUnmask>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 id="about-intro-title" className="serif text-[clamp(2.4rem,5.5vw,5rem)] leading-[0.95] text-ink">
              &ldquo;I came to Dubai from abroad, so I know how difficult it can be to find your way in a{" "}
              <em className="text-copper-deep">new market.</em>&rdquo;
            </h2>
            <p className="mt-8 max-w-lg leading-relaxed text-ink-soft">
              Over the past three years Abdullah has worked in technology, business services and real estate. Along the
              way he met business owners who struggled with unreliable providers, wasted time and broken promises — and
              built this consultancy to do things differently.
            </p>
            <Link
              href="/about"
              className="mt-10 inline-flex min-h-12 items-center rounded-full border border-ink/25 px-6 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-bone"
            >
              Read Abdullah&apos;s story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
