import { MagneticLink } from "@/components/animations/MagneticLink";
import { WordsReveal } from "@/components/animations/WordsReveal";
import { services } from "@/data/services";
import { bookingIsExternal, site } from "@/lib/site";
import portrait from "../../../public/images/abdullah-portrait-smile.jpg";
import { LetterForm } from "./finale/LetterForm";
import { PortraitIris } from "./finale/PortraitIris";

export function Finale() {
  return (
    <section id="contact" aria-labelledby="contact-title">
      {/* Closing scene */}
      <div className="relative overflow-hidden bg-forest py-24 text-bone md:py-36">
        <div aria-hidden className="facade absolute inset-0" />
        <div className="frame relative grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="label text-copper-light">(09) — Begin</p>
            <WordsReveal
              id="contact-title"
              text="Your business has enough to manage. Let us simplify the rest."
              accent={["simplify", "the", "rest"]}
              accentClassName="italic text-copper-light"
              className="serif mt-8 text-[clamp(3rem,7.4vw,7.6rem)]"
            />
            <p className="mt-10 max-w-md text-lg leading-relaxed text-bone/75">
              One conversation can bring clarity to your next business move.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <MagneticLink
                href={bookingIsExternal ? site.contact.bookingUrl : "#enquiry"}
                {...(bookingIsExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group inline-flex min-h-16 items-center gap-4 rounded-full bg-copper px-9 text-base font-medium text-bone transition-colors hover:bg-copper-deep"
              >
                Let&apos;s Discuss Your Business
                <span aria-hidden className="h-px w-8 bg-bone transition-all duration-500 group-hover:w-12" />
              </MagneticLink>
              <span className="label text-bone/50">{site.locationShort}</span>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <PortraitIris src={portrait} />
          </div>
        </div>
      </div>

      {/* The letter */}
      <div className="bg-bone py-24 md:py-32">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="label text-copper-deep">Write to Abdullah</p>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Tell him a little about your business, what you want to achieve and where you feel stuck. A conversation is
              then arranged to explore your options. There&apos;s no obligation.
            </p>
          </div>
          <div className="lg:col-span-9">
            <LetterForm areas={services.map((s) => s.title)} />
          </div>
        </div>
      </div>
    </section>
  );
}
