import { InView } from "@/components/visuals/InView";
import { CamelCaravan } from "@/components/visuals/DubaiScenes";
import Link from "next/link";
import { consultationLink, consultingPages, joinLink, navigation } from "@/data/content";
import { webinars } from "@/data/webinars";
import { site } from "@/lib/site";

type Contact = { email: string; phone: string; whatsapp: string };

export function Footer({ tagline = site.tagline, contact = site.contact }: { tagline?: string; contact?: Contact }) {
  const { email, phone, whatsapp } = contact;
  const direct = [
    email && { label: email, href: `mailto:${email}` },
    phone && { label: phone, href: `tel:${phone.replace(/\s/g, "")}` },
    whatsapp && { label: "WhatsApp", href: `https://wa.me/${whatsapp}` },
    ...site.socials,
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <footer className="relative isolate overflow-hidden bg-ink text-bone">
      <InView className="-z-10 absolute inset-x-0 bottom-0 h-32 text-bone/[0.14] sm:h-44">
        <CamelCaravan className="h-full w-full" />
      </InView>
      <div className="frame grid gap-12 pb-8 pt-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-4">
          <p className="serif text-3xl leading-tight sm:text-4xl">The Brokers Club</p>
          <p className="mt-6 text-sm leading-relaxed text-bone/70">
            A private, verified professional club for UAE real estate brokers. Founded by {site.name}, {tagline.toLowerCase()}.
            <br />
            {site.location}
          </p>
          <Link
            href={joinLink.href}
            className="mt-8 inline-flex min-h-12 items-center rounded-full bg-copper px-6 text-sm font-medium text-bone transition-colors hover:bg-copper-deep"
          >
            {joinLink.label}
          </Link>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <p className="label text-sage">The club</p>
          <ul className="mt-3 text-sm text-bone/80">
            {[...navigation.filter((n) => n.href !== "/consulting"), { label: "Privacy", href: "/privacy" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="inline-flex min-h-11 items-center transition-colors hover:text-copper-light">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="label text-sage">Your account</p>
          <ul className="mt-3 text-sm text-bone/80">
            {[
              { label: "Sign in", href: "/login" },
              { label: "Become a member", href: "/join" },
              { label: "Register a company", href: "/companies/join" },
            ].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="inline-flex min-h-11 items-center transition-colors hover:text-copper-light">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="label mt-10 text-sage">Consulting</p>
          <ul className="mt-3 text-sm text-bone/80">
            {[...consultingPages, { label: consultationLink.label, href: consultationLink.href }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="inline-flex min-h-11 items-center transition-colors hover:text-copper-light">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className="label text-sage">Webinars</p>
          <ul className="mt-3 text-sm text-bone/80">
            {webinars.map((w) => (
              <li key={w.slug}>
                <Link href={`/webinars/${w.slug}`} className="inline-flex min-h-11 items-center transition-colors hover:text-copper-light">
                  {w.title}
                </Link>
              </li>
            ))}
          </ul>
          {direct.length > 0 && (
            <>
              <p className="label mt-10 text-sage">Contact</p>
              <ul className="mt-3 text-sm text-bone/80">
                {direct.map((c) => (
                  <li key={c.href}>
                    <a href={c.href} className="inline-flex min-h-11 items-center break-all transition-colors hover:text-copper-light">
                      {c.label}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      <p aria-hidden className="serif select-none whitespace-nowrap px-3 text-[17.2vw] leading-[0.8] text-bone/[0.07]">
        The Brokers Club
      </p>

      <div className="frame flex flex-col gap-2 border-t border-bone/10 py-6 text-xs text-bone/60 sm:flex-row sm:justify-between">
        <p>
          © {site.copyrightYear} {site.name}. All rights reserved.
        </p>
        <p>The club is independent and not part of DLD or RERA. Consulting services are delivered by independent providers.</p>
      </div>
    </footer>
  );
}
