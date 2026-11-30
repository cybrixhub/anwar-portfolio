"use client";

import { Fragment } from "react";
import * as m from "motion/react-m";

type Props = {
  text: string;
  className?: string;
  as?: "h2" | "h3" | "p";
  id?: string;
  /** Words to set in italic copper, matched exactly */
  accent?: string[];
  accentClassName?: string;
  delay?: number;
};

/** Words rise out of individual masks as the heading enters the viewport. */
export function WordsReveal({ text, className, as = "h2", id, accent = [], accentClassName = "italic text-copper", delay = 0 }: Props) {
  const Tag = m[as];
  const words = text.split(" ");
  return (
    <Tag
      // Remount when the copy changes so every word takes part in the reveal
      key={text}
      id={id}
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ staggerChildren: 0.045, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <Fragment key={i}>
          <span aria-hidden className="-mb-[0.16em] -mr-[0.08em] inline-block overflow-hidden pb-[0.24em] pr-[0.08em] align-bottom">
            <m.span
              className={`inline-block ${accent.includes(w.replace(/[.,?]/g, "")) ? accentClassName : ""}`}
              variants={{ hidden: { y: "135%" }, shown: { y: "0%" } }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              {w}
            </m.span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </Tag>
  );
}
