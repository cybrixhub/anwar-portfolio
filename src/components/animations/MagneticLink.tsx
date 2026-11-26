"use client";

import Link from "next/link";
import { useMotionValue, useSpring } from "motion/react";
import * as m from "motion/react-m";

type Props = {
  href: string;
  className?: string;
  children: React.ReactNode;
  strength?: number;
  external?: boolean;
};

/** A link that leans towards a mouse pointer. Touch and keyboard users get a normal link. */
export function MagneticLink({ href, className, children, strength = 0.3, external }: Props) {
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <m.span onPointerMove={onMove} onPointerLeave={reset} style={{ x, y }} className="inline-flex">
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={`w-full ${className ?? ""}`}>
          {children}
        </a>
      ) : (
        <Link href={href} className={`w-full ${className ?? ""}`}>
          {children}
        </Link>
      )}
    </m.span>
  );
}
