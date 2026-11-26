import { navigation } from "@/data/content";
import { services } from "@/data/services";
import { site } from "@/lib/site";

export function Footer() {
  const { email, phone, whatsapp } = site.contact;
  const contactLinks = [
    email && { label: email, href: `mailto:${email}` },
    phone && { label: phone, href: `tel:${phone.replace(/\s/g, "")}` },
    whatsapp && { label: "WhatsApp", href: `https://wa.me/${whatsapp}`, external: true },
    ...site.socials.map((s) => ({ ...s, external: true })),
    { label: "Write a letter", href: "#enquiry" },
  ].filter(Boolean) as { label: string; href: string; external?: boolean }[];

  return (
    <footer className="relative overflow-hidden bg-ink text-bone">
      <div className="frame grid gap-12 pb-10 pt-20 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="serif text-3xl">{site.tagline}</p>
          <p className="mt-6 text-sm text-bone/60">
            {site.role}
            <br />
            {site.location}
          </p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className="label text-sage">Index</p>
          <ul className="mt-5 space-y-2.5 text-sm text-bone/75">
            {navigation.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-copper-light">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-3">
          <p className="label text-sage">Services</p>
          <ul className="mt-5 space-y-2.5 text-sm text-bone/75">
            {services.map((s) => (
              <li key={s.id}>
                <a href={`#service-${s.id}`} className="transition-colors hover:text-copper-light">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="label text-sage">Contact</p>
          <ul className="mt-5 space-y-2.5 text-sm text-bone/75">
            {contactLinks.map((c) => (
              <li key={c.href}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="break-all transition-colors hover:text-copper-light"
                >
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p aria-hidden className="serif select-none whitespace-nowrap px-3 text-[15.5vw] leading-[0.8] text-bone/[0.07]">
        Abdullah Anwaar
      </p>

      <div className="frame flex flex-col gap-2 border-t border-bone/10 py-6 text-xs text-bone/50 sm:flex-row sm:justify-between">
        <p>
          © {site.copyrightYear} {site.name}. All rights reserved.
        </p>
        <p>Specialist services are delivered by independent partners and coordinated by {site.name}.</p>
      </div>
    </footer>
  );
}
