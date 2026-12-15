import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ActionForm, F } from "@/components/club/form";
import { AccessPage } from "@/components/club/public";
import { Notice, one } from "@/components/club/ui";
import { signIn } from "@/lib/club/actions/auth";
import { companies, members } from "@/lib/club/db";
import { currentAccount, landing } from "@/lib/club/session";

export const metadata: Metadata = { title: "Sign In", robots: { index: false, follow: true } };

async function SignIn({ searchParams }: Pick<PageProps<"/brokers-club/login">, "searchParams">) {
  const [sp, account] = await Promise.all([searchParams, currentAccount()]);
  // Checked with its profile: an account without one would bounce between the two pages
  if (account && (await (account.role === "member" ? members : companies).get(account.id))) redirect(landing(account.role, one(sp, "next")));
  return (
    <>
      {one(sp, "closed") && (
        <div className="mb-6">
          <Notice tone="good" title="Your account has been deleted" />
        </div>
      )}
      <ActionForm action={signIn} submit="Sign in" pendingText="Signing in…">
        <input type="hidden" name="next" value={one(sp, "next")} />
        <div className="space-y-5">
          <F name="email" label="Email" type="email" autoComplete="username" />
          <F name="password" label="Password" type="password" autoComplete="current-password" />
        </div>
      </ActionForm>
    </>
  );
}

export default function LoginPage({ searchParams }: PageProps<"/brokers-club/login">) {
  return (
    <AccessPage title="Sign in" intro="For members and companies.">
      <Suspense fallback={<div aria-hidden className="h-72" />}>
        <SignIn searchParams={searchParams} />
      </Suspense>
      <div className="mt-8 space-y-2 border-t border-ink/10 pt-5 text-sm text-ink-soft">
        <p>
          New here?{" "}
          <Link href="/brokers-club/join" className="underline">
            Become a member
          </Link>{" "}
          or{" "}
          <Link href="/brokers-club/companies/join" className="underline">
            register a company
          </Link>
          .
        </p>
        <p>
          Forgot your password?{" "}
          <Link href="/contact" className="underline">
            Ask the club
          </Link>{" "}
          for a one-time link.
        </p>
      </div>
    </AccessPage>
  );
}
