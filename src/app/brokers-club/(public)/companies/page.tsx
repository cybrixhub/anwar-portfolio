import type { Metadata } from "next";
import Link from "next/link";
import { H2, Steps } from "@/components/club/public";
import { getSettings } from "@/lib/club/db";
import { companyProducts, price } from "@/lib/club/types";

export const metadata: Metadata = {
  title: "Hire Verified Brokers",
  description: "Post roles to verified UAE real estate brokers, search members by specialty and area, and send private offers. Open to approved companies.",
  alternates: { canonical: "/brokers-club/companies" },
};

export default async function ForCompaniesPage() {
  const settings = await getSettings();
  return (
    <>
      <section className="relative isolate overflow-hidden bg-forest text-bone">
        <div aria-hidden className="facade absolute inset-0 -z-10" />
        <div className="frame py-16 sm:py-24">
          <h1 className="serif max-w-5xl text-[clamp(2.9rem,9vw,7rem)] leading-[0.92]">
            Hire brokers who are <em className="text-copper-light">already verified.</em>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-bone/85">
            Experienced brokers rarely apply in public. In the club they can listen to you in confidence, because every company here has been approved too.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/brokers-club/companies/join" className="inline-flex min-h-14 items-center justify-center rounded-full bg-copper-deep px-8 font-medium transition-colors hover:bg-copper">
              Register your company
            </Link>
            <Link href="/careers#employers" className="inline-flex min-h-14 items-center justify-center rounded-full px-7 ring-1 ring-bone/30 hover:ring-bone">
              Send a hiring brief instead
            </Link>
          </div>
        </div>
      </section>
      <section aria-labelledby="how" className="bg-bone">
        <div className="frame py-16 sm:py-24">
          <H2 id="how">How hiring works here</H2>
          <Steps
            list={[
              ["Register your company", "Give us your trade licence and RERA office number. The club reviews every company before it can contact anyone."],
              ["Write the role once", "Publish it on the website or only to members. Posts are reviewed before they go live."],
              ["Meet brokers privately", "Search verified members and send a private offer. You get contact details when the broker accepts or applies."],
            ]}
          />
        </div>
      </section>
      <section aria-labelledby="packages" className="bg-limestone">
        <div className="frame grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <div>
            <H2 id="packages">Ways to hire</H2>
            <p className="mt-5 max-w-sm leading-relaxed text-ink-soft">Nothing is paid online. Request what you need from your company area, and the club agrees the terms with you.</p>
          </div>
          <ul className="divide-y divide-ink/15 border-y border-ink/15">
            {settings.products
              .filter((p) => companyProducts.includes(p.id))
              .map((p) => (
                <li key={p.id} className="flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                  <div>
                    <p className="serif text-3xl leading-tight">{p.name}</p>
                    <p className="mt-1 text-ink-soft">{p.description}</p>
                  </div>
                  <p className="shrink-0 text-sm sm:text-right">{settings.showPrices && p.max ? `${price(p)} ${p.unit}` : "Price on request"}</p>
                </li>
              ))}
          </ul>
        </div>
      </section>
      <section className="bg-bone">
        <div className="frame flex flex-col items-start gap-8 py-16 sm:py-20 lg:flex-row lg:items-end lg:justify-between">
          <H2 className="max-w-3xl">Ready to meet your next broker?</H2>
          <Link href="/brokers-club/companies/join" className="inline-flex min-h-14 shrink-0 items-center rounded-full bg-forest px-8 font-medium text-bone hover:bg-copper-deep">
            Register your company
          </Link>
        </div>
      </section>
    </>
  );
}
