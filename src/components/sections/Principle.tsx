import { WordsReveal } from "@/components/animations/WordsReveal";
import { SectionTag } from "@/components/ui/SectionTag";

/** PDF pages 2–3: the founding principle and peace of mind. */
export function Principle() {
  return (
    <section aria-labelledby="principle-title" className="relative overflow-hidden bg-forest-deep py-20 text-bone sm:py-28 lg:py-36">
      <div className="frame">
        <SectionTag index="02" label="The founding principle" note="A consultancy built on one simple belief" tone="dark" />
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <WordsReveal
            id="principle-title"
            text="Keep your word."
            accent={["word"]}
            accentClassName="italic text-copper-light"
            className="serif text-[clamp(4rem,15vw,15rem)] leading-[0.85] lg:col-span-7"
          />
          <div className="flex flex-col justify-end gap-8 lg:col-span-5">
            <p className="text-lg leading-relaxed text-bone/85">
              Abdullah came to Dubai to work in technology and business development. As he met local business owners, he
              heard about problems beyond his role. Their stories shaped an idea for a consultancy guided by one principle.
            </p>
            <div className="border-l-2 border-copper pl-6">
              <h3 className="serif text-3xl leading-tight">More confidence. Less stress.</h3>
              <p className="mt-3 leading-relaxed text-bone/75">
                You shouldn&apos;t have to wonder whether every provider will deliver. With Abdullah as your main contact,
                you get help choosing specialists and tracking agreed work — so you spend more time on your business and
                less time chasing updates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
