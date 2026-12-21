import type { Metadata } from "next";
import Link from "next/link";
import { AdminPage } from "@/components/club/AdminPage";
import { Empty, Filters, Pager, Pill, has, one, paginate, type Search } from "@/components/club/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { isVerified } from "@/lib/club/access";
import { byNewest, clubLocked, members } from "@/lib/club/db";
import { needsReview } from "@/lib/club/overview";
import { day, reviewLabels, verificationLabels, visibilityLabels, type Member } from "@/lib/club/types";

export const metadata: Metadata = { title: "Members" };

const opts = (o: Record<string, string>) => Object.entries(o).map(([value, label]) => ({ value, label }));

function List({ all, sp }: { all: Member[]; sp: Search }) {
  const [show, status, ver, vis] = ["show", "status", "verification", "visibility"].map((k) => one(sp, k));
  const found = byNewest(all).filter(
    (m) =>
      (show !== "review" || needsReview(m)) &&
      (!status || m.status === status) &&
      (!ver || m.verification.status === ver) &&
      (!vis || m.visibility === vis) &&
      has(one(sp, "q"), m.fullName, m.email, m.phone, m.verification.brn, m.brokerage),
  );
  const { items, page, pages } = paginate(found, sp);
  return (
    <>
      <Filters
        sp={sp}
        placeholder="Name, email, phone or BRN"
        filters={[
          { name: "show", label: "Show", all: "Everyone", options: [{ value: "review", label: "Needs a decision" }] },
          { name: "status", label: "Membership", all: "Any membership", options: opts(reviewLabels) },
          { name: "verification", label: "Verification", all: "Any verification", options: opts(verificationLabels) },
          { name: "visibility", label: "Visibility", all: "Any visibility", options: opts(visibilityLabels) },
        ]}
      />
      <p className="mt-6 text-sm text-ink-soft">
        {found.length} of {all.length} members
      </p>
      {items.length === 0 ? (
        <div className="mt-4">
          <Empty title={all.length ? "Nothing matches" : "No members yet"}>{all.length ? "Try fewer filters." : "New registrations appear here for approval."}</Empty>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-ink/10 overflow-hidden rounded-3xl bg-bone ring-1 ring-ink/10">
          {items.map((m) => (
            <li key={m.id} className="relative flex flex-col gap-3 px-5 py-4 hover:bg-white sm:flex-row sm:items-center sm:px-7">
              <div className="min-w-0 flex-1">
                <Link href={`/admin/members/${m.id}`} className="font-medium after:absolute after:inset-0">
                  {m.fullName}
                </Link>
                <p className="truncate text-sm text-ink-soft">
                  {m.email}, joined {day(m.createdAt)}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Pill status={m.status}>{reviewLabels[m.status]}</Pill>
                {m.verification.status === "verified" && !isVerified(m) ? <Pill tone="bad">Card expired</Pill> : <Pill status={m.verification.status}>{m.verification.status === "verified" ? "BRN verified" : `BRN: ${verificationLabels[m.verification.status].toLowerCase()}`}</Pill>}
                {m.visibility === "discreet" && <Pill>Discreet</Pill>}
                {m.founding && <Pill>Founding</Pill>}
              </div>
            </li>
          ))}
        </ul>
      )}
      <Pager page={page} pages={pages} sp={sp} />
    </>
  );
}

export default async function MembersPage({ searchParams }: PageProps<"/admin/members">) {
  await requireAdmin();
  const [sp, all] = await Promise.all([searchParams, clubLocked() ? [] : members.all()]);
  return (
    <AdminPage title="Members" description="Approve memberships and check broker registrations.">
      {() => <List all={all} sp={sp} />}
    </AdminPage>
  );
}
