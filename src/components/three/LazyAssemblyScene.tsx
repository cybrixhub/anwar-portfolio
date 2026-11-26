"use client";

import dynamic from "next/dynamic";
import type { MotionValue } from "motion/react";
import { useMediaQuery } from "@/lib/useMediaQuery";

const AssemblyScene = dynamic(() => import("./AssemblyScene"), { ssr: false });

/** WebGL only on large screens with enough cores; everyone else gets the HTML version of the same story. */
export function useCan3D() {
  const desktop = useMediaQuery("(min-width: 1024px)");
  return desktop && typeof navigator !== "undefined" && (navigator.hardwareConcurrency ?? 8) > 4;
}

export function LazyAssemblyScene({ progress, className }: { progress: MotionValue<number>; className?: string }) {
  return <AssemblyScene progress={progress} className={className} />;
}
