"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { MotionValue } from "motion/react";

const AssemblyScene = dynamic(() => import("./AssemblyScene"), { ssr: false });

/**
 * The same 3D assembly on every screen size. Three.js is only downloaded when the section
 * comes within reach of the viewport, and the scene itself renders only while visible.
 * Devices that ask to save data keep the lightweight HTML labels on their own.
 */
export function LazyAssemblyScene({ progress, className }: { progress: MotionValue<number>; className?: string }) {
  const marker = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = marker.current;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (!el || nav.connection?.saveData) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={marker} className={className}>
      {near && <AssemblyScene progress={progress} className="absolute inset-0" />}
    </div>
  );
}
