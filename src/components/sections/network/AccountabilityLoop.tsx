"use client";

import * as m from "motion/react-m";
import type { LoopStep } from "@/data/content";

const R = 38;

function at(i: number, total: number, r = R) {
  const a = -Math.PI / 2 + (i / total) * Math.PI * 2;
  return { x: Math.round((50 + Math.cos(a) * r) * 100) / 100, y: Math.round((50 + Math.sin(a) * r) * 100) / 100 };
}

/** A closed loop that draws itself in; a single point travels it to show the cycle never ends. */
export function AccountabilityLoop({ steps }: { steps: LoopStep[] }) {
  const ringPath = `M50 ${50 - R} a${R} ${R} 0 1 1 0 ${2 * R} a${R} ${R} 0 1 1 0 ${-2 * R}`;

  return (
    <>
    <div className="relative mx-auto aspect-square w-full max-w-[38rem]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible" aria-hidden>
        <circle cx="50" cy="50" r={R} fill="none" stroke="#f7f5ef" strokeOpacity="0.1" strokeWidth="0.3" />
        <m.path
          d={ringPath}
          fill="none"
          stroke="#cf9677"
          strokeWidth="0.4"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 2.4, ease: [0.76, 0, 0.24, 1] }}
        />
        <circle r="1.3" fill="#cf9677" className="motion-reduce:hidden">
          <animateMotion dur="14s" repeatCount="indefinite" path={ringPath} />
        </circle>
        {steps.map((_, i) => {
          const p = at(i, steps.length);
          return (
            <m.circle
              key={i}
              cx={p.x}
              cy={p.y}
              r="2.2"
              fill="#172d29"
              stroke="#cf9677"
              strokeWidth="0.4"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.35, duration: 0.5 }}
            />
          );
        })}
      </svg>

      {steps.map((s, i) => {
        const p = at(i, steps.length, R + 15);
        return (
          <m.div
            key={s.title}
            className="absolute hidden w-44 -translate-x-1/2 -translate-y-1/2 text-center sm:block"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 + i * 0.35, duration: 0.7 }}
          >
            <p className="label text-copper-light">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="serif mt-1 text-lg leading-tight text-bone sm:text-2xl">{s.title}</h3>
            <p className="mt-1 hidden text-xs leading-snug text-bone/55 lg:block">{s.body}</p>
          </m.div>
        );
      })}

      <div className="absolute inset-[30%] grid place-items-center text-center">
        <p className="serif text-lg leading-tight text-bone/90 sm:text-3xl">
          Feedback <em className="text-copper-light">shapes</em> the next introduction.
        </p>
      </div>
    </div>
    <ol className="mt-10 border-t border-bone/15 sm:hidden">
      {steps.map((s, i) => (
        <li key={s.title} className="grid grid-cols-[2.5rem_1fr] border-b border-bone/15 py-4">
          <span className="label pt-1 text-copper-light">{String(i + 1).padStart(2, "0")}</span>
          <span>
            <span className="serif block text-2xl text-bone">{s.title}</span>
            <span className="mt-1 block text-sm text-bone/60">{s.body}</span>
          </span>
        </li>
      ))}
    </ol>
    </>
  );
}
