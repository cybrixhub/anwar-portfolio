import type { Metadata } from "next";
import { Suspense } from "react";
import { Shell } from "@/components/club/Shell";
import { PageLoading } from "@/components/club/PageLoading";
import { invitations } from "@/lib/club/db";
import { requireMember } from "@/lib/club/session";

export const metadata: Metadata = { title: { absolute: "My membership · The Brokers Club", template: "%s · The Brokers Club" }, robots: { index: false, follow: false } };

/** Everything here belongs to one signed-in member and is read fresh on each request. */
export const instant = false;

async function Area({ children }: { children: React.ReactNode }) {
  const m = await requireMember();
  const waiting = (await invitations.all()).filter((i) => i.memberId === m.id && i.status === "sent").length;
  return (
    <Shell
      who={m.fullName}
      items={[
        { href: "/brokers-club/dashboard", label: "Overview" },
        { href: "/brokers-club/dashboard/opportunities", label: "Opportunities" },
        { href: "/brokers-club/dashboard/applications", label: "My applications" },
        { href: "/brokers-club/dashboard/offers", label: "Private offers", count: waiting },
        { href: "/brokers-club/dashboard/profile", label: "Profile" },
        { href: "/brokers-club/dashboard/verification", label: "Verification" },
        { href: "/brokers-club/dashboard/privacy", label: "Privacy" },
        { href: "/brokers-club/dashboard/account", label: "Account" },
      ]}
    >
      {children}
    </Shell>
  );
}

export default function ClubLayout({ children }: LayoutProps<"/brokers-club/dashboard">) {
  return (
    <Suspense fallback={<PageLoading />}>
      <Area>{children}</Area>
    </Suspense>
  );
}
