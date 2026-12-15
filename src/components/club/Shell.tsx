"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/lib/club/actions/auth";

type Item = { href: string; label: string; count?: number };

/** Frame of the member and company areas: brand, who is signed in, and one row of sections. */
export function Shell({ who, items, children }: { who: string; items: Item[]; children: React.ReactNode }) {
  const pathname = usePathname();
  const root = items[0].href;
  const row = useRef<HTMLUListElement>(null);

  // On a phone the row scrolls sideways; keep the current section in view
  useEffect(() => {
    const ul = row.current;
    const li = ul?.querySelector<HTMLElement>('[aria-current="page"]')?.parentElement;
    if (ul && li) ul.scrollLeft = li.offsetLeft - ul.offsetLeft - 20;
  }, [pathname]);

  return (
    <div className="min-h-dvh bg-limestone text-ink">
      <header className="bg-forest text-bone">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 pt-5 sm:px-8">
          <Link href="/brokers-club" className="serif py-2 text-2xl leading-none">
            The Brokers Club
          </Link>
          <div className="flex min-w-0 items-center gap-4 text-sm">
            <span className="hidden truncate text-bone/75 sm:block">{who}</span>
            <form action={signOut}>
              <button type="submit" className="min-h-11 whitespace-nowrap rounded-full px-4 ring-1 ring-bone/25 hover:ring-bone">
                Sign out
              </button>
            </form>
          </div>
        </div>
        <nav aria-label="Your account" className="mx-auto max-w-6xl sm:px-3">
          <ul ref={row} className="flex gap-1 overflow-x-auto px-3 pt-4 [scrollbar-width:none] sm:px-2 [&::-webkit-scrollbar]:hidden">
            {items.map((i) => {
              const on = i.href === root ? pathname === root : pathname.startsWith(i.href);
              return (
                <li key={i.href} className="shrink-0">
                  <Link
                    href={i.href}
                    aria-current={on ? "page" : undefined}
                    className={`flex min-h-12 items-center gap-2 rounded-t-2xl px-4 text-sm transition-colors ${on ? "bg-limestone text-ink" : "text-bone/80 hover:text-bone"}`}
                  >
                    {i.label}
                    {i.count ? (
                      <span className="min-w-5 rounded-full bg-copper px-1.5 py-0.5 text-center text-xs text-bone">
                        {i.count}
                        <span className="sr-only"> new</span>
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">{children}</main>
    </div>
  );
}

/** Title row of a page inside the shell. */
export function Title({ children, note, action }: { children: React.ReactNode; note?: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="serif text-4xl leading-none sm:text-5xl">{children}</h1>
        {note && <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">{note}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
