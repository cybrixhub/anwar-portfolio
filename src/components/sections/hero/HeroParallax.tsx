"use client";

import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";

/** Slow push-in and drift on the hero photograph as the page starts to scroll. */
export function HeroParallax({ children, className }: { children: React.ReactNode; className?: string }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], ["0%", "12%"]);
  const scale = useTransform(scrollY, [0, 900], [1, 1.08]);
  return (
    <m.div className={className} style={{ y, scale }}>
      {children}
    </m.div>
  );
}
