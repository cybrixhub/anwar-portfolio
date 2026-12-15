import type { Metadata } from "next";
import Link from "next/link";
import { ActionForm, Check, F, Trap } from "@/components/club/form";
import { AccessPage } from "@/components/club/public";
import { registerCompany } from "@/lib/club/actions/auth";

export const metadata: Metadata = {
  title: "Register Your Company",
  description: "Register your real estate company with The Brokers Club to hire verified UAE brokers. Every company is reviewed before access.",
  alternates: { canonical: "/brokers-club/companies/join" },
};

export default function CompanyJoinPage() {
  return (
    <AccessPage
      title="Register your company"
      intro={
        <>
          <p>The club checks every company before it can post roles or see brokers. Members trust the club because of this step.</p>
          <p className="mt-3">
            Are you a broker?{" "}
            <Link href="/brokers-club/join" className="underline">
              Join as a member
            </Link>
          </p>
        </>
      }
    >
      <ActionForm action={registerCompany} submit="Send for approval" pendingText="Sending…">
        <Trap />
        <div className="grid gap-5 sm:grid-cols-2">
          <F name="name" label="Company name" autoComplete="organization" maxLength={120} className="sm:col-span-2" />
          <F name="licence" label="Trade licence number" maxLength={40} />
          <F name="orn" label="RERA office number (optional)" maxLength={20} />
          <F name="contactName" label="Your name" autoComplete="name" maxLength={100} />
          <F name="phone" label="Phone" type="tel" autoComplete="tel" placeholder="+971" />
          <F name="email" label="Work email" type="email" autoComplete="email" hint="You sign in with it." className="sm:col-span-2" />
          <F name="password" label="Password" type="password" autoComplete="new-password" hint="At least 10 characters." />
          <F name="confirm" label="Password again" type="password" autoComplete="new-password" hint="To avoid a typo." />
          <div className="sm:col-span-2">
            <Check name="consent">
              I may register this company, and the club may store these details as described in the{" "}
              <Link href="/brokers-club/privacy" target="_blank" className="underline">
                privacy notice
              </Link>
              .
            </Check>
          </div>
        </div>
      </ActionForm>
      <p className="mt-8 border-t border-ink/10 pt-5 text-sm text-ink-soft">
        Already registered?{" "}
        <Link href="/brokers-club/login" className="underline">
          Sign in
        </Link>
      </p>
    </AccessPage>
  );
}
