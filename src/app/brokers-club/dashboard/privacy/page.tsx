import type { Metadata } from "next";
import Link from "next/link";
import { ActionForm, Check, Chips, Choice } from "@/components/club/form";
import { Title } from "@/components/club/Shell";
import { Notice, Panel } from "@/components/club/ui";
import { isVerified } from "@/lib/club/access";
import { savePrivacy } from "@/lib/club/actions/member";
import { companies } from "@/lib/club/db";
import { requireMember } from "@/lib/club/session";

export const metadata: Metadata = { title: "Privacy" };

export default async function PrivacyPage() {
  const m = await requireMember();
  const approved = (await companies.all()).filter((c) => c.status === "approved").sort((a, b) => a.name.localeCompare(b.name));
  const live = m.status === "approved" && isVerified(m);
  return (
    <>
      <Title note="Your email and phone are never shown on a profile. A company gets them only when you apply to it or accept its offer.">Privacy</Title>
      {!live && (
        <div className="mt-8">
          <Notice title="Nobody can see your profile yet">These settings take effect once your membership is approved and your BRN is verified.</Notice>
        </div>
      )}
      <ActionForm action={savePrivacy} submit="Save privacy settings" className="mt-8 space-y-6">
        <Panel title="Who can see your profile">
          <Choice
            name="visibility"
            selected={m.visibility}
            options={[
              { value: "discreet", label: "Discreet Mode", body: "Your profile is hidden from the website and from every company. Your name, brokerage and areas are never shown." },
              { value: "club", label: "Club only", body: "Approved companies can read your profile and send private offers. It isn't on the public website." },
              { value: "public", label: "Public showcase", body: "As above, plus a public profile page you can share with anyone." },
            ]}
          />
          <div className="mt-5 border-t border-ink/10 pt-5">
            <Check name="discreetReach" defaultChecked={m.discreetReach} hint="Applies in Discreet Mode only. You stay anonymous unless you accept.">
              In Discreet Mode, let approved companies see an anonymous summary (experience and specialties) and send me private offers.
            </Check>
          </div>
        </Panel>
        <Panel title="Companies that must not find you" note="For example your current employer. They won't see you in broker discovery, not even anonymously, and can't send you offers. A public showcase page stays visible to everyone.">
          {approved.length ? (
            <Chips name="blocked" label="Blocked companies" options={approved.map((c) => ({ value: c.id, label: c.name }))} selected={m.blockedCompanies} />
          ) : (
            <p className="text-sm text-ink-soft">No companies have joined yet. They&apos;ll be listed here once approved.</p>
          )}
        </Panel>
      </ActionForm>
      <p className="mt-8 text-sm text-ink-soft">
        Read how the club handles your data in the{" "}
        <Link href="/brokers-club/privacy" className="underline">
          privacy notice
        </Link>
        .
      </p>
    </>
  );
}
