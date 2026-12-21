import type { Metadata } from "next";
import Link from "next/link";
import { ActionForm, Check, F, Trap } from "@/components/club/form";
import { AccessPage } from "@/components/club/public";
import { MembershipCard } from "@/components/club/ui";
import { registerMember } from "@/lib/club/actions/auth";

export const metadata: Metadata = {
  title: "Become a Founding Member",
  description: "Register for The Brokers Club, the private network for verified UAE real estate brokers. Free to join at launch.",
  alternates: { canonical: "/brokers-club/join" },
};

export default function JoinPage() {
  return (
    <AccessPage
      title="Become a founding member"
      intro={
        <>
          <p>Create your account now. Next you&apos;ll write your profile and send your BRN for checking. Nobody outside the club&apos;s team sees you until both are approved.</p>
          <p className="mt-3">
            Hiring instead?{" "}
            <Link href="/brokers-club/companies/join" className="underline">
              Register a company
            </Link>
          </p>
        </>
      }
      aside={<MembershipCard name="Your name here" line="Founding member" state="BRN checked by the club" reference="Dubai, UAE" />}
    >
      <ActionForm action={registerMember} submit="Create my account" pendingText="Creating your account…">
        <Trap />
        <div className="grid gap-5 sm:grid-cols-2">
          <F name="fullName" label="Full name" autoComplete="name" maxLength={100} className="sm:col-span-2" />
          <F name="email" label="Email" type="email" autoComplete="email" hint="Private. You sign in with it." />
          <F name="phone" label="Phone or WhatsApp" type="tel" autoComplete="tel" placeholder="+971" hint="Private, with country code." />
          <F name="password" label="Password" type="password" autoComplete="new-password" hint="At least 10 characters." />
          <F name="confirm" label="Password again" type="password" autoComplete="new-password" hint="To avoid a typo." />
          <div className="sm:col-span-2">
            <Check name="consent">
              The club may store these details to run my membership, as described in the{" "}
              <Link href="/brokers-club/privacy" target="_blank" className="underline">
                privacy notice
              </Link>
              .
            </Check>
          </div>
        </div>
      </ActionForm>
      <p className="mt-8 border-t border-ink/10 pt-5 text-sm text-ink-soft">
        Already a member?{" "}
        <Link href="/brokers-club/login" className="underline">
          Sign in
        </Link>
      </p>
    </AccessPage>
  );
}
