import type { Metadata } from "next";
import { Suspense } from "react";
import { Shell } from "@/components/club/Shell";
import { PageLoading } from "@/components/club/PageLoading";
import { invitations } from "@/lib/club/db";
import { requireMember } from "@/lib/club/session";

export const metadata: Metadata = { title: { default: "My membership", template: "%s · The Brokers Club" }, robots: { index: false, follow: false } };

/** Everything here belongs to one signed-in member and is read fresh on each request. */
export const instant = false;

async function Area({ children }: { children: React.ReactNode }) {
  const m = await requireMember();
  const waiting = (await invitations.all()).filter((i) => i.memberId === m.id && i.status === "sent").length;
  return (
    <Shell
      who={m.fullName}
      items={[
        { href: "/club", label: "Overview" },
        { href: "/club/opportunities", label: "Opportunities" },
        { href: "/club/applications", label: "My applications" },
        { href: "/club/offers", label: "Private offers", count: waiting },
        { href: "/club/profile", label: "Profile" },
        { href: "/club/verification", label: "Verification" },
        { href: "/club/privacy", label: "Privacy" },
        { href: "/club/account", label: "Account" },
      ]}
    >
      {children}
    </Shell>
  );
}

export default function ClubLayout({ children }: LayoutProps<"/club">) {
  return (
    <Suspense fallback={<PageLoading />}>
      <Area>{children}</Area>
    </Suspense>
  );
}
