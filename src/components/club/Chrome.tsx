import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";

const sections = [
  { href: "/brokers-club", label: "The club" },
  { href: "/brokers-club/opportunities", label: "Opportunities" },
  { href: "/brokers-club/companies", label: "For companies" },
];

/** Header of the club's public pages: its own identity, with a way back to Abdullah Anwar's main site. */
export function ClubHeader() {
  return (
    <header className="sticky top-0 z-50 bg-forest-deep text-bone">
      <div className="border-b border-bone/10">
        <div className="frame flex min-h-11 items-center justify-between gap-4 text-xs text-bone/70">
          <p className="truncate">An initiative by {site.name}</p>
          <Link href="/" className="inline-flex min-h-11 shrink-0 items-center gap-1 hover:text-bone">
            {site.name} consultancy <ArrowUpRight aria-hidden className="size-3.5" />
          </Link>
        </div>
      </div>
      <div className="frame flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3 lg:flex-nowrap">
        <Link href="/brokers-club" className="serif min-h-11 py-1 text-[1.65rem] leading-none tracking-tight">
          The Brokers Club
        </Link>
        <nav aria-label="The Brokers Club" className="order-last -mx-3 w-[calc(100%+1.5rem)] overflow-x-auto [scrollbar-width:none] lg:order-none lg:mx-0 lg:w-auto">
          <ul className="flex gap-1 text-sm lg:gap-2">
            {sections.map((s) => (
              <li key={s.href} className="shrink-0">
                <Link href={s.href} className="inline-flex min-h-11 items-center rounded-full px-3 text-bone/80 transition-colors hover:text-bone">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/brokers-club/login" className="inline-flex min-h-11 items-center px-2 text-sm text-bone/80 hover:text-bone">
            Sign in
          </Link>
          <Link
            href="/brokers-club/join"
            className="hidden min-h-11 items-center whitespace-nowrap rounded-full bg-copper-deep px-5 text-sm font-medium transition-colors hover:bg-copper sm:inline-flex"
          >
            Become a Founding Member
          </Link>
        </div>
      </div>
    </header>
  );
}

export function ClubFooter() {
  return (
    <footer className="bg-ink text-bone">
      <div className="frame grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <p className="serif text-3xl leading-tight sm:text-4xl">The Brokers Club</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-bone/70">
            A private, verified club for UAE real estate brokers, founded by {site.name}. {site.location}.
          </p>
        </div>
        <nav aria-label="The club">
          <p className="label text-sage">The club</p>
          <ul className="mt-3 text-sm text-bone/80">
            {[
              ...sections,
              { href: "/brokers-club/join", label: "Become a member" },
              { href: "/brokers-club/companies/join", label: "Register a company" },
              { href: "/brokers-club/login", label: "Sign in" },
              { href: "/brokers-club/privacy", label: "Privacy notice" },
            ].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="inline-flex min-h-11 items-center hover:text-copper-light">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={site.name}>
          <p className="label text-sage">{site.name}</p>
          <ul className="mt-3 text-sm text-bone/80">
            {[
              { href: "/", label: "Consultancy home" },
              { href: "/about", label: "About Abdullah" },
              { href: "/services", label: "Services" },
              { href: "/contact", label: "Book a consultation" },
            ].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="inline-flex min-h-11 items-center hover:text-copper-light">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="frame flex flex-col gap-2 border-t border-bone/10 py-6 text-xs text-bone/60 sm:flex-row sm:justify-between">
        <p>
          © {site.copyrightYear} {site.name}. All rights reserved.
        </p>
        <p>The club is independent and not part of DLD or RERA.</p>
      </div>
    </footer>
  );
}
