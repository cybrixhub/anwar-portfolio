import { InView } from "@/components/visuals/InView";
import { PalmIsland } from "@/components/visuals/RealEstateVisuals";
import { journey, journeyNote } from "@/data/journey";
import { JourneyTrack } from "./journey/JourneyTrack";

export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="relative overflow-x-clip bg-limestone py-14 lg:py-0">
      <InView className="absolute -right-10 top-6 w-56 text-ink/[0.22] sm:w-72 lg:right-6 lg:top-24 lg:w-80">
        <PalmIsland className="h-auto w-full" />
      </InView>

      <JourneyTrack
        steps={journey}
        intro={
          <div className="pr-4">
            <p className="label text-copper-deep">(03) — The setup journey</p>
            <h2 id="journey-title" className="serif mt-6 text-[clamp(3rem,6vw,6.5rem)] text-ink">
              From idea <em className="text-copper">to revenue.</em>
            </h2>
            <p className="mt-6 max-w-sm leading-relaxed text-ink-soft">
              Ten coordinated steps, each with a concrete deliverable, so you always know what &ldquo;done&rdquo; looks
              like. <span className="lg:hidden">Swipe to travel the route.</span>
              <span className="hidden lg:inline">Keep scrolling to travel the route.</span>
            </p>
          </div>
        }
        outro={
          <div className="border-l border-copper pl-6">
            <p className="label text-copper-deep">Parallel tracks</p>
            <p className="serif mt-4 text-3xl text-ink">{journeyNote}</p>
          </div>
        }
      />
    </section>
  );
}
