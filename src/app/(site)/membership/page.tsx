import type { Metadata } from "next";
import { Faqs, FinalCall, H2, JoinButton, SeenBy } from "@/components/club/public";
import { MembershipCard } from "@/components/club/ui";
import { getSettings } from "@/lib/club/db";
import { getContent } from "@/lib/server/data";

export const metadata: Metadata = {
  title: "Membership",
  description: "What members of The Brokers Club get: a verified professional profile, Discreet Mode, private offers and opportunities from approved UAE real estate companies.",
  alternates: { canonical: "/membership" },
};

const benefits = [
  ["A verified profile", "Experience, areas, languages, awards and sales record in one place, with a mark that says your registration was checked."],
  ["Members-only opportunities", "Some companies post only inside the club. You apply with your profile and follow every step."],
  ["Private offers", "Approved companies write to you directly. You read the role first, then decide whether they get your details."],
  ["Discreet Mode", "Hide completely, or let companies see an anonymous summary. Block your current employer by name."],
  ["The community", "Approved members are invited to the club's WhatsApp community."],
];

export default async function MembershipPage() {
  const [{ clubFaqs }, { foundingOpen }] = await Promise.all([getContent(), getSettings()]);
  return (
    <>
      <section className="bg-forest-deep text-bone">
        <div className="frame grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <h1 className="serif text-[clamp(2.8rem,8vw,6rem)] leading-[0.94]">One membership for your whole broker career.</h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-bone/85">
              Free to join at launch.{foundingOpen && " Members who register now and are approved become founding members, and keep that status on their card and profile."}
            </p>
            <JoinButton className="mt-8 w-full sm:w-auto" />
          </div>
          <MembershipCard className="mx-auto max-w-md" name="Your name here" line="Founding member" state="BRN checked by the club" reference="Dubai, UAE" />
        </div>
      </section>
      <section aria-labelledby="benefits" className="bg-bone">
        <div className="frame grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <H2 id="benefits">What you get</H2>
          <dl className="divide-y divide-ink/12 border-y border-ink/12">
            {benefits.map(([t, b]) => (
              <div key={t} className="grid gap-2 py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <dt className="serif text-2xl leading-tight">{t}</dt>
                <dd className="leading-relaxed text-ink-soft">{b}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section aria-labelledby="seen" className="bg-limestone">
        <div className="frame py-16 sm:py-24">
          <H2 id="seen" className="max-w-3xl">
            You decide what a company sees
          </H2>
          <div className="mt-12">
            <SeenBy />
          </div>
          <p className="mt-4 text-sm text-ink-soft">Example profile. Your email and phone are never part of it.</p>
        </div>
      </section>
      <section aria-labelledby="questions" className="bg-bone">
        <div className="frame grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <H2 id="questions">Questions</H2>
          <Faqs list={clubFaqs} />
        </div>
      </section>
      <FinalCall />
    </>
  );
}
