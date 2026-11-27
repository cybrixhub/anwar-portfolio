"use client";

import { useRef } from "react";
import { useScroll, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import type { MovingPart, StoryBeat } from "@/data/content";
import { LazyAssemblyScene } from "@/components/three/LazyAssemblyScene";

const ASSEMBLE: [number, number] = [0.32, 0.72];

function ringPosition(i: number, total: number): [number, number] {
  const a = -Math.PI / 2 + (i / total) * Math.PI * 2;
  return [Math.round((50 + Math.cos(a) * 34) * 10) / 10, Math.round((50 + Math.sin(a) * 40) * 10) / 10];
}

function Part({ part, index, total, progress }: { part: MovingPart; index: number; total: number; progress: MotionValue<number> }) {
  const [tx, ty] = ringPosition(index, total);
  const left = useTransform(progress, ASSEMBLE, [`${part.from[0]}%`, `${tx}%`]);
  const top = useTransform(progress, ASSEMBLE, [`${part.from[1]}%`, `${ty}%`]);
  const rotate = useTransform(progress, ASSEMBLE, [index % 2 ? 6 : -5, 0]);
  const frictionOpacity = useTransform(progress, [0.12, 0.2, 0.38, 0.46], [0, 1, 1, 0]);
  const dash = useTransform(progress, [0.62, 0.86], [1, 0]);

  return (
    <>
      <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
        <m.line
          x1="50"
          y1="50"
          x2={tx}
          y2={ty}
          stroke="#a66d4f"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          pathLength={1}
          strokeDasharray="1"
          style={{ strokeDashoffset: dash }}
        />
      </svg>
      <m.div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left, top }}>
        <m.div style={{ rotate }} className="relative whitespace-nowrap border border-ink/15 bg-bone px-3 py-2 text-xs font-medium text-ink shadow-[0_18px_40px_-24px_rgb(32_35_33/0.5)] sm:px-5 sm:py-3 sm:text-base">
          <span className="mr-2 font-serif text-copper-deep">{String(index + 1).padStart(2, "0")}</span>
          {part.label}
          {part.friction && (
            <m.span
              style={{ opacity: frictionOpacity }}
              className="absolute left-1/2 top-full mt-2 hidden -translate-x-1/2 whitespace-nowrap bg-ink px-2.5 py-1 text-[0.72rem] font-normal tracking-wide text-bone sm:block"
            >
              {part.friction}
            </m.span>
          )}
        </m.div>
      </m.div>
    </>
  );
}

function Beat({ beat, index, total, progress }: { beat: StoryBeat; index: number; total: number; progress: MotionValue<number> }) {
  const start = index / total;
  const end = (index + 1) / total;
  const first = index === 0;
  const last = index === total - 1;
  // Strictly sequential: one beat has fully left before the next arrives, so text never overlaps.
  // (Offsets stay within 0–1 and increase — scroll-linked opacity is hardware-accelerated.)
  const fadeInEnd = first ? 0.001 : start + 0.06;
  const fadeOutStart = last ? 0.998 : end - 0.07;
  const offsets = [first ? 0 : start, fadeInEnd, fadeOutStart, last ? 1 : end - 0.01];
  const opacity = useTransform(progress, offsets, [first ? 1 : 0, 1, 1, last ? 1 : 0]);
  const y = useTransform(progress, offsets, [first ? 0 : 28, 0, 0, last ? 0 : -28]);

  return (
    <m.div style={{ opacity, y }} className="absolute inset-x-0 bottom-0 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2">
      <p className="label text-copper-deep">
        {String(index + 1).padStart(2, "0")} / {beat.kicker}
      </p>
      <h3 className="serif mt-3 text-[clamp(2rem,4.6vw,4.4rem)] text-ink lg:mt-4">{beat.title}</h3>
      <p className="mt-4 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg lg:mt-5">{beat.body}</p>
    </m.div>
  );
}

/** Pinned scroll story: scattered requirements converge while the 3D volumes assemble into one building. */
export function MovingPartsStage({ parts, beats }: { parts: MovingPart[]; beats: StoryBeat[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const tagOpacity = useTransform(scrollYProgress, [0.66, 0.78], [0, 1]);
  const ringOpacity = useTransform(scrollYProgress, [0.55, 0.8], [0, 1]);
  const counter = useTransform(scrollYProgress, [0, 0.32, 0.72, 1], [7, 7, 1, 1]);
  const counterText = useTransform(counter, (v) => String(Math.round(v)).padStart(2, "0"));

  return (
    <div ref={ref} className="relative h-[340vh]">
      <div className="frame sticky top-16 flex h-[calc(100svh-4rem)] flex-col overflow-hidden pb-6 pt-4 lg:top-20 lg:grid lg:h-[calc(100svh-5rem)] lg:grid-cols-12 lg:gap-8 lg:pb-0 lg:pt-0">
        {/* Narrative column */}
        <div className="relative order-2 h-[34svh] min-h-60 lg:order-1 lg:col-span-5 lg:h-full">
          {beats.map((b, i) => (
            <Beat key={b.title} beat={b} index={i} total={beats.length} progress={scrollYProgress} />
          ))}
        </div>

        {/* Stage: same composition on every screen size */}
        <div className="relative order-1 min-h-0 flex-1 lg:order-2 lg:col-span-7 lg:my-24">
          <div className="absolute inset-x-0 top-0 bottom-9 lg:bottom-12">
            <LazyAssemblyScene progress={scrollYProgress} className="absolute inset-[24%] sm:inset-[20%] lg:inset-[17%]" />
            <m.div aria-hidden style={{ opacity: ringOpacity }} className="absolute inset-[9%] border border-dashed border-ink/20" />
            {parts.map((p, i) => (
              <Part key={p.label} part={p} index={i} total={parts.length} progress={scrollYProgress} />
            ))}
          </div>
          {/* Caption sits in its own row under the diagram, so it never covers a label */}
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-center lg:justify-between">
            <m.p style={{ opacity: tagOpacity }} className="label whitespace-nowrap bg-forest px-3 py-1.5 text-[0.7rem] text-bone sm:px-4 sm:py-2 sm:text-[0.72rem]">
              One contact · Abdullah Anwaar
            </m.p>
            <div className="label hidden items-baseline gap-3 text-ink-soft lg:flex">
              Points of contact
              <m.span className="serif text-5xl tracking-normal text-ink">{counterText}</m.span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
