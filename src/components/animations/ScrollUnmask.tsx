"use client";

import { useRef } from "react";
import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";

/** An image window that opens from a narrow crop to full frame as it travels up the viewport. */
export function ScrollUnmask({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const clipPath = useTransform(scrollYProgress, [0, 1], ["inset(14% 22% 14% 22%)", "inset(0% 0% 0% 0%)"], { clamp: false });
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1], { clamp: false });

  return (
    <m.div ref={ref} className={`relative overflow-hidden ${className ?? ""}`} style={{ clipPath }}>
      <m.div className="absolute inset-0" style={{ scale }}>
        {children}
      </m.div>
    </m.div>
  );
}
