import { InView } from "@/components/visuals/InView";
import { SunsetSail } from "@/components/visuals/RealEstateVisuals";
import { MagneticLink } from "@/components/animations/MagneticLink";
import { WordsReveal } from "@/components/animations/WordsReveal";
import { getContent } from "@/lib/server/data";
import portrait from "../../../public/images/abdullah-portrait-smile.jpg";
import { PortraitIris } from "./finale/PortraitIris";

/** Homepage closing scene (PDF page 11). */
export async function Finale() {
  const { bookingUrl } = (await getContent()).contact;
  const bookingHref = bookingUrl || "/contact";
  const bookingIsExternal = Boolean(bookingUrl);
  return (
    <section aria-labelledby="finale-title" className="relative overflow-hidden bg-forest py-14 text-bone sm:py-20 lg:py-24">
      <div aria-hidden className="facade absolute inset-0" />
      <InView className="absolute inset-x-0 bottom-0 h-44 text-bone/[0.2] sm:h-64">
        <SunsetSail className="h-full w-full" />
      </InView>
      <div className="frame relative grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="label text-sage">Next steps</p>
          <WordsReveal
            id="finale-title"
            text="Your business deserves more than another over promise."
            accent={["another", "over", "promise"]}
            accentClassName="italic text-copper-light"
            className="serif mt-6 text-[clamp(2.6rem,6vw,6rem)] leading-[0.95]"
          />
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-bone/85">
            Whether you&apos;re starting a company or growing an existing business in Dubai, Abdullah helps you find the
            right specialists, coordinate the work, and keep your plans moving forward.
          </p>
          <p className="mt-4 text-sm text-bone/70">One point of contact. The right support. More time to focus on your business.</p>
          <div className="mt-10">
            <MagneticLink
              href={bookingHref}
              external={bookingIsExternal}
              className="group inline-flex min-h-16 items-center justify-center gap-4 rounded-full bg-copper px-6 sm:px-9 text-base font-medium text-bone transition-colors hover:bg-copper-deep"
            >
              Book Your Consultation
              <span aria-hidden className="h-px w-8 bg-bone transition-all duration-500 group-hover:w-12" />
            </MagneticLink>
          </div>
        </div>
        <div className="mx-auto w-full max-w-sm sm:max-w-md lg:col-span-5 lg:max-w-none">
          <PortraitIris src={portrait} />
        </div>
      </div>
    </section>
  );
}
