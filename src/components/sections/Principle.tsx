import { InView } from "@/components/visuals/InView";
import { KeySwing } from "@/components/visuals/RealEstateVisuals";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WordsReveal } from "@/components/animations/WordsReveal";
import { SectionTag } from "@/components/ui/SectionTag";
import { MetaWebVideo } from "./principle/MetaWebVideo";

/** PDF pages 2–3: the founding principle and peace of mind, plus the Meta Web introduction film. */
export function Principle() {
  return (
    <section aria-labelledby="principle-title" className="relative overflow-hidden bg-forest-deep py-14 text-bone sm:py-20 lg:py-24">
      <InView className="absolute right-[2%] top-16 hidden h-[24rem] w-[14rem] text-bone/[0.2] md:block lg:right-[4%]">
        <KeySwing className="h-full w-full" />
      </InView>
      <div className="frame relative">
        <SectionTag index="02" label="The founding principle" note="A consultancy built on one simple belief" tone="dark" />
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <WordsReveal
            id="principle-title"
            text="Keep your word."
            accent={["word"]}
            accentClassName="italic text-copper-light"
            className="serif text-[clamp(4rem,15vw,15rem)] leading-[0.85] lg:col-span-7"
          />
          <div className="flex flex-col justify-between gap-8 lg:col-span-5 lg:py-3">
            <p className="text-lg leading-relaxed text-bone/85 lg:text-[1.45rem] lg:leading-[1.5]">
              Abdullah came to Dubai to work in technology and business development. As he met local business owners, he
              heard about problems beyond his role. Their stories shaped an idea for a consultancy guided by one principle.
            </p>
            <div className="border-l-2 border-copper pl-6">
              <h3 className="serif text-3xl leading-tight lg:text-4xl">More confidence. Less stress.</h3>
              <p className="mt-3 leading-relaxed text-bone/75 lg:text-lg">
                You shouldn&apos;t have to wonder whether every provider will deliver. With Abdullah as your main contact,
                you get help choosing specialists and tracking agreed work — so you spend more time on your business and
                less time chasing updates.
              </p>
            </div>
          </div>
        </div>

        {/* Meta Web introduction */}
        <div id="meta-web" className="mt-14 grid scroll-mt-24 gap-8 border-t border-bone/20 pt-10 sm:mt-16 sm:pt-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-4">
            <p className="label text-copper-light">Now introducing</p>
            <h3 className="serif mt-4 text-[clamp(2.6rem,4.6vw,4.6rem)] leading-[0.95]">
              Abdullah Anwaar introduces <em className="whitespace-nowrap text-copper-light">Meta Web.</em>
            </h3>
            <p className="mt-5 leading-relaxed text-bone/80 lg:text-lg">
              Real estate, reimagined. Step inside a property in interactive 3D, check availability and find the right
              home — all from one website.
            </p>
            <Link
              href="/contact"
              className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full border border-bone/35 px-6 text-sm font-medium text-bone transition-colors hover:border-copper hover:bg-copper"
            >
              Ask about Meta Web
              <ArrowUpRight aria-hidden className="size-4" />
            </Link>
          </div>
          <div className="lg:col-span-8">
            <MetaWebVideo />
          </div>
        </div>
      </div>
    </section>
  );
}
