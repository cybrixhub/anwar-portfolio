"use client";

import { useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";

/** A circular aperture that opens on the portrait as the closing scene scrolls in. */
export function PortraitIris({ src }: { src: StaticImageData }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const clipPath = useTransform(scrollYProgress, [0, 1], ["circle(9% at 50% 42%)", "circle(50% at 50% 50%)"], { clamp: false });
  const scale = useTransform(scrollYProgress, [0, 1], [1.3, 1], { clamp: false });

  return (
    <m.div ref={ref} className="relative aspect-square w-full overflow-hidden" style={{ clipPath }}>
      <m.div className="absolute inset-0" style={{ scale }}>
        <Image src={src} alt="Abdullah Anwaar" fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover object-top" />
      </m.div>
    </m.div>
  );
}
