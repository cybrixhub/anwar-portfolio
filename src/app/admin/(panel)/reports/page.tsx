import type { Metadata } from "next";
import { AdminPage } from "@/components/club/AdminPage";
import { Panel } from "@/components/club/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { isVerified } from "@/lib/club/access";
import { applications, clubLocked, companies, invitations, members, posts } from "@/lib/club/db";
import { applicationLabels, invitationLabels, reviewLabels, visibilityLabels } from "@/lib/club/types";

export const metadata: Metadata = { title: "Reports" };

const pct = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)}%` : "—");
const count = <T,>(list: T[], key: (x: T) => string | string[]) => {
  const n = new Map<string, number>();
  for (const x of list) for (const k of [key(x)].flat()) n.set(k, (n.get(k) ?? 0) + 1);
  return n;
};

function Table({ rows, empty = "Nothing to count yet." }: { rows: [string, number | string][]; empty?: string }) {
  if (!rows.length) return <p className="text-sm text-ink-soft">{empty}</p>;
  return (
    <table className="w-full text-sm">
      <tbody className="divide-y divide-ink/10">
        {rows.map(([k, v]) => (
          <tr key={k}>
            <th scope="row" className="py-2.5 text-left font-normal text-ink-soft">{k}</th>
            <td className="py-2.5 text-right tabular-nums">{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const month = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "Asia/Dubai" });

async function Report() {
  const [ms, cs, ps, apps, invs] = await Promise.all([members.all(), companies.all(), posts.all(), applications.all(), invitations.all()]);
  const label = (n: Map<string, number>, names: Record<string, string>): [string, number][] => Object.entries(names).map(([k, l]) => [l, n.get(k) ?? 0]);
  const top = (n: Map<string, number>): [string, number][] => [...n].sort((a, b) => b[1] - a[1]).slice(0, 8);
  const verified = ms.filter((m) => m.status === "approved" && isVerified(m));
  const answered = invs.filter((i) => i.status === "accepted" || i.status === "declined");
  const accepted = invs.filter((i) => i.status === "accepted").length;
  const hired = apps.filter((a) => a.status === "hired").length;
  const key = (iso: string) => month.format(new Date(iso));
  const today = new Date();
  const months = Array.from({ length: 6 }, (_, i) => key(new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() - i, 15)).toISOString()));
  const joinedM = count(ms, (m) => key(m.createdAt));
  const joinedC = count(cs, (c) => key(c.createdAt));
  const sent = count(apps, (a) => key(a.createdAt));
  const live = ps.filter((p) => p.status === "open" && p.review === "approved").length;

  return (
    <>
      <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-ink/10 ring-1 ring-ink/10 lg:grid-cols-5">
        {(
          [
            ["Verified members", verified.length],
            ["Approved companies", cs.filter((c) => c.status === "approved").length],
            ["Live company posts", live],
            ["Offers accepted", pct(accepted, answered.length)],
            ["Members hired", hired],
          ] as const
        ).map(([k, v]) => (
          <div key={k} className="flex flex-col-reverse justify-end bg-bone p-5 last:max-lg:col-span-2 sm:p-6">
            <dt className="mt-2 text-sm text-ink-soft">{k}</dt>
            <dd className="serif text-4xl">{v}</dd>
          </div>
        ))}
      </dl>
      <Panel title="Last six months" className="mt-6">
        <div className="overflow-x-auto">
          <table className="w-full min-w-md text-sm">
            <thead>
              <tr className="border-b border-ink/15 text-ink-soft">
                <th scope="col" className="py-2.5 text-left font-normal">Month</th>
                <th scope="col" className="py-2.5 text-right font-normal">New members</th>
                <th scope="col" className="py-2.5 text-right font-normal">New companies</th>
                <th scope="col" className="py-2.5 text-right font-normal">Applications</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {months.map((x) => (
                <tr key={x}>
                  <th scope="row" className="py-2.5 text-left font-normal">{x}</th>
                  {[joinedM, joinedC, sent].map((n, i) => (
                    <td key={i} className="py-2.5 text-right tabular-nums">{n.get(x) ?? 0}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Panel title="Membership"><Table rows={label(count(ms, (m) => m.status), reviewLabels)} /></Panel>
        <Panel title="Visibility"><Table rows={label(count(ms, (m) => m.visibility), visibilityLabels)} /></Panel>
        <Panel title="Applications"><Table rows={label(count(apps, (a) => a.status), applicationLabels)} /></Panel>
        <Panel title="Private offers"><Table rows={label(count(invs, (i) => i.status), invitationLabels)} /></Panel>
        <Panel title="Verified members by area"><Table rows={top(count(verified, (m) => m.areas))} /></Panel>
        <Panel title="Verified members by specialty"><Table rows={top(count(verified, (m) => m.specialties))} /></Panel>
      </div>
    </>
  );
}

export default async function ReportsPage() {
  await requireAdmin();
  return (
    <AdminPage title="Reports" description="Counted from the live records each time you open this page.">
      {() => (clubLocked() ? null : <Report />)}
    </AdminPage>
  );
}
