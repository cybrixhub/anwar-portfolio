"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import {
  Building2,
  Compass,
  FileCheck,
  GraduationCap,
  Megaphone,
  Search,
  Server,
  Stamp,
  TrendingUp,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import type { JourneyIcon, JourneyStep } from "@/data/journey";
import { useMediaQuery } from "@/lib/useMediaQuery";

const icons: Record<JourneyIcon, LucideIcon> = {
  research: Search,
  strategy: Compass,
  licensing: Stamp,
  registration: FileCheck,
  office: Building2,
  infrastructure: Server,
  hiring: UserPlus,
  marketing: Megaphone,
  training: GraduationCap,
  sales: TrendingUp,
};

// Each stop gets its own surface and composition
const surfaces = [
  "bg-bone text-ink border border-ink/10",
  "bg-forest text-bone",
  "bg-bone text-ink border border-ink/10",
  "bg-copper text-bone",
  "bg-limestone-deep text-ink",
  "bg-forest-deep text-bone",
  "bg-bone text-ink border border-ink/10",
  "bg-sage text-forest-deep",
  "bg-forest text-bone",
  "bg-ink text-bone",
];

function Stop({ step, i }: { step: JourneyStep; i: number }) {
  const Icon = icons[step.icon];
  const flipped = i % 2 === 1;
  return (
    <article
      className={`relative flex min-h-[27rem] w-[82vw] shrink-0 snap-center flex-col justify-between overflow-hidden p-7 sm:w-[26rem] lg:h-[max(28.5rem,min(62svh,32rem))] lg:min-h-0 lg:p-10 ${surfaces[i]} ${flipped ? "lg:mt-[6svh]" : ""}`}
    >
      <div className={`flex items-start justify-between ${flipped ? "order-2" : ""}`}>
        <span className="serif text-[8.5rem] leading-[0.75] opacity-90">{String(step.n).padStart(2, "0")}</span>
        <Icon aria-hidden strokeWidth={1} className="size-14 opacity-70" />
      </div>
      <div className={flipped ? "order-1" : ""}>
        <p className="label opacity-60">{step.phase}</p>
        <h3 className="serif mt-3 text-4xl">{step.title}</h3>
        <p className="mt-3 text-sm leading-relaxed opacity-80">{step.body}</p>
        <p className="mt-5 flex items-center gap-3 border-t border-current/20 pt-4 text-sm">
          <span className="label opacity-60">Deliverable</span>
          <span className="font-medium">{step.deliverable}</span>
        </p>
      </div>
    </article>
  );
}

/**
 * Desktop: the page pins and the journey travels sideways as you scroll.
 * Mobile: a native swipeable strip with snap points (no scroll hijacking).
 */
export function JourneyTrack({ steps, intro, outro }: { steps: JourneyStep[]; intro: React.ReactNode; outro: React.ReactNode }) {
  const desktop = useMediaQuery("(min-width: 1024px)");
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [{ distance, vh }, setDims] = useState({ distance: 0, vh: 900 });
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setDims({ distance: Math.max(0, el.scrollWidth - window.innerWidth), vh: window.innerHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [desktop]);

  const strip = (
    <div ref={track} className="flex w-max items-stretch gap-5 lg:items-center px-5 md:px-12 lg:gap-8 lg:pl-[max(3rem,calc((100vw-91rem)/2+3rem))]">
      {desktop && <div className="w-[34rem] shrink-0">{intro}</div>}
      {steps.map((s, i) => (
        <Stop key={s.n} step={s} i={i} />
      ))}
      <div className="flex w-[82vw] shrink-0 snap-end items-center sm:w-[26rem]">{outro}</div>
    </div>
  );

  if (!desktop) {
    return (
      <>
        <div className="frame mb-8">{intro}</div>
        <div className="snap-x snap-mandatory scroll-px-5 overflow-x-auto pb-6 [scrollbar-width:none] md:scroll-px-12">{strip}</div>
      </>
    );
  }

  return (
    <div ref={section} style={{ height: `${Math.round(distance + vh)}px` }} className="relative">
      <div className="sticky top-20 flex h-[calc(100svh-5rem)] flex-col justify-center overflow-hidden">
        <m.div style={{ x }}>{strip}</m.div>
        <div className="frame mt-10 flex items-center gap-6">
          <span className="label text-ink-soft">Idea</span>
          <div className="relative h-px flex-1 bg-ink/15">
            <m.div className="absolute inset-0 origin-left bg-copper" style={{ scaleX: scrollYProgress }} />
          </div>
          <span className="label text-ink-soft">Revenue</span>
        </div>
      </div>
    </div>
  );
}
