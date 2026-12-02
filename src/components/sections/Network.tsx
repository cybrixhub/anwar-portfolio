import { InView } from "@/components/visuals/InView";
import { DubaiMap } from "@/components/visuals/RealEstateVisuals";
import { SectionTag } from "@/components/ui/SectionTag";
import { WordsReveal } from "@/components/animations/WordsReveal";
import { networkLoop } from "@/data/content";
import { AccountabilityLoop } from "./network/AccountabilityLoop";

const principles = [
  { title: "Matched to your needs", body: "Introductions consider the needs of each project, drawing on experience with providers in Dubai." },
  { title: "Commitments followed up", body: "Abdullah follows up on agreed work and helps address issues with the provider." },
  { title: "Honest about limits", body: "Each specialist remains responsible for their own work. Approvals and results can't be guaranteed." },
];

export function Network() {
  return (
    <section id="network" aria-labelledby="network-title" className="relative overflow-hidden bg-ink py-14 text-bone sm:py-20 lg:py-24">
      <InView className="absolute -right-20 top-6 w-80 text-bone/[0.2] sm:w-[28rem] lg:-left-10 lg:right-auto lg:top-auto lg:bottom-2 lg:w-[36rem]">
        <DubaiMap className="h-auto w-full" />
      </InView>
      <div className="frame relative">
        <SectionTag index="06" label="Trust & accountability" note="How the network works" tone="dark" />

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <WordsReveal
              id="network-title"
              text="Every introduction is accountable."
              accent={["accountable"]}
              accentClassName="italic text-copper-light"
              className="serif text-[clamp(3rem,6.4vw,6.4rem)]"
            />
            <p className="mt-8 max-w-md leading-relaxed text-bone/70">
              Experience with each provider — and your feedback on how the agreed work went — informs who is recommended next time. Responsibilities are clarified as part of the agreed scope.
            </p>
            <ul className="mt-12 border-t border-bone/15">
              {principles.map((p) => (
                <li key={p.title} className="grid grid-cols-[10rem_1fr] gap-4 border-b border-bone/15 py-4 text-sm max-sm:grid-cols-1">
                  <span className="font-medium text-bone">{p.title}</span>
                  <span className="text-bone/60">{p.body}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <AccountabilityLoop steps={networkLoop} />
          </div>
        </div>
      </div>
    </section>
  );
}
