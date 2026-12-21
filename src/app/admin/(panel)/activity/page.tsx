import type { Metadata } from "next";
import { AdminPage } from "@/components/club/AdminPage";
import { Empty, Pager, one } from "@/components/club/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { clubLocked, readAudit } from "@/lib/club/db";
import { dateTime } from "@/lib/club/types";

export const metadata: Metadata = { title: "Activity log" };

const PAGE = 50;

export default async function ActivityPage({ searchParams }: PageProps<"/admin/activity">) {
  await requireAdmin();
  const sp = await searchParams;
  const page = Math.max(1, Number.parseInt(one(sp, "page"), 10) || 1);
  const { items, total } = clubLocked() ? { items: [], total: 0 } : await readAudit((page - 1) * PAGE, PAGE);
  return (
    <AdminPage title="Activity log" description="Who did what, and when. The latest 5,000 entries are kept and can't be edited here.">
      {() =>
        items.length === 0 ? (
          <div className="mt-8">
            <Empty title="Nothing recorded yet">Registrations, approvals, posts and privacy changes are recorded here.</Empty>
          </div>
        ) : (
          <>
            <div className="mt-8 overflow-x-auto rounded-3xl bg-bone ring-1 ring-ink/10">
              <table className="w-full min-w-2xl text-left text-sm">
                <thead className="text-ink-soft">
                  <tr className="border-b border-ink/15">
                    {["When", "Who", "What", "On", "Detail"].map((h) => (
                      <th key={h} scope="col" className="px-5 py-3 font-normal">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10">
                  {items.map((a) => {
                    const what = a.action.replace(/[._]/g, " ");
                    return (
                      <tr key={a.id} className="align-top">
                        <td className="whitespace-nowrap px-5 py-3 text-ink-soft">{dateTime(a.at)}</td>
                        <td className="px-5 py-3">{a.actor}</td>
                        <td className="px-5 py-3">{what[0].toUpperCase() + what.slice(1)}</td>
                        <td className="px-5 py-3">{a.target}</td>
                        <td className="px-5 py-3 text-ink-soft">{a.detail}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <Pager page={page} pages={Math.ceil(total / PAGE)} sp={sp} />
          </>
        )
      }
    </AdminPage>
  );
}
