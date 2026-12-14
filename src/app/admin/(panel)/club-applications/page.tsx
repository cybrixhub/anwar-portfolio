import type { Metadata } from "next";
import Link from "next/link";
import { AdminPage } from "@/components/club/AdminPage";
import { StatusForm } from "@/components/club/StatusForm";
import { Empty, Filters, Pager, Pill, has, one, paginate } from "@/components/club/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { setApplicationStatus } from "@/lib/club/actions/admin";
import { applications, byNewest, clubLocked, members } from "@/lib/club/db";
import { applicationLabels, companyStatuses, day } from "@/lib/club/types";

export const metadata: Metadata = { title: "Member applications" };

export default async function AdminClubApplicationsPage({ searchParams }: PageProps<"/admin/club-applications">) {
  await requireAdmin();
  const locked = clubLocked();
  const [sp, all, ms] = await Promise.all([searchParams, locked ? [] : applications.all(), locked ? [] : members.all()]);
  const byId = new Map(ms.map((m) => [m.id, m]));
  const status = one(sp, "status");
  const found = byNewest(all).filter((a) => (!status || a.status === status) && has(one(sp, "q"), a.title, a.companyName, byId.get(a.memberId)?.fullName ?? ""));
  const { items, page, pages } = paginate(found, sp);
  return (
    <AdminPage title="Member applications" description="Sent by members after signing in. Applications from the public website form are under Guest applications.">
      {() => (
        <>
          <Filters sp={sp} placeholder="Member, role or company" filters={[{ name: "status", label: "Status", all: "Any status", options: Object.entries(applicationLabels).map(([value, label]) => ({ value, label })) }]} />
          {items.length === 0 ? (
            <div className="mt-6">
              <Empty title={all.length ? "Nothing matches" : "No applications yet"}>{all.length ? "Try another status." : "Applications from approved members appear here."}</Empty>
            </div>
          ) : (
            <ul className="mt-6 grid gap-4">
              {items.map((a) => {
                const m = byId.get(a.memberId);
                return (
                  <li key={a.id} className="grid gap-5 rounded-3xl bg-bone p-5 ring-1 ring-ink/10 sm:p-7 lg:grid-cols-[1fr_15rem]">
                    <div className="min-w-0">
                      <Pill status={a.status}>{applicationLabels[a.status]}</Pill>
                      <p className="mt-3 font-medium">
                        {m ? (
                          <Link href={`/admin/members/${m.id}`} className="underline underline-offset-4">
                            {m.fullName}
                          </Link>
                        ) : (
                          "Member removed"
                        )}
                      </p>
                      <p className="mt-1 text-sm text-ink-soft">
                        {a.title}, {a.companyName}. Sent {day(a.createdAt)}.
                      </p>
                      {a.message && <p className="mt-4 max-w-2xl whitespace-pre-line text-sm leading-relaxed">{a.message}</p>}
                    </div>
                    {a.status !== "withdrawn" && <StatusForm action={setApplicationStatus} id={a.id} value={a.status} label="Application status" options={companyStatuses.map((s) => ({ value: s, label: applicationLabels[s] }))} />}
                  </li>
                );
              })}
            </ul>
          )}
          <Pager page={page} pages={pages} sp={sp} />
        </>
      )}
    </AdminPage>
  );
}
