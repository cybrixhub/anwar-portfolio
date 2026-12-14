import type { Metadata } from "next";
import { Suspense } from "react";
import { PageLoading } from "@/components/club/PageLoading";
import { Shell } from "@/components/club/Shell";
import { applications } from "@/lib/club/db";
import { requireCompany } from "@/lib/club/session";

export const metadata: Metadata = { title: { default: "Company", template: "%s · The Brokers Club" }, robots: { index: false, follow: false } };

/** Everything here belongs to one signed-in company and is read fresh on each request. */
export const instant = false;

async function Area({ children }: { children: React.ReactNode }) {
  const c = await requireCompany();
  const fresh = c.status === "approved" ? (await applications.all()).filter((a) => a.companyId === c.id && a.status === "submitted").length : 0;
  return (
    <Shell
      who={c.name}
      items={[
        { href: "/company", label: "Overview" },
        { href: "/company/posts", label: "Hiring posts" },
        { href: "/company/applications", label: "Applications", count: fresh },
        { href: "/company/brokers", label: "Find brokers" },
        { href: "/company/offers", label: "Private offers" },
        { href: "/company/packages", label: "Packages" },
        { href: "/company/profile", label: "Company profile" },
        { href: "/company/account", label: "Account" },
      ]}
    >
      {children}
    </Shell>
  );
}

export default function CompanyLayout({ children }: LayoutProps<"/company">) {
  return (
    <Suspense fallback={<PageLoading />}>
      <Area>{children}</Area>
    </Suspense>
  );
}
