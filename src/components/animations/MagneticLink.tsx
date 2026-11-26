"use client";

import { useRef } from "react";
import { useMotionValue, useSpring } from "motion/react";
import * as m from "motion/react-m";

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & { strength?: number; children: React.ReactNode };

/** A link that leans towards a mouse pointer. Touch and keyboard users get a normal link. */
export function MagneticLink({ strength = 0.35, children, className, ...rest }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <m.a ref={ref} onPointerMove={onMove} onPointerLeave={reset} style={{ x, y }} className={className} {...(rest as object)}>
      {children}
    </m.a>
  );
}
