import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { JoinButton } from "@/components/club/public";
import { ProfileBody, VerifiedMark } from "@/components/club/ui";
import { publicView } from "@/lib/club/access";
import { clubLocked, members } from "@/lib/club/db";

/** Search engines stay out, so switching to Discreet Mode leaves no copy of the profile behind in their results. */
export const metadata: Metadata = { title: "Member Profile", robots: { index: false, follow: false, noarchive: true } };

/** Built on each request. A hidden profile gets the same "not found" page as an address that never existed. */
export const instant = false;

export default async function MemberProfilePage({ params }: PageProps<"/brokers-club/members/[slug]">) {
  const { slug } = await params;
  await connection();
  const p = clubLocked() ? null : publicView((await members.all()).find((m) => m.slug === slug));
  if (!p) notFound();
  return (
    <>
      <section className="bg-forest text-bone">
        <div className="frame py-14 sm:py-20">
          <h1 className="serif text-[clamp(2.8rem,9vw,6.4rem)] leading-[0.94]">{p.name}</h1>
          {p.headline && <p className="mt-4 text-xl text-bone/85">{p.headline}</p>}
          <p className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full bg-bone px-4 py-2">
              <VerifiedMark />
            </span>
            {p.founding && <span className="rounded-full px-4 py-2 text-sm ring-1 ring-copper-light">Founding member</span>}
          </p>
        </div>
      </section>
      <section className="bg-bone">
        <div className="frame grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.7fr_1fr] lg:gap-20">
          <ProfileBody p={p} />
          <aside className="self-start rounded-[1.6rem] bg-limestone p-6 sm:p-8">
            <p className="serif text-3xl leading-tight">About the mark</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">The club compared this broker&apos;s registration with the public broker register. The club is independent and not part of DLD or RERA.</p>
            <JoinButton className="mt-6 w-full !px-5 text-sm" />
          </aside>
        </div>
      </section>
    </>
  );
}
