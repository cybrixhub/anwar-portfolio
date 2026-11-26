/**
 * Site-wide configuration.
 *
 * CONFIGURATION POINTS — fill these in before launch:
 *  - NEXT_PUBLIC_SITE_URL (env)   the production domain, used for canonical URLs, sitemap and Open Graph
 *  - contact.email                public enquiry email (enables the enquiry form's email route)
 *  - contact.whatsapp             WhatsApp number in international format, digits only, e.g. "9715XXXXXXXX"
 *  - contact.phone                display phone number
 *  - contact.bookingUrl           external booking page (Calendly, Cal.com, etc.). When set,
 *                                 every "Book a Consultation" button opens it directly.
 *  - socials                      only add verified profiles
 *
 * Nothing here is invented: empty values are hidden in the UI rather than shown as fake details.
 */

export type SocialLink = { label: string; href: string };

type ContactConfig = { email: string; phone: string; whatsapp: string; bookingUrl: string };

export const site = {
  name: "Abdullah Anwaar",
  role: "Business & IT Consultant",
  roles: ["Business & IT Consultant", "Startup Advisor", "Digital Solutions Consultant"],
  location: "Dubai, United Arab Emirates",
  locationShort: "Dubai, UAE",
  tagline: "One Business. One Contact. Zero Chasing.",
  supportingTagline: "Your Business. The Right People. One Trusted Contact.",
  credo: "What We Commit, We Deliver.",
  description:
    "Abdullah Anwaar is a Dubai-based business and IT consultant. One trusted point of contact for company setup guidance, office setup, technology, marketing and recruitment — planned, connected to the right specialists and coordinated end to end.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  contact: {
    email: "",
    phone: "",
    whatsapp: "",
    bookingUrl: "",
  } as ContactConfig,
  socials: [] as SocialLink[],
  copyrightYear: 2026,
} as const;

/** Where "Book a Consultation" leads: the external booking page if configured, else the on-page enquiry form. */
export const bookingHref = site.contact.bookingUrl || "#contact";
export const bookingIsExternal = Boolean(site.contact.bookingUrl);

export const hasDirectContact = Boolean(site.contact.email || site.contact.whatsapp);
