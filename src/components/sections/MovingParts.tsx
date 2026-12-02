import { InView } from "@/components/visuals/InView";
import { Mashrabiya } from "@/components/visuals/RealEstateVisuals";
import { movingParts, storyBeats } from "@/data/content";
import { SectionTag } from "@/components/ui/SectionTag";
import { MovingPartsStage } from "./moving-parts/MovingPartsStage";

export function MovingParts() {
  return (
    <section id="moving-parts" aria-labelledby="moving-parts-title" className="facade-dark relative isolate overflow-x-clip bg-limestone">
      <InView className="-z-10 absolute -right-16 top-2 w-56 text-ink/[0.2] sm:w-72 lg:right-[2%] lg:top-4 lg:w-80">
        <Mashrabiya className="h-auto w-full" />
      </InView>
      <div className="frame pt-12 md:pt-14">
        <h2 id="moving-parts-title" className="sr-only">The problem: managing multiple providers</h2>
        <SectionTag index="01" label="The problem" note="Why running a business in Dubai feels harder than it should" />
      </div>
      <MovingPartsStage parts={movingParts} beats={storyBeats} />
    </section>
  );
}
