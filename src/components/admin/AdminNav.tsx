"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BriefcaseBusiness,
  BadgeCheck,
  Building2,
  CalendarCheck,
  ChartNoAxesColumn,
  ExternalLink,
  FileText,
  HelpCircle,
  History,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  Mail,
  MessageSquareText,
  Package,
  Send,
  Settings,
  UserRoundCheck,
  X,
} from "lucide-react";
import { logout } from "@/app/admin/actions";

type Counts = Record<"applications" | "employers" | "consultations" | "webinars" | "members" | "companies" | "posts" | "packages", number>;

const groups = [
  {
    label: "Overview",
    items: [{ href: "/admin", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    label: "The Brokers Club",
    items: [
      { href: "/admin/members", label: "Members", icon: BadgeCheck, count: "members" },
      { href: "/admin/companies", label: "Companies", icon: Building2, count: "companies" },
      { href: "/admin/posts", label: "Hiring posts", icon: BriefcaseBusiness, count: "posts" },
      { href: "/admin/club-applications", label: "Member applications", icon: Send },
      { href: "/admin/offers", label: "Private offers", icon: Mail },
      { href: "/admin/packages", label: "Packages", icon: Package, count: "packages" },
      { href: "/admin/reports", label: "Reports", icon: ChartNoAxesColumn },
      { href: "/admin/activity", label: "Activity log", icon: History },
      { href: "/admin/club-settings", label: "Club settings", icon: Settings },
    ],
  },
  {
    label: "Careers",
    items: [{ href: "/admin/jobs", label: "Jobs", icon: BriefcaseBusiness }],
  },
  {
    label: "Form queries",
    items: [
      { href: "/admin/applications", label: "Job applications", icon: UserRoundCheck, count: "applications" },
      { href: "/admin/employers", label: "Brokerage requests", icon: Building2, count: "employers" },
      { href: "/admin/consultations", label: "Consultations", icon: MessageSquareText, count: "consultations" },
      { href: "/admin/webinars", label: "Webinar sign-ups", icon: CalendarCheck, count: "webinars" },
    ],
  },
  {
    label: "Website",
    items: [
      { href: "/admin/content", label: "Site content", icon: FileText },
      { href: "/admin/faqs", label: "FAQs", icon: HelpCircle },
      { href: "/admin/forms", label: "Form fields", icon: ListChecks },
    ],
  },
] as const;

export function AdminNav({ counts }: { counts: Counts }) {
  const pathname = usePathname();
  // The drawer remembers the page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (v: boolean) => setOpenOn(v ? pathname : null);

  const active = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  const nav = (
    <nav aria-label="Admin" className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-5 pt-6 pb-8">
        <span className="grid size-10 place-items-center rounded-xl bg-copper-light/15 ring-1 ring-copper-light/30">
          <svg viewBox="0 0 64 64" className="size-6" aria-hidden>
            <path d="M18 50V30a14 14 0 0 1 28 0v20" fill="none" stroke="#cf9677" strokeWidth="5" />
            <path d="M32 8v9M24 40h16" stroke="#f7f5ef" strokeWidth="5" strokeLinecap="round" />
          </svg>
        </span>
        <div>
          <p className="serif text-xl leading-none text-bone">The Brokers Club</p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-bone/55">Admin panel</p>
        </div>
      </div>
      <div className="flex-1 space-y-7 overflow-y-auto px-3 pb-6">
        {groups.map((g) => (
          <div key={g.label}>
            <p className="px-3 text-[11px] uppercase tracking-[0.2em] text-bone/45">{g.label}</p>
            <ul className="mt-2 space-y-1">
              {g.items.map((item) => {
                const Icon = item.icon;
                const n = "count" in item ? counts[item.count] : 0;
                const on = active(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={on ? "page" : undefined}
                      className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm transition-colors ${
                        on ? "bg-bone text-forest" : "text-bone/80 hover:bg-bone/10 hover:text-bone"
                      }`}
                    >
                      <Icon aria-hidden className="size-[18px] shrink-0" />
                      <span className="flex-1">{item.label}</span>
                      {n > 0 && (
                        <span className={`min-w-6 rounded-full px-2 py-0.5 text-center text-xs font-medium ${on ? "bg-copper text-bone" : "bg-copper-light text-forest-deep"}`}>
                          {n}
                          <span className="sr-only"> new</span>
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className="space-y-1 border-t border-bone/10 p-3">
        <a href="/" target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm text-bone/75 hover:bg-bone/10 hover:text-bone">
          <ExternalLink aria-hidden className="size-[18px]" /> View website
        </a>
        <form action={logout}>
          <button type="submit" className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm text-bone/75 hover:bg-bone/10 hover:text-bone">
            <LogOut aria-hidden className="size-[18px]" /> Sign out
          </button>
        </form>
      </div>
    </nav>
  );

  return (
    <>
      <div className="sticky top-0 z-30 flex h-16 items-center justify-between bg-forest px-4 lg:hidden">
        <p className="serif text-xl text-bone">Admin</p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="grid size-11 place-items-center rounded-xl text-bone hover:bg-bone/10"
        >
          <Menu aria-hidden className="size-6" />
        </button>
      </div>
      <aside className="fixed inset-y-0 left-0 hidden w-72 bg-forest lg:block">{nav}</aside>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Admin menu">
          <button type="button" aria-label="Close menu" className="absolute inset-0 bg-forest-deep/60" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-[min(20rem,86vw)] bg-forest shadow-2xl">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="absolute top-5 right-3 grid size-10 place-items-center rounded-xl text-bone hover:bg-bone/10"
            >
              <X aria-hidden className="size-5" />
            </button>
            {nav}
          </div>
        </div>
      )}
    </>
  );
}
