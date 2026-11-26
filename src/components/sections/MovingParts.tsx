import { movingParts, storyBeats } from "@/data/content";
import { SectionTag } from "@/components/ui/SectionTag";
import { MovingPartsStage } from "./moving-parts/MovingPartsStage";

export function MovingParts() {
  return (
    <section id="moving-parts" aria-labelledby="moving-parts-title" className="facade-dark relative bg-limestone">
      <div className="frame pt-20 md:pt-28">
        <h2 id="moving-parts-title" className="sr-only">The problem: managing multiple providers</h2>
        <SectionTag index="01" label="The problem" note="Why running a business in Dubai feels harder than it should" />
      </div>
      <MovingPartsStage parts={movingParts} beats={storyBeats} />
    </section>
  );
}
