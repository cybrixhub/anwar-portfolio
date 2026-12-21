import type { Metadata } from "next";
import Link from "next/link";
import { AdminPage } from "@/components/club/AdminPage";
import { Empty, Filters, Pager, Pill, has, one, paginate, type Search } from "@/components/club/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { byNewest, clubLocked, companies } from "@/lib/club/db";
import { day, reviewLabels, type Company } from "@/lib/club/types";

export const metadata: Metadata = { title: "Companies" };

function List({ all, sp, at }: { all: Company[]; sp: Search; at: string }) {
  const status = one(sp, "status");
  const found = byNewest(all).filter((c) => (!status || c.status === status) && has(one(sp, "q"), c.name, c.email, c.contactName, c.orn, c.licence));
  const { items, page, pages } = paginate(found, sp);
  return (
    <>
      <Filters sp={sp} placeholder="Company, contact, email or ORN" filters={[{ name: "status", label: "Status", all: "Any status", options: Object.entries(reviewLabels).map(([value, label]) => ({ value, label })) }]} />
      <p className="mt-6 text-sm text-ink-soft">
        {found.length} of {all.length} companies
      </p>
      {items.length === 0 ? (
        <div className="mt-4">
          <Empty title={all.length ? "Nothing matches" : "No companies yet"}>{all.length ? "Try another status." : "New company registrations appear here for approval."}</Empty>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-ink/10 overflow-hidden rounded-3xl bg-bone ring-1 ring-ink/10">
          {items.map((c) => (
            <li key={c.id} className="relative flex flex-col gap-3 px-5 py-4 hover:bg-white sm:flex-row sm:items-center sm:px-7">
              <div className="min-w-0 flex-1">
                <Link href={`/admin/companies/${c.id}`} className="font-medium after:absolute after:inset-0">
                  {c.name}
                </Link>
                <p className="truncate text-sm text-ink-soft">
                  {c.contactName}, {c.email}, joined {day(c.createdAt)}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Pill status={c.status}>{reviewLabels[c.status]}</Pill>
                {c.featuredUntil && c.featuredUntil > at && <Pill tone="wait">Featured</Pill>}
              </div>
            </li>
          ))}
        </ul>
      )}
      <Pager page={page} pages={pages} sp={sp} />
    </>
  );
}

export default async function CompaniesPage({ searchParams }: PageProps<"/admin/companies">) {
  await requireAdmin();
  const [sp, all] = await Promise.all([searchParams, clubLocked() ? [] : companies.all()]);
  const at = new Date().toISOString();
  return (
    <AdminPage title="Companies" description="Only approved companies can post roles, see brokers or send private offers.">
      {() => <List all={all} sp={sp} at={at} />}
    </AdminPage>
  );
}
