import { movingParts, storyBeats } from "@/data/content";
import { MovingPartsStage } from "./moving-parts/MovingPartsStage";

export function MovingParts() {
  return (
    <section id="moving-parts" aria-labelledby="moving-parts-title" className="facade-dark relative bg-limestone">
      <div className="frame pt-24 md:pt-32">
        <div className="grid gap-6 border-t border-ink/15 pt-6 lg:grid-cols-12">
          <p className="label text-copper-deep lg:col-span-3">(02) — The problem</p>
          <h2 id="moving-parts-title" className="label text-ink-soft lg:col-span-6">
            Why running a business in Dubai feels harder than it should
          </h2>
        </div>
      </div>
      <MovingPartsStage parts={movingParts} beats={storyBeats} />
    </section>
  );
}
