"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Volume2 } from "lucide-react";
import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";

/**
 * Plays silently (captions are part of the picture) while it is on screen and pauses when it leaves.
 * One tap restarts it with sound and full controls. Nothing is downloaded until the section is close,
 * and phones get the lighter file. No autoplay for reduced-motion or data-saver visitors.
 */
export function MetaWebVideo() {
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [watching, setWatching] = useState(false);
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "start 35%"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);

  useEffect(() => {
    const el = frame.current;
    const v = video.current;
    if (!el || !v) return;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    const quiet = window.matchMedia("(prefers-reduced-motion: reduce)").matches || Boolean(nav.connection?.saveData);

    const load = () => {
      if (!v.src) v.src = window.innerWidth < 768 ? "/video/meta-web-540.mp4" : "/video/meta-web-1080.mp4";
    };
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        load();
        near.disconnect();
      },
      { rootMargin: "400px 0px" },
    );
    const inView = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) v.pause();
        else if (!quiet && v.muted) {
          load();
          v.play().catch(() => {});
        }
      },
      { threshold: 0.4 },
    );
    if (!quiet) near.observe(el);
    inView.observe(el);
    return () => {
      near.disconnect();
      inView.disconnect();
    };
  }, []);

  const watch = () => {
    const v = video.current;
    if (!v) return;
    if (!v.src) v.src = window.innerWidth < 768 ? "/video/meta-web-540.mp4" : "/video/meta-web-1080.mp4";
    v.muted = false;
    v.loop = false;
    v.currentTime = 0;
    setWatching(true);
    v.play().catch(() => {});
  };

  const onTime = () => {
    const v = video.current;
    if (v?.duration && bar.current) bar.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
  };

  return (
    <m.div ref={frame} style={{ scale }} className="relative">
      {/* Copper corner brackets frame the screen */}
      <span aria-hidden className="absolute -left-2 -top-2 size-10 border-l-2 border-t-2 border-copper-light sm:-left-3 sm:-top-3 sm:size-14" />
      <span aria-hidden className="absolute -bottom-2 -right-2 size-10 border-b-2 border-r-2 border-copper-light sm:-bottom-3 sm:-right-3 sm:size-14" />

      <div className="relative aspect-video overflow-hidden bg-ink shadow-[0_40px_120px_-40px_rgb(0_0_0/0.9)]">
        <video
          ref={video}
          className="absolute inset-0 size-full object-cover"
          poster="/video/meta-web-poster.jpg"
          preload="none"
          muted
          loop
          playsInline
          controls={watching}
          onTimeUpdate={onTime}
          aria-label="Abdullah Anwaar introduces Meta Web: an interactive 3D way to explore real estate"
        />
        {!watching && (
          <button type="button" onClick={watch} aria-label="Watch the Meta Web film with sound" className="group absolute inset-0 cursor-pointer">
            {/* Kept clear of the captions at the bottom of the picture */}
            <span className="absolute right-3 top-3 inline-flex min-h-9 items-center gap-2 rounded-full bg-copper px-3 text-xs font-medium text-bone transition-colors group-hover:bg-copper-deep sm:right-5 sm:top-5 sm:min-h-11 sm:gap-2.5 sm:px-5 sm:text-sm">
              <span className="relative flex size-2.5">
                <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-bone/80 motion-reduce:hidden" />
                <span aria-hidden className="relative size-2.5 rounded-full bg-bone" />
              </span>
              <span>
                <span className="hidden sm:inline">Watch with </span>
                <span className="capitalize sm:normal-case">sound</span>
              </span>
              <Volume2 aria-hidden className="size-4" />
            </span>
            <span
              aria-hidden
              className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-bone/90 text-forest opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:opacity-100 sm:size-20"
            >
              <Play className="size-6 translate-x-0.5 fill-current" />
            </span>
          </button>
        )}
        {!watching && (
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-bone/20">
            <span ref={bar} className="block h-full origin-left scale-x-0 bg-copper-light" />
          </span>
        )}
      </div>
    </m.div>
  );
}
