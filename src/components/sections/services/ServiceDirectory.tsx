"use client";

import { useState } from "react";
import { AnimatePresence, useMotionValue, useSpring } from "motion/react";
import * as m from "motion/react-m";
import { Plus } from "lucide-react";
import type { ServiceChapter, ServiceKey } from "@/data/services";
import { ServiceArt } from "./ServiceArt";

type Layout = "split" | "index" | "sentence";
const layouts: Layout[] = ["split", "index", "sentence", "split", "index"];

function Roles({ chapter }: { chapter: ServiceChapter }) {
  return (
    <dl className="grid gap-px bg-bone/10 sm:grid-cols-2">
      <div className="bg-forest p-5">
        <dt className="label text-copper-light">Abdullah advises</dt>
        <dd className="mt-3 text-sm leading-relaxed text-bone/80">{chapter.advise}</dd>
      </div>
      <div className="bg-forest p-5">
        <dt className="label text-sage">Partners deliver</dt>
        <dd className="mt-3 text-sm leading-relaxed text-bone/80">{chapter.partners}</dd>
      </div>
    </dl>
  );
}

/** Each chapter opens into its own composition, so the five never read as identical cards. */
function ChapterBody({ chapter, layout }: { chapter: ServiceChapter; layout: Layout }) {
  if (layout === "split") {
    return (
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="bg-forest-deep p-8 text-copper-light lg:col-span-5">
          <ServiceArt id={chapter.id} className="h-auto w-full" />
        </div>
        <div className="lg:col-span-7">
          <p className="serif text-3xl text-bone sm:text-4xl">{chapter.summary}</p>
          <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
            {chapter.capabilities.map((c) => (
              <li key={c} className="flex items-center justify-between border-b border-bone/10 py-3 text-bone/85">
                {c}
                <span aria-hidden className="text-copper-light">↗</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Roles chapter={chapter} />
          </div>
        </div>
      </div>
    );
  }

  if (layout === "index") {
    return (
      <div className="grid gap-10 lg:grid-cols-12">
        <ol className="lg:col-span-7">
          {chapter.capabilities.map((c, i) => (
            <li key={c} className="group flex items-baseline gap-6 border-b border-bone/10 py-3">
              <span className="label w-8 text-sage">{String(i + 1).padStart(2, "0")}</span>
              <span className="serif text-3xl text-bone transition-colors duration-300 group-hover:text-copper-light sm:text-4xl">{c}</span>
            </li>
          ))}
        </ol>
        <div className="flex flex-col gap-8 lg:col-span-5">
          <p className="text-lg leading-relaxed text-bone/80">{chapter.summary}</p>
          <div className="border border-bone/10 p-6 text-sage">
            <ServiceArt id={chapter.id} className="mx-auto h-auto w-4/5" />
          </div>
          <Roles chapter={chapter} />
        </div>
      </div>
    );
  }

  const rest = chapter.capabilities.slice(0, -1);
  const last = chapter.capabilities[chapter.capabilities.length - 1];
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <p className="serif text-[clamp(2rem,4vw,3.6rem)] leading-[1.05] text-bone lg:col-span-8">
        Abdullah shapes the plan. Specialists build it —{" "}
        {rest.map((c) => (
          <span key={c}>
            <em className="text-copper-light">{c.toLowerCase()}</em>,{" "}
          </span>
        ))}
        and <em className="text-copper-light">{last.toLowerCase()}</em>, coordinated through one contact.
      </p>
      <div className="flex flex-col justify-between gap-8 lg:col-span-4">
        <div className="text-copper-light">
          <ServiceArt id={chapter.id} className="h-auto w-full" />
        </div>
        <Roles chapter={chapter} />
      </div>
    </div>
  );
}

export function ServiceDirectory({ chapters }: { chapters: ServiceChapter[] }) {
  const [open, setOpen] = useState<ServiceKey | null>(null);
  const [preview, setPreview] = useState<ServiceKey | null>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 180, damping: 24 });
  const y = useSpring(useMotionValue(0), { stiffness: 180, damping: 24 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    x.set(e.clientX + 24);
    y.set(e.clientY - 120);
  };

  return (
    <div onPointerMove={onMove} className="relative">
      <ul className="border-t border-bone/15 [&:hover>li]:opacity-50 [&>li:hover]:opacity-100">
        {chapters.map((c, i) => {
          const isOpen = open === c.id;
          return (
            <li key={c.id} id={`service-${c.id}`} className="scroll-mt-24 border-b border-bone/15 transition-opacity duration-500">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`chapter-${c.id}`}
                  onClick={() => setOpen(isOpen ? null : c.id)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && !isOpen && setPreview(c.id)}
                  onPointerLeave={() => setPreview(null)}
                  className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-5 py-7 text-left sm:gap-x-10 sm:py-10 lg:grid-cols-[6rem_1fr_18rem_auto]"
                >
                  <span className="label text-copper-light">{c.index}</span>
                  <span className="serif text-[clamp(2rem,5.6vw,5.4rem)] text-bone transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4">
                    {c.title}
                  </span>
                  <span className="hidden text-sm leading-relaxed text-bone/60 lg:block">{c.summary}</span>
                  <span
                    aria-hidden
                    className={`grid size-11 place-items-center rounded-full border transition-all duration-500 ${
                      isOpen ? "rotate-45 border-copper bg-copper text-bone" : "border-bone/25 text-bone group-hover:border-copper-light"
                    }`}
                  >
                    <Plus className="size-4" />
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <m.div
                    id={`chapter-${c.id}`}
                    key="body"
                    initial={{ height: 0, clipPath: "inset(0 0 100% 0)" }}
                    animate={{ height: "auto", clipPath: "inset(0 0 0% 0)" }}
                    exit={{ height: 0, clipPath: "inset(0 0 100% 0)" }}
                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-14 pt-2">
                      <ChapterBody chapter={c} layout={layouts[i % layouts.length]} />
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      {/* Cursor-following preview of each chapter's drawing (mouse only) */}
      <m.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-30 hidden lg:block" style={{ x, y }}>
        <AnimatePresence>
          {preview && (
            <m.div
              key={preview}
              initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-72 bg-limestone p-5 text-copper-deep shadow-2xl"
            >
              <ServiceArt id={preview} className="h-auto w-full" />
            </m.div>
          )}
        </AnimatePresence>
      </m.div>
    </div>
  );
}
