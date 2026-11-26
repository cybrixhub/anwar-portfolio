"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import type { ServiceChapter } from "@/data/services";

const RADIUS = 42; // % of the stage

function nodePosition(i: number, total: number) {
  const a = -Math.PI / 2 + (i / total) * Math.PI * 2;
  return { x: Math.round((50 + Math.cos(a) * RADIUS) * 100) / 100, y: Math.round((50 + Math.sin(a) * RADIUS) * 100) / 100 };
}

/**
 * Abdullah at the centre, specialist capabilities in orbit.
 * The orbit is pure CSS (paused on hover/focus); selecting a node reveals its capabilities.
 */
export function EcosystemOrbit({ chapters, portrait }: { chapters: ServiceChapter[]; portrait: StaticImageData }) {
  const [active, setActive] = useState(0);
  const current = chapters[active];
  const nodes = chapters.map((c, i) => ({ ...c, ...nodePosition(i, chapters.length) }));

  return (
    <div className="grid items-center gap-12 lg:grid-cols-12">
      <div className="orbit-stage relative mx-auto aspect-square w-[82%] max-w-[40rem] sm:w-full lg:order-2 lg:col-span-7">
        {/* Static rings */}
        <div aria-hidden className="absolute inset-[8%] rounded-full border border-ink/10" />
        <div aria-hidden className="absolute inset-[22%] rounded-full border border-dashed border-ink/15" />

        {/* Rotating layer */}
        <div className="absolute inset-0 animate-orbit">
          <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full">
            {nodes.map((n, i) => (
              <line
                key={n.id}
                x1="50"
                y1="50"
                x2={n.x}
                y2={n.y}
                stroke={i === active ? "#a66d4f" : "#202321"}
                strokeOpacity={i === active ? 0.9 : 0.12}
                strokeWidth={i === active ? 0.35 : 0.2}
                className="transition-all duration-500"
              />
            ))}
          </svg>
          {nodes.map((n, i) => {
            const on = i === active;
            return (
              <div key={n.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
                <div className="animate-orbit-reverse">
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className={`group flex min-h-11 items-center gap-2 whitespace-nowrap px-3 py-2 text-xs font-medium transition-colors duration-500 sm:px-5 sm:py-3 sm:text-base ${
                      on ? "bg-copper text-bone" : "border border-ink/15 bg-bone text-ink hover:border-copper"
                    }`}
                  >
                    <span className={`font-serif ${on ? "text-bone/80" : "text-copper-deep"}`}>{n.index}</span>
                    {n.short}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Centre: the one relationship */}
        <div className="absolute inset-[33%] overflow-hidden rounded-full border-4 border-bone shadow-[0_30px_80px_-30px_rgb(23_45_41/0.6)]">
          <Image src={portrait} alt="Abdullah Anwaar, the central point of contact" fill sizes="(min-width: 1024px) 14rem, 34vw" className="object-cover object-[50%_18%]" />
        </div>
        <p className="label absolute left-1/2 top-[68%] hidden sm:block -translate-x-1/2 whitespace-nowrap bg-forest px-3 py-1.5 text-[0.6rem] text-bone">
          Your one contact
        </p>
      </div>

      {/* Capability reveal */}
      <div aria-live="polite" className="min-h-[22rem] lg:order-1 lg:col-span-5">
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={current.id}
            initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-end gap-5 border-b border-ink/15 pb-6">
              <span className="serif outline-text text-[7rem] leading-[0.75] text-copper">{current.index}</span>
              <h3 className="serif pb-1 text-3xl text-ink sm:text-4xl">{current.title}</h3>
            </div>
            <p className="mt-6 max-w-md leading-relaxed text-ink-soft">{current.summary}</p>
            <ul className="mt-6 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
              {current.items.map(({ title: c }, i) => (
                <m.li
                  key={c}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.04 }}
                  className="flex items-center gap-3 border-b border-ink/10 py-2.5 text-sm text-ink"
                >
                  <span aria-hidden className="size-1 bg-copper" />
                  {c}
                </m.li>
              ))}
            </ul>
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
