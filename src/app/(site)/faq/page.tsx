import { QnABubbles, Oasis, Falcon } from "@/components/visuals/DubaiScenes";
import { InView } from "@/components/visuals/InView";
import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { ConsultCta } from "@/components/ui/ConsultCta";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { getContent } from "@/lib/server/data";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about The Brokers Club membership, verification and Discreet Mode, and about Abdullah Anwar's consulting in Dubai.",
  alternates: { canonical: "/faq" },
};

/** Native <details> accordions: accessible, keyboard-friendly and zero JavaScript. */
export default async function FaqPage() {
  const { faqs: consulting, clubFaqs } = await getContent();
  const faqs = [...clubFaqs, ...consulting];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow="Frequently asked questions"
        visual={
          <InView className="absolute -right-4 top-4 h-56 w-44 text-ink/[0.22] sm:h-72 sm:w-52 lg:right-[5%] lg:top-6 lg:h-[88%] lg:w-auto lg:aspect-[300/400]">
            <QnABubbles className="h-full w-full" />
          </InView>
        }
        title={
          <>
            Questions about the club <em className="text-copper-deep">and consulting.</em>
          </>
        }
        intro="How membership, verification and Discreet Mode work, followed by how Abdullah's consultancy works."
      />

      <section aria-label="Questions and answers" className="relative isolate overflow-hidden bg-bone py-12 sm:py-16">
        <InView className="-z-10 absolute inset-x-0 bottom-0 h-28 text-ink/[0.2] sm:h-40">
          <Oasis className="h-full w-full" />
        </InView>
        <div className="frame grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-32">
              <p className="label text-copper-deep">{faqs.length} questions</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                Can&apos;t find your answer? Send your question and the team will reply.
              </p>
              <Link href="/contact" className="label mt-6 inline-flex min-h-11 items-center border-b border-copper-deep text-copper-deep">
                Contact the club
              </Link>
            </div>
          </aside>

          <div className="border-t border-ink/15 lg:col-span-9">
            {faqs.map((f, i) => (
              <details key={f.q} className="faq group border-b border-ink/15" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-start gap-4 py-6 sm:gap-6 sm:py-7 [&::-webkit-details-marker]:hidden">
                  <span className="label w-8 shrink-0 pt-2 text-copper-deep">{String(i + 1).padStart(2, "0")}</span>
                  <span className="serif flex-1 text-[clamp(1.5rem,2.6vw,2.2rem)] leading-tight text-ink">{f.q}</span>
                  <span
                    aria-hidden
                    className="mt-1 grid size-10 shrink-0 place-items-center rounded-full border border-ink/25 text-ink transition-all duration-500 group-open:rotate-45 group-open:border-copper group-open:bg-copper group-open:text-bone"
                  >
                    <Plus className="size-4" />
                  </span>
                </summary>
                <div className="faq-answer pb-8 pl-12 pr-2 sm:pl-14 sm:pr-16">
                  <p className="max-w-2xl text-lg leading-relaxed text-ink-soft">{f.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ConsultCta
        visual={<Falcon className="h-full w-full" />} secondary={{ label: "Browse services", href: "/services" }} />
    </>
  );
}
