import { services } from "@/data/services";
import { ServiceDirectory } from "./services/ServiceDirectory";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-forest py-24 text-bone md:py-36">
      <div aria-hidden className="facade absolute inset-0" />
      <div className="frame relative">
        <div className="grid gap-6 border-t border-bone/15 pt-6 lg:grid-cols-12">
          <p className="label text-copper-light lg:col-span-3">(04) — Services</p>
          <p className="label text-bone/60 lg:col-span-6">A directory in five chapters</p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-end">
          <h2 id="services-title" className="serif text-[clamp(3rem,8vw,8.5rem)] lg:col-span-8">
            Everything a business needs. <em className="text-copper-light">One door.</em>
          </h2>
          <p className="max-w-sm leading-relaxed text-bone/70 lg:col-span-4">
            Abdullah advises and coordinates. Independent specialists deliver the work. Open a chapter to see exactly
            who does what.
          </p>
        </div>

        <div className="mt-20">
          <ServiceDirectory chapters={services} />
        </div>
      </div>
    </section>
  );
}
