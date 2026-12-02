"use client";

import { useEffect, useRef } from "react";

/**
 * Wraps a decorative visual and marks it visible the first time it scrolls into view,
 * so its draw-in animation plays when people actually see it (CSS handles the rest).
 */
export function InView({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.visible = "";
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} aria-hidden className={`art pointer-events-none ${className}`}>
      {children}
    </div>
  );
}
