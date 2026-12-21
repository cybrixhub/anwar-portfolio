import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { ActionForm, F } from "@/components/club/form";
import { AccessPage } from "@/components/club/public";
import { Notice } from "@/components/club/ui";
import { resetPassword } from "@/lib/club/actions/auth";
import { peekResetToken } from "@/lib/club/session";

export const metadata: Metadata = { title: "New Password", robots: { index: false, follow: false }, referrer: "no-referrer" };

export const instant = false;

async function Reset({ params }: Pick<PageProps<"/brokers-club/reset/[token]">, "params">) {
  const { token } = await params;
  await connection();
  if (!(await peekResetToken(token)))
    return (
      <Notice tone="bad" title="This link has expired or was already used">
        Ask the club for a new one.
      </Notice>
    );
  return (
    <ActionForm action={resetPassword} submit="Save password and sign in">
      <input type="hidden" name="token" value={token} />
      <div className="space-y-5">
        <F name="password" label="New password" type="password" autoComplete="new-password" hint="At least 10 characters." />
        <F name="confirm" label="New password again" type="password" autoComplete="new-password" />
      </div>
    </ActionForm>
  );
}

export default function ResetPage({ params }: PageProps<"/brokers-club/reset/[token]">) {
  return (
    <AccessPage title="Choose a new password" intro="This link works once, for 24 hours.">
      <Suspense fallback={<div aria-hidden className="h-60" />}>
        <Reset params={params} />
      </Suspense>
    </AccessPage>
  );
}
