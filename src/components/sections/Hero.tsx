import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { MagneticLink } from "@/components/animations/MagneticLink";
import { site } from "@/lib/site";
import portrait from "../../../public/images/abdullah-portrait-office.jpg";
import { HeroParallax } from "./hero/HeroParallax";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate min-h-[100svh] overflow-hidden bg-forest text-bone">
      {/* Architecture: facade fins and a slow band of light moving across them */}
      <div aria-hidden className="facade absolute inset-0 -z-10" />
      <div aria-hidden className="pointer-events-none absolute -top-1/4 left-0 -z-10 h-[150%] w-[28vw] animate-light-sweep bg-bone/[0.05] blur-3xl" />

      {/* Photograph: unveils from the right like a curtain, then drifts on scroll */}
      <div className="hero-unveil absolute inset-x-0 top-0 -z-10 h-[62svh] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-full lg:w-[62%]">
        <HeroParallax className="absolute inset-0">
          <Image
            src={portrait}
            alt="Abdullah Anwaar in a Dubai office"
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 1024px) 62vw, 100vw"
            className="object-cover object-[50%_22%]"
          />
        </HeroParallax>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest via-forest/30 to-transparent lg:bg-gradient-to-r lg:from-forest lg:via-forest/20 lg:to-transparent" />
        <div aria-hidden className="absolute inset-0 bg-forest/15 mix-blend-multiply" />
      </div>

      <div className="frame relative flex min-h-[100svh] flex-col justify-end pb-10 pt-[50svh] lg:justify-between lg:pt-32">
        {/* Top meta row */}
        <div className="hidden grid-cols-12 gap-6 lg:grid">
          <p className="label fade-up col-span-3 text-sage" style={d(900)}>
            (01) — Introduction
          </p>
          <p className="label fade-up col-span-3 text-bone/60" style={d(1000)}>
            {site.role}
            <br />
            Startup Advisor
          </p>
          <p className="label fade-up col-span-3 text-bone/60" style={d(1100)}>
            Dubai, United Arab Emirates
            <br />
            25.2048° N — 55.2708° E
          </p>
        </div>

        <div className="mt-auto flex flex-col lg:mt-0 lg:block">
          <div className="max-w-sm lg:mb-10">
            <p className="fade-up text-lg leading-relaxed text-bone/85" style={d(1150)}>
              Your business deserves better than broken commitments, scattered service providers and endless follow-ups.
            </p>
            <div className="fade-up mt-8 flex flex-wrap items-center gap-x-8 gap-y-4" style={d(1300)}>
              <MagneticLink
                href="#contact"
                className="group inline-flex min-h-14 items-center gap-4 rounded-full bg-copper px-8 text-sm font-medium tracking-wide text-bone transition-colors hover:bg-copper-deep"
              >
                Start a Conversation
                <span aria-hidden className="h-px w-6 bg-bone transition-all duration-500 group-hover:w-10" />
              </MagneticLink>
              <a href="#moving-parts" className="label flex min-h-11 items-center gap-3 text-bone/80 transition-colors hover:text-bone">
                Discover the Approach
                <ArrowDown aria-hidden className="size-4" />
              </a>
            </div>
          </div>

          <h1 id="hero-title" className="serif order-first mb-8 text-[clamp(3.4rem,min(11vw,18svh),12rem)] leading-[0.84] lg:mb-0">
            <span className="line-mask">
              <span style={d(150)}>One Business.</span>
            </span>
            <span className="line-mask lg:pl-[16%]">
              <span style={d(300)}>One Contact.</span>
            </span>
            <span className="line-mask">
              <span className="italic text-copper-light" style={d(450)}>
                Zero Chasing.
              </span>
            </span>
          </h1>
        </div>
      </div>

      <div aria-hidden className="absolute bottom-10 right-5 hidden flex-col items-center gap-4 md:flex lg:right-12">
        <span className="label [writing-mode:vertical-rl] text-bone/50">Scroll</span>
        <span className="relative h-16 w-px overflow-hidden bg-bone/15">
          <span className="scroll-cue absolute inset-0 bg-copper-light" />
        </span>
      </div>
    </section>
  );
}
