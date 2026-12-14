"use client";

import { InView } from "@/components/visuals/InView";
import { NetworkNodes } from "@/components/visuals/DubaiScenes";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowUpRight } from "lucide-react";
import { joinLink, navigation } from "@/data/content";
import { site } from "@/lib/site";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Opaque ivory bar that sits above the page (never over photography), with page links,
 * sign-in, the membership CTA and an EXPLORE index that opens full screen.
 */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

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
      <header className="sticky top-0 z-50 border-b border-ink/12 bg-bone/95 text-ink backdrop-blur-md supports-[backdrop-filter]:bg-bone/88">
        <div className="frame flex h-16 items-center justify-between gap-4 lg:h-20">
          <Link href="/" onClick={close} className="group flex min-h-11 flex-col justify-center leading-none" aria-label="The Brokers Club, home">
            <span className="serif whitespace-nowrap text-[clamp(1.3rem,6.6vw,1.55rem)] tracking-tight lg:text-[1.8rem]">The Brokers Club</span>
            <span className="mt-1 hidden whitespace-nowrap text-xs text-ink-soft sm:block">by {site.name}</span>
          </Link>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-6">
              {navigation.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative py-2 text-sm transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-left after:bg-copper after:transition-transform after:duration-500 ${
                        active ? "font-medium text-ink after:scale-x-100" : "text-ink-soft after:scale-x-0 hover:text-ink hover:after:scale-x-100"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/login" onClick={close} className="inline-flex min-h-11 items-center whitespace-nowrap px-1 min-[400px]:px-2 text-sm text-ink-soft hover:text-ink max-[359px]:hidden">
              Sign in
            </Link>
            <Link
              href={joinLink.href}
              onClick={close}
              className="hidden min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-forest px-5 text-sm font-medium text-bone transition-colors hover:bg-copper-deep md:inline-flex"
            >
              {joinLink.label}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="explore-panel"
              className="flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-ink/20 px-3 min-[400px]:gap-3 min-[400px]:px-4 transition-colors hover:border-ink"
            >
              <span className="label text-[0.75rem] text-ink">{open ? "Close" : "Explore"}</span>
              <span aria-hidden className="relative block h-2.5 w-5">
                <span className={`absolute left-0 h-[1.5px] w-full bg-ink transition-all duration-500 ${open ? "top-[4px] rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-[1.5px] bg-ink transition-all duration-500 ${open ? "top-[4px] w-full -rotate-45" : "top-[9px] w-3/5"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            id="explore-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Explore the site"
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-forest text-bone lg:top-20"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div aria-hidden className="facade absolute inset-0" />
            <InView className="absolute -right-16 bottom-6 w-72 text-bone/[0.16] sm:w-96 lg:bottom-auto lg:right-[4%] lg:top-16 lg:w-[28rem]">
              <NetworkNodes className="h-auto w-full" />
            </InView>
            <div className="frame relative grid gap-10 py-10 lg:grid-cols-12 lg:py-16">
              <nav aria-label="Site" className="lg:col-span-8">
                <ol>
                  {navigation.map((item, i) => {
                    const active = isActive(pathname, item.href);
                    return (
                      <li key={item.href} className="overflow-hidden border-b border-bone/12">
                        <m.div
                          initial={{ y: "100%" }}
                          animate={{ y: "0%" }}
                          transition={{ delay: 0.2 + i * 0.05, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <Link
                            href={item.href}
                            onClick={close}
                            aria-current={active ? "page" : undefined}
                            className="group grid grid-cols-[2.25rem_1fr] items-baseline gap-x-3 py-4 sm:grid-cols-[3rem_1fr_auto] sm:py-5"
                          >
                            <span className="label text-sage">{String(i + 1).padStart(2, "0")}</span>
                            <span
                              className={`serif text-[clamp(2.2rem,6vw,4.6rem)] transition-[color,transform] duration-500 group-hover:translate-x-2 ${
                                active ? "italic text-copper-light" : "text-bone group-hover:text-copper-light"
                              }`}
                            >
                              {item.label}
                            </span>
                            <span className="col-start-2 text-sm text-bone/65 sm:col-start-3 sm:text-right">
                              {active ? "You are here" : item.note}
                            </span>
                          </Link>
                        </m.div>
                      </li>
                    );
                  })}
                </ol>
              </nav>
              <m.aside
                className="flex flex-col justify-end gap-6 lg:col-span-4"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <p className="serif text-3xl leading-tight sm:text-4xl">A private, verified club for UAE real estate brokers.</p>
                <p className="text-sm leading-relaxed text-bone/70">
                  Founded by {site.name}. {site.location}.
                </p>
                <Link
                  href={joinLink.href}
                  onClick={close}
                  className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full bg-copper px-6 text-sm font-medium text-bone transition-colors hover:bg-copper-deep"
                >
                  {joinLink.label}
                  <ArrowUpRight aria-hidden className="size-4" />
                </Link>
                <Link href="/login" onClick={close} className="inline-flex min-h-11 items-center self-start text-sm underline underline-offset-4">
                  Sign in
                </Link>
              </m.aside>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
