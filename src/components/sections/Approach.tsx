import { SectionTag } from "@/components/ui/SectionTag";
import { WordsReveal } from "@/components/animations/WordsReveal";
import { journeyServices } from "@/data/content";
import portrait from "../../../public/images/abdullah-portrait-smile.jpg";
import { EcosystemOrbit } from "./approach/EcosystemOrbit";

export function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="relative overflow-hidden bg-bone py-20 sm:py-28 lg:py-36">
      <div className="frame">
        <SectionTag index="03" label="The approach" note="One connected ecosystem" />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
          <WordsReveal
            id="approach-title"
            text="One trusted relationship. Many specialist capabilities. One coordinated journey."
            accent={["relationship", "coordinated", "journey"]}
            accentClassName="italic text-copper"
            className="serif text-[clamp(2.8rem,7vw,7rem)] text-ink lg:col-span-10"
          />
        </div>
        <p className="mt-10 max-w-xl text-lg leading-relaxed text-ink-soft lg:ml-[33%]">
          Instead of supervising ten providers alone, you work with one person who understands the whole business —
          and who brings in the right specialist for each part of it.
        </p>

        <div className="mt-20">
          <EcosystemOrbit chapters={journeyServices} portrait={portrait} />
        </div>
      </div>
    </section>
  );
}
