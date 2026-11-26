"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, useScroll } from "motion/react";
import * as m from "motion/react-m";
import { navigation } from "@/data/content";
import { site } from "@/lib/site";

/**
 * Minimal header: wordmark, a live indicator naming the section in view, and a full-screen index menu.
 * The bar uses mix-blend-difference so it reads on both light and dark sections without switching themes.
 */
export function Header() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<{ label: string; index: number } | null>(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const sections = navigation
      .map((n, index) => ({ el: document.querySelector<HTMLElement>(n.href), label: n.label, index }))
      .filter((s): s is { el: HTMLElement; label: string; index: number } => Boolean(s.el));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const match = sections.find((s) => s.el === e.target);
          if (match) setCurrent({ label: match.label, index: match.index });
        }
        if (window.scrollY < window.innerHeight * 0.5) setCurrent(null);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s.el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 text-bone mix-blend-difference">
        <div className="frame flex h-20 items-center justify-between gap-6">
          <a href="#top" onClick={close} className="serif text-2xl tracking-tight" aria-label={`${site.name}, back to top`}>
            Abdullah Anwaar
          </a>

          <div aria-live="polite" className="label hidden h-4 min-w-48 overflow-hidden md:block">
            <AnimatePresence mode="wait" initial={false}>
              <m.span
                key={current?.label ?? "intro"}
                className="block"
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                exit={{ y: "-100%" }}
                transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
              >
                {current ? `${String(current.index + 1).padStart(2, "0")} — ${current.label}` : `${site.role} · ${site.locationShort}`}
              </m.span>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-6">
            <a href="#contact" className="label hidden underline-offset-8 hover:underline sm:block">
              Start a Conversation
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="label flex min-h-11 items-center gap-3"
            >
              <span>{open ? "Close" : "Menu"}</span>
              <span aria-hidden className="relative block h-3 w-7">
                <span className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Reading progress: a hairline down the right edge */}
      <m.div
        aria-hidden
        className="fixed right-0 top-0 z-40 hidden h-full w-px origin-top bg-copper lg:block"
        style={{ scaleY: scrollYProgress }}
      />

      <AnimatePresence>
        {open && (
          <m.nav
            id="site-menu"
            aria-label="Site"
            className="fixed inset-0 z-40 overflow-y-auto bg-forest text-bone"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="facade absolute inset-0" aria-hidden />
            <div className="frame relative grid min-h-full gap-12 pb-12 pt-28 lg:grid-cols-12">
              <ol className="lg:col-span-8">
                {navigation.map((item, i) => (
                  <li key={item.href} className="overflow-hidden border-b border-bone/10">
                    <m.a
                      href={item.href}
                      onClick={close}
                      className="group flex items-baseline gap-5 py-3 sm:py-4"
                      initial={{ y: "100%" }}
                      animate={{ y: "0%" }}
                      transition={{ delay: 0.25 + i * 0.05, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <span className="label w-8 text-sage">{String(i + 1).padStart(2, "0")}</span>
                      <span className="serif text-[clamp(2.4rem,6vw,5rem)] transition-[color,transform] duration-500 group-hover:translate-x-3 group-hover:text-copper-light">
                        {item.label}
                      </span>
                    </m.a>
                  </li>
                ))}
              </ol>
              <m.div
                className="flex flex-col justify-end gap-6 lg:col-span-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <p className="serif text-3xl">{site.tagline}</p>
                <p className="text-sm text-bone/60">
                  {site.role}
                  <br />
                  {site.location}
                </p>
                <a href="#contact" onClick={close} className="label self-start border-b border-copper-light pb-1 text-copper-light">
                  Start a Conversation
                </a>
              </m.div>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </>
  );
}
