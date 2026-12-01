"use client";

import * as m from "motion/react-m";
import type { LoopStep } from "@/data/content";

// Ring drawn in its own 52×52 box
const C = 26;
const R = 22;
const ringPath = `M${C} ${C - R} a${R} ${R} 0 1 1 0 ${2 * R} a${R} ${R} 0 1 1 0 ${-2 * R}`;

function node(i: number, total: number) {
  const a = -Math.PI / 2 + (i / total) * Math.PI * 2;
  return { x: Math.round((C + Math.cos(a) * R) * 100) / 100, y: Math.round((C + Math.sin(a) * R) * 100) / 100 };
}

// Wide layout: each label is anchored outside its node and grows away from the ring
const places = [
  "@min-[40rem]:bottom-[79.5%] @min-[40rem]:left-1/2 @min-[40rem]:w-[46%] @min-[40rem]:-translate-x-1/2 @min-[40rem]:text-center",
  "@min-[40rem]:left-[75.5%] @min-[40rem]:right-0 @min-[40rem]:top-[45.1%] @min-[40rem]:-translate-y-1/2",
  "@min-[40rem]:left-[68%] @min-[40rem]:right-0 @min-[40rem]:top-[76.7%] @min-[40rem]:-mt-3",
  "@min-[40rem]:left-0 @min-[40rem]:right-[68%] @min-[40rem]:top-[76.7%] @min-[40rem]:-mt-3 @min-[40rem]:text-right",
  "@min-[40rem]:left-0 @min-[40rem]:right-[75.5%] @min-[40rem]:top-[45.1%] @min-[40rem]:-translate-y-1/2 @min-[40rem]:text-right",
];

/**
 * A closed loop that draws itself in; a single point travels it to show the cycle never ends.
 * The layout follows the space it is given (container query): labels around the ring when there is
 * room for them, otherwise a numbered ring with the steps listed underneath.
 */
export function AccountabilityLoop({ steps }: { steps: LoopStep[] }) {
  return (
    <div className="@container">
      <div className="relative mx-auto max-w-[54rem] @min-[40rem]:aspect-[100/78]">
        <div className="relative mx-auto aspect-square w-full max-w-[20rem] @min-[40rem]:absolute @min-[40rem]:left-[24%] @min-[40rem]:top-[20.5%] @min-[40rem]:w-[52%] @min-[40rem]:max-w-none">
          <svg viewBox="0 0 52 52" className="absolute inset-0 size-full" aria-hidden>
            <circle cx={C} cy={C} r={R} fill="none" stroke="#f7f5ef" strokeOpacity="0.1" strokeWidth="0.2" />
            <m.path
              d={ringPath}
              fill="none"
              stroke="#cf9677"
              strokeWidth="0.25"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 2.4, ease: [0.76, 0, 0.24, 1] }}
            />
            <circle r="0.8" fill="#cf9677" className="motion-reduce:hidden">
              <animateMotion dur="14s" repeatCount="indefinite" path={ringPath} />
            </circle>
            {steps.map((s, i) => {
              const p = node(i, steps.length);
              return (
                <g key={s.title}>
                  <circle cx={p.x} cy={p.y} r="2.5" fill="#172d29" stroke="#cf9677" strokeWidth="0.25" />
                  <text x={p.x} y={p.y + 0.7} textAnchor="middle" fontSize="2" fontFamily="var(--font-outfit)" fill="#f7f5ef">
                    {i + 1}
                  </text>
                </g>
              );
            })}
          </svg>
          <p className="serif absolute inset-x-[22%] top-1/2 -translate-y-1/2 text-center text-2xl leading-tight text-bone/90 xl:text-3xl">
            Feedback <em className="text-copper-light">shapes</em> the next introduction.
          </p>
        </div>

        <ol className="mt-8 border-t border-bone/15 @min-[40rem]:mt-0 @min-[40rem]:border-0">
          {steps.map((s, i) => (
            <m.li
              key={s.title}
              className={`grid grid-cols-[2.5rem_1fr] border-b border-bone/15 py-4 @min-[40rem]:absolute @min-[40rem]:block @min-[40rem]:border-0 @min-[40rem]:py-0 ${places[i]}`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.7 }}
            >
              <span aria-hidden className="label pt-1 text-copper-light @min-[40rem]:hidden">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="serif text-2xl leading-tight text-bone @min-[40rem]:text-xl @min-[46rem]:text-2xl">{s.title}</h3>
                <p className="mt-1 text-sm leading-snug text-bone/70 @min-[40rem]:text-[0.8rem]">{s.body}</p>
              </div>
            </m.li>
          ))}
        </ol>
      </div>
    </div>
  );
}
