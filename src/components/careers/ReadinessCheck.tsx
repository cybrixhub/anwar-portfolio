"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { readinessChecks } from "@/data/brokerJobs";

/** "Are you broker-ready?" self-check. Runs in the browser only — nothing is stored or sent. */
export function ReadinessCheck() {
  const [done, setDone] = useState<number[]>([]);
  const total = readinessChecks.length;
  const score = done.length;
  const pct = score / total;
  const r = 54;
  const c = 2 * Math.PI * r;
  const verdict =
    score === total
      ? "You look broker-ready. Browse the roles and apply."
      : score >= total / 2
        ? "You're close. Entry and training-supported roles are a good fit."
        : "Start with a trainee role — brokerages support the BRN route.";

  return (
    <div className="grid gap-10 bg-bone p-6 ring-1 ring-ink/12 sm:p-10 md:grid-cols-[auto_1fr] md:items-center">
      <div className="relative mx-auto grid size-40 place-items-center">
        <svg viewBox="0 0 128 128" className="absolute inset-0 -rotate-90" aria-hidden>
          <circle cx="64" cy="64" r={r} fill="none" stroke="currentColor" strokeWidth="6" className="text-ink/10" />
          <circle
            cx="64"
            cy="64"
            r={r}
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            className="text-copper transition-[stroke-dashoffset] duration-700 ease-out"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - pct)}
          />
        </svg>
        <p className="text-center">
          <span className="serif block text-5xl text-ink">
            {score}/{total}
          </span>
          <span className="label text-ink-soft">ready</span>
        </p>
      </div>
      <div>
        <fieldset>
          <legend className="serif text-3xl leading-tight text-ink sm:text-4xl">Are you broker-ready?</legend>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {readinessChecks.map((t, i) => {
              const on = done.includes(i);
              return (
                <li key={t}>
                  <label
                    className={`flex h-full cursor-pointer items-start gap-3 border p-4 text-sm leading-snug transition-colors duration-300 ${
                      on ? "border-forest bg-forest text-bone" : "border-ink/15 text-ink hover:border-ink/35"
                    }`}
                  >
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={on}
                      onChange={() => setDone((d) => (on ? d.filter((x) => x !== i) : [...d, i]))}
                    />
                    <span aria-hidden className={`grid size-5 shrink-0 place-items-center rounded-full border transition-colors ${on ? "border-copper-light bg-copper-light text-forest" : "border-ink/30"}`}>
                      {on && <Check className="size-3" />}
                    </span>
                    {t}
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>
        <p aria-live="polite" className="mt-6 text-sm font-medium text-forest">
          {verdict}
        </p>
      </div>
    </div>
  );
}
