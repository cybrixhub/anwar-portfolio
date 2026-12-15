import type { Metadata } from "next";
import { ActionForm, Check, F } from "@/components/club/form";
import { Title } from "@/components/club/Shell";
import { Facts, Notice, Panel } from "@/components/club/ui";
import { isVerified } from "@/lib/club/access";
import { submitVerification } from "@/lib/club/actions/member";
import { requireMember } from "@/lib/club/session";
import { day } from "@/lib/club/types";

export const metadata: Metadata = { title: "Verification" };

export default async function VerificationPage() {
  const m = await requireMember();
  const v = m.verification;
  const live = isVerified(m);
  const form = (
    <ActionForm action={submitVerification} submit={v.status === "none" ? "Send for verification" : "Send new details"}>
      <div className="grid gap-5 sm:grid-cols-2">
        <F name="nameOnCard" label="Name on broker card" defaultValue={v.nameOnCard || m.fullName} />
        <F name="brn" label="Broker Registration Number (BRN)" inputMode="numeric" defaultValue={v.brn} />
        <F name="licenceExpiry" label="Card expiry date" type="date" defaultValue={v.licenceExpiry} />
        <F name="brokerage" label="Brokerage on the card" defaultValue={v.brokerage || m.brokerage} />
        <F name="orn" label="Brokerage ORN (optional)" defaultValue={v.orn} />
        <F name="evidenceUrl" label="Link to supporting evidence (optional)" type="url" placeholder="https://" hint="For example a shared file. Don't link passports or Emirates ID." defaultValue={v.evidenceUrl} />
        <div className="sm:col-span-2">
          <Check name="confirm">These details are mine and correct. The club may check them against the public broker register.</Check>
        </div>
      </div>
    </ActionForm>
  );
  return (
    <>
      <Title note="A person at the club compares your details with the Dubai Land Department's broker register. The badge appears only after they approve it.">Verification</Title>
      <div className="mt-8 space-y-6">
        {live && <Notice tone="good" title={`Verified on ${day(v.reviewedAt)}`}>Your badge shows until your card expires on {day(v.licenceExpiry)}.</Notice>}
        {v.status === "verified" && !live && <Notice title="Your broker card has expired">Send the renewed details to bring your badge back.</Notice>}
        {v.status === "submitted" && <Notice title="Under review">Sent on {day(v.submittedAt)}. You can still correct the details below.</Notice>}
        {v.status === "rejected" && <Notice tone="bad" title="Changes needed">{v.reviewNote}</Notice>}
        {live ? (
          <>
            <Panel title="Verified details">
              <Facts items={[["Name", v.nameOnCard], ["BRN", v.brn], ["Brokerage", v.brokerage], ["ORN", v.orn], ["Card expires", day(v.licenceExpiry)]]} />
            </Panel>
            <details className="rounded-3xl bg-bone p-5 ring-1 ring-ink/10 sm:p-8">
              <summary className="cursor-pointer font-medium">Changed brokerage or renewed your card?</summary>
              <p className="mt-2 mb-6 text-sm text-ink-soft">Your badge is hidden while the new details are checked.</p>
              {form}
            </details>
          </>
        ) : (
          <Panel title="Your broker card">{form}</Panel>
        )}
      </div>
    </>
  );
}
