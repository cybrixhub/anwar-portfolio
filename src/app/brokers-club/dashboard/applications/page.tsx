import type { Metadata } from "next";
import { ActionForm } from "@/components/club/form";
import { Title } from "@/components/club/Shell";
import { Empty, Pager, Pill, paginate } from "@/components/club/ui";
import { withdrawApplication } from "@/lib/club/actions/member";
import { applications, byNewest } from "@/lib/club/db";
import { requireMember } from "@/lib/club/session";
import { applicationLabels, day } from "@/lib/club/types";

export const metadata: Metadata = { title: "My applications" };

export default async function ApplicationsPage({ searchParams }: PageProps<"/brokers-club/dashboard/applications">) {
  const m = await requireMember();
  const sp = await searchParams;
  const mine = byNewest((await applications.all()).filter((a) => a.memberId === m.id));
  const { items, page, pages } = paginate(mine, sp);
  return (
    <>
      <Title note="Withdrawing stops the company from seeing your details here.">My applications</Title>
      {items.length === 0 ? (
        <div className="mt-8">
          <Empty title="No applications yet" href="/brokers-club/dashboard/opportunities" cta="Browse opportunities">
            When you express interest in a role, its progress shows here.
          </Empty>
        </div>
      ) : (
        <ul className="mt-8 grid gap-4">
          {items.map((a) => (
            <li key={a.id} className="flex flex-col gap-4 rounded-3xl bg-bone p-5 ring-1 ring-ink/10 sm:flex-row sm:items-center sm:p-6">
              <div className="min-w-0 flex-1">
                <Pill status={a.status}>{applicationLabels[a.status]}</Pill>
                <p className="serif mt-2 text-2xl leading-tight">{a.title}</p>
                <p className="mt-1 text-sm text-ink-soft">
                  {a.companyName}. Sent {day(a.createdAt)}, updated {day(a.updatedAt)}.
                </p>
              </div>
              {a.status !== "withdrawn" && (
                <ActionForm action={withdrawApplication} submit="Withdraw" tone="danger">
                  <input type="hidden" name="id" value={a.id} />
                </ActionForm>
              )}
            </li>
          ))}
        </ul>
      )}
      <Pager page={page} pages={pages} sp={sp} />
    </>
  );
}
