import { PinDrop } from "@/components/visuals/DubaiScenes";
import { InView } from "@/components/visuals/InView";
import { Dunes } from "@/components/visuals/RealEstateVisuals";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LetterForm } from "@/components/sections/finale/LetterForm";
import { PageHero } from "@/components/ui/PageHero";
import { services } from "@/data/services";
import { site } from "@/lib/site";
import { getContent, getFormOptions } from "@/lib/server/data";
import portrait from "../../../../public/images/abdullah-portrait-smile.jpg";

export const metadata: Metadata = {
  title: "Book Your Consultation",
  description: "Book a consultation with Abdullah Anwar. Tell us about your business, your goals and the challenges you're facing.",
  alternates: { canonical: "/contact" },
};

const expect = [
  "Tell Abdullah about your business, your goals and where you feel stuck.",
  "Discuss your options and which specialists or services could help.",
  "Talk through the expected budget and any third-party costs before you decide.",
];

export default async function ContactPage() {
  const [{ contact }, options] = await Promise.all([getContent(), getFormOptions()]);
  const { email, phone, whatsapp, bookingUrl } = contact;
  const bookingIsExternal = Boolean(bookingUrl);
  return (
    <>
      <PageHero
        tone="dark"
        eyebrow="Consultation"
        visual={
          <InView className="absolute -right-16 top-6 w-72 text-bone/[0.2] sm:w-96 lg:right-[3%] lg:top-auto lg:bottom-0 lg:w-[28rem]">
            <PinDrop className="h-auto w-full" />
          </InView>
        }
        title={
          <>
            Book your <em className="text-copper-light">consultation.</em>
          </>
        }
        intro="One conversation can bring clarity to your next business move. Whether you're starting from zero or already operating, it starts here."
        aside={
          <div className="flex items-center gap-4">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-full ring-2 ring-copper-light">
              <Image src={portrait} alt="Abdullah Anwar" fill sizes="80px" className="object-cover object-top" />
            </div>
            <div className="text-sm">
              <p className="serif text-2xl text-bone">{site.name}</p>
              <p className="text-bone/75">{site.role} · {site.locationShort}</p>
            </div>
          </div>
        }
      />

      <section aria-label="Consultation request" className="relative isolate overflow-hidden bg-bone py-12 sm:py-16">
        <InView className="-z-10 absolute inset-x-0 bottom-0 h-32 text-ink/[0.2] sm:h-44">
          <Dunes className="h-full w-full" />
        </InView>
        <div className="frame grid gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <p className="label text-copper-deep">What to expect</p>
            <ol className="mt-6 space-y-5">
              {expect.map((t, i) => (
                <li key={t} className="grid grid-cols-[2.5rem_1fr] gap-3 text-ink">
                  <span className="serif text-2xl text-copper-deep">0{i + 1}</span>
                  <span className="leading-relaxed">{t}</span>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-sm leading-relaxed text-ink-soft">
              Pricing depends on your needs and the scope of support. You can start with a single service.{" "}
              <Link href="/faq" className="text-ink underline decoration-copper underline-offset-4">
                Read the FAQ
              </Link>
            </p>
            {(email || phone || whatsapp || bookingIsExternal) && (
              <ul className="mt-8 space-y-2 border-t border-ink/15 pt-6 text-sm">
                {bookingIsExternal && (
                  <li>
                    <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline underline-offset-4">
                      Choose a time online
                    </a>
                  </li>
                )}
                {email && (
                  <li>
                    <a href={`mailto:${email}`} className="text-ink underline underline-offset-4">{email}</a>
                  </li>
                )}
                {phone && (
                  <li>
                    <a href={`tel:${phone.replace(/\s/g, "")}`} className="text-ink underline underline-offset-4">{phone}</a>
                  </li>
                )}
                {whatsapp && (
                  <li>
                    <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-4">
                      WhatsApp
                    </a>
                  </li>
                )}
              </ul>
            )}
          </aside>
          <div className="lg:col-span-8">
            <p className="label mb-8 text-copper-deep">Write to Abdullah</p>
            <LetterForm areas={services.map((s) => s.title)} stages={options.consultationStages} />
          </div>
        </div>
      </section>
    </>
  );
}
