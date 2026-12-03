import { DubaiSkyline } from "@/components/visuals/RealEstateVisuals";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { MagneticLink } from "@/components/animations/MagneticLink";
import { site } from "@/lib/site";
import portrait from "../../../public/images/abdullah-portrait-office.jpg";
import { HeroParallax } from "./hero/HeroParallax";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/**
 * Text and photograph occupy separate zones on every breakpoint, so nothing ever sits on Abdullah's face.
 * Desktop: editorial column left, full-height portrait panel right. Mobile: portrait first, then the message.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-forest text-bone">
      <div aria-hidden className="facade absolute inset-0 -z-10" />
      <div aria-hidden className="pointer-events-none absolute -top-1/4 left-0 -z-10 h-[150%] w-[28vw] animate-light-sweep bg-bone/[0.05] blur-3xl" />
      {/* The Dubai skyline draws itself behind the headline */}
      <DubaiSkyline draw className="pointer-events-none absolute bottom-0 left-0 -z-10 h-[34vw] w-full text-bone/[0.2] lg:h-[60%] lg:w-[58%]" />

      {/* Portrait panel */}
      <figure className="hero-unveil relative aspect-[6/5] w-full overflow-hidden sm:aspect-[16/11] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[42%]">
        <HeroParallax className="absolute inset-0">
          <Image
            src={portrait}
            alt="Abdullah Anwar in a Dubai office"
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover object-[50%_28%] lg:object-[50%_30%]"
          />
        </HeroParallax>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-forest/85 to-transparent" />
        <figcaption className="label absolute bottom-4 left-5 text-[0.7rem] text-bone/90 lg:bottom-8 lg:left-8">
          {site.name}
          <span className="hidden sm:inline"> · {site.role}</span>
        </figcaption>
      </figure>

      <div className="frame relative lg:grid lg:min-h-[calc(100svh-5rem)] lg:grid-cols-12">
        <div className="flex flex-col justify-center py-10 sm:py-14 lg:col-span-7 lg:py-20 lg:pr-10">
          <p className="label fade-up flex items-center gap-3 text-sage" style={d(100)}>
            <span aria-hidden className="h-px w-8 bg-sage" />
            Real estate · Business setup · Dubai
          </p>

          <h1 id="hero-title" className="serif mt-6 text-[clamp(2.9rem,11.5vw,7rem)] leading-[0.92] lg:text-[clamp(4rem,7vw,6.6rem)]">
            <span className="line-mask">
              <span style={d(150)}>Real Estate</span>
            </span>
            <span className="line-mask">
              <span className="italic text-copper-light" style={d(300)}>
                Business Consultant
              </span>
            </span>
          </h1>

          <p className="fade-up mt-7 max-w-lg text-base leading-relaxed text-bone/85 sm:text-lg" style={d(600)}>
            From real estate and company formation to office setup, marketing, recruitment and sales — get the specialists you need,
            with one dedicated point of contact coordinating their work.
          </p>

          <div className="fade-up mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6" style={d(750)}>
            <MagneticLink
              href="/contact"
              className="group inline-flex min-h-14 items-center justify-center gap-4 rounded-full bg-copper px-8 text-sm font-medium tracking-wide text-bone transition-colors hover:bg-copper-deep"
            >
              Book a Consultation
              <span aria-hidden className="h-px w-6 bg-bone transition-all duration-500 group-hover:w-10" />
            </MagneticLink>
            <Link
              href="/services"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-bone/30 px-7 text-sm text-bone transition-colors hover:border-bone sm:border-0 sm:px-0"
            >
              Explore Services
              <ArrowDown aria-hidden className="size-4 -rotate-90" />
            </Link>
          </div>

          <dl className="fade-up mt-12 grid grid-cols-3 gap-4 border-t border-bone/15 pt-6 text-sm" style={d(900)}>
            {[
              ["One", "point of contact"],
              ["Right", "specialists"],
              ["Agreed", "work, followed up"],
            ].map(([k, v]) => (
              <div key={v}>
                <dt className="serif text-2xl text-bone sm:text-3xl">{k}</dt>
                <dd className="mt-1 text-xs leading-snug text-bone/70 sm:text-sm">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
