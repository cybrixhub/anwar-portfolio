import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { MovingParts } from "@/components/sections/MovingParts";
import { Approach } from "@/components/sections/Approach";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About";
import { Journey } from "@/components/sections/Journey";
import { Network } from "@/components/sections/Network";
import { Experience } from "@/components/sections/Experience";
import { Finale } from "@/components/sections/Finale";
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
      description: site.description,
      image,
      url: site.url,
      address,
      ...(site.socials.length ? { sameAs: site.socials.map((s) => s.href) } : {}),
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#service`,
      name: `${site.name} — Business & IT Consulting`,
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
        name: "Business & IT consulting services",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Header />
      <main id="main">
        <Hero />
        <MovingParts />
        <Approach />
        <Services />
        <About />
        <Journey />
        <Network />
        <Experience />
        <Finale />
      </main>
      <Footer />
    </>
  );
}
