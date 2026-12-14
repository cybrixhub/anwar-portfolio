import type { Metadata } from "next";
import { getContent } from "@/lib/server/data";
import { Hero } from "@/components/sections/Hero";
import { MovingParts } from "@/components/sections/MovingParts";
import { Principle } from "@/components/sections/Principle";
import { ServiceHighlights } from "@/components/sections/ServiceHighlights";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { Journey } from "@/components/sections/Journey";
import { Network } from "@/components/sections/Network";
import { WebinarTeaser } from "@/components/sections/WebinarTeaser";
import { Finale } from "@/components/sections/Finale";
import { JsonLd } from "@/components/ui/JsonLd";
import { services } from "@/data/services";
import { site } from "@/lib/site";

const image = `${site.url}/images/abdullah-portrait-office.jpg`;
const address = { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" };

const buildJsonLd = (contact: { email: string; phone: string }) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      jobTitle: site.role,
      image,
      url: `${site.url}/about`,
      address,
      ...(site.socials.length ? { sameAs: site.socials.map((s) => s.href) } : {}),
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#service`,
      name: `${site.name} — Dubai Business Consultancy`,
      url: `${site.url}/consulting`,
      image,
      description: site.description,
      founder: { "@id": `${site.url}/#person` },
      areaServed: { "@type": "City", name: "Dubai" },
      address,
      ...(contact.email ? { email: contact.email } : {}),
      ...(contact.phone ? { telephone: contact.phone } : {}),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Business consultancy services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.summary },
        })),
      },
    },
  ],
});

export const metadata: Metadata = {
  title: "Business Consulting in Dubai",
  description: site.description,
  alternates: { canonical: "/consulting" },
};

export default async function Consulting() {
  const jsonLd = buildJsonLd((await getContent()).contact);
  return (
    <>
      <JsonLd data={jsonLd} />
      <Hero />
      <MovingParts />
      <Principle />
      <Journey />
      <ServiceHighlights />
      <AboutIntro />
      <Network />
      <WebinarTeaser />
      <Finale />
    </>
  );
}
