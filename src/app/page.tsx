import { Hero } from "@/components/sections/Hero";
import { MovingParts } from "@/components/sections/MovingParts";
import { Principle } from "@/components/sections/Principle";
import { Approach } from "@/components/sections/Approach";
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

const jsonLd = {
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
      url: site.url,
      image,
      description: site.description,
      founder: { "@id": `${site.url}/#person` },
      areaServed: { "@type": "City", name: "Dubai" },
      address,
      ...(site.contact.email ? { email: site.contact.email } : {}),
      ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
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
};

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Hero />
      <MovingParts />
      <Principle />
      <Approach />
      <ServiceHighlights />
      <AboutIntro />
      <Journey />
      <Network />
      <WebinarTeaser />
      <Finale />
    </>
  );
}
