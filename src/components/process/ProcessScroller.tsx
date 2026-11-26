"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import type { ProcessStep } from "@/data/content";

/**
 * A pinned numeral (desktop) that changes as each step reaches the middle of the screen.
 * Steps are ordinary content, so the page reads perfectly without JavaScript.
 */
export function ProcessScroller({ steps }: { steps: ProcessStep[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      {/* Pinned indicator */}
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-32">
          <div className="relative h-[17rem] overflow-hidden">
            <AnimatePresence initial={false}>
              <m.span
                key={active}
                className="serif absolute inset-0 text-[17rem] leading-[0.8] text-copper"
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                exit={{ y: "-100%" }}
                transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
              >
                {steps[active].n}
              </m.span>
            </AnimatePresence>
          </div>
          <ol className="mt-8 flex gap-2" aria-hidden>
            {steps.map((s, i) => (
              <li key={s.n} className="h-1 flex-1 overflow-hidden bg-ink/12">
                <span className={`block h-full bg-ink transition-transform duration-700 ${i <= active ? "translate-x-0" : "-translate-x-full"}`} />
              </li>
            ))}
          </ol>
          <p className="label mt-4 text-ink-soft">
            Step {active + 1} of {steps.length}
          </p>
        </div>
      </div>

      {/* Steps */}
      <ol className="relative lg:col-span-7">
        <span aria-hidden className="absolute bottom-0 left-[1.15rem] top-0 w-px bg-ink/15 lg:hidden" />
        {steps.map((s, i) => (
          <li
            key={s.n}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-index={i}
            className="relative pb-14 pl-14 last:pb-0 lg:flex lg:min-h-[62vh] lg:flex-col lg:justify-center lg:pb-0 lg:pl-0"
          >
            <span
              aria-hidden
              className={`absolute left-0 top-0 grid size-9 place-items-center rounded-full border text-xs font-medium transition-colors duration-500 lg:hidden ${
                i <= active ? "border-forest bg-forest text-bone" : "border-ink/25 bg-bone text-ink"
              }`}
            >
              {s.n}
            </span>
            <div className={`transition-opacity duration-700 lg:border-t lg:border-ink/15 lg:pt-8 ${i === active ? "lg:opacity-100" : "lg:opacity-35"}`}>
              <h3 className="serif text-[clamp(2.1rem,4.4vw,4rem)] leading-[0.95] text-ink">{s.title}</h3>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink">{s.body}</p>
              <p className="mt-4 max-w-xl border-l-2 border-copper pl-4 text-ink-soft">{s.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
