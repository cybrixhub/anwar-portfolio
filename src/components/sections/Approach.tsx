import { WordsReveal } from "@/components/animations/WordsReveal";
import { services } from "@/data/services";
import portrait from "../../../public/images/abdullah-portrait-smile.jpg";
import { EcosystemOrbit } from "./approach/EcosystemOrbit";

export function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="relative overflow-hidden bg-bone py-24 md:py-36">
      <div className="frame">
        <div className="grid gap-6 border-t border-ink/15 pt-6 lg:grid-cols-12">
          <p className="label text-copper-deep lg:col-span-3">(03) — The approach</p>
          <p className="label text-ink-soft lg:col-span-6">One connected ecosystem</p>
        </div>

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
          <EcosystemOrbit chapters={services} portrait={portrait} />
        </div>
      </div>
    </section>
  );
}
