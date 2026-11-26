import { WordsReveal } from "@/components/animations/WordsReveal";
import { networkLoop } from "@/data/content";
import { AccountabilityLoop } from "./network/AccountabilityLoop";

const principles = [
  { title: "Fit over commission", body: "Introductions are based on your scope, budget and timing." },
  { title: "Commitments followed up", body: "Agreed deliverables are tracked, and slipped deadlines are chased." },
  { title: "Honest by design", body: "No paid endorsements, no invented partnerships, no guaranteed results." },
];

export function Network() {
  return (
    <section id="network" aria-labelledby="network-title" className="relative overflow-hidden bg-forest-deep py-24 text-bone md:py-36">
      <div className="frame">
        <div className="grid gap-6 border-t border-bone/15 pt-6 lg:grid-cols-12">
          <p className="label text-copper-light lg:col-span-3">(07) — The network</p>
          <p className="label text-bone/60 lg:col-span-6">Accountability, in a loop</p>
        </div>

        <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <WordsReveal
              id="network-title"
              text="Every introduction is accountable."
              accent={["accountable"]}
              accentClassName="italic text-copper-light"
              className="serif text-[clamp(3rem,6.4vw,6.4rem)]"
            />
            <p className="mt-8 max-w-md leading-relaxed text-bone/70">
              Each engagement ends with your feedback on how the specialists performed against what was agreed. That
              feedback decides who gets recommended next, so the network keeps getting more reliable.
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
          <div className="px-4 sm:px-16 lg:col-span-7">
            <AccountabilityLoop steps={networkLoop} />
          </div>
        </div>
      </div>
    </section>
  );
}
