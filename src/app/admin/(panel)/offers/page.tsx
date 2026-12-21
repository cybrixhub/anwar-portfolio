import type { Metadata } from "next";
import Link from "next/link";
import { AdminPage } from "@/components/club/AdminPage";
import { ActionForm } from "@/components/club/form";
import { Empty, Filters, Pager, Pill, has, one, paginate } from "@/components/club/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { cancelInvitation } from "@/lib/club/actions/admin";
import { byNewest, clubLocked, companies, invitations, members } from "@/lib/club/db";
import { day, invitationLabels } from "@/lib/club/types";

export const metadata: Metadata = { title: "Private offers" };

export default async function AdminOffersPage({ searchParams }: PageProps<"/admin/offers">) {
  await requireAdmin();
  const locked = clubLocked();
  const [sp, all, ms, cs] = await Promise.all([searchParams, locked ? [] : invitations.all(), locked ? [] : members.all(), locked ? [] : companies.all()]);
  const mem = new Map(ms.map((m) => [m.id, m.fullName]));
  const com = new Map(cs.map((c) => [c.id, c.name]));
  const status = one(sp, "status");
  const found = byNewest(all).filter((i) => (!status || i.status === status) && has(one(sp, "q"), i.title, mem.get(i.memberId) ?? "", com.get(i.companyId) ?? ""));
  const { items, page, pages } = paginate(found, sp);
  return (
    <AdminPage title="Private offers" description="Every approach a company has made to a member.">
      {() => (
        <>
          <Filters sp={sp} placeholder="Company, member or role" filters={[{ name: "status", label: "Status", all: "Any status", options: Object.entries(invitationLabels).map(([value, label]) => ({ value, label })) }]} />
          {items.length === 0 ? (
            <div className="mt-6">
              <Empty title={all.length ? "Nothing matches" : "No offers yet"}>{all.length ? "Try another status." : "Offers sent by approved companies appear here."}</Empty>
            </div>
          ) : (
            <ul className="mt-6 grid gap-4">
              {items.map((i) => (
                <li key={i.id} className="rounded-3xl bg-bone p-5 ring-1 ring-ink/10 sm:p-7">
                  <div className="flex flex-wrap gap-2">
                    <Pill status={i.status}>{invitationLabels[i.status]}</Pill>
                    {i.anonymous && <Pill>Discreet member</Pill>}
                  </div>
                  <p className="mt-3 font-medium">{i.title}</p>
                  <p className="mt-1 text-sm text-ink-soft">
                    <Link href={`/admin/companies/${i.companyId}`} className="underline underline-offset-4">
                      {com.get(i.companyId) ?? "Company removed"}
                    </Link>{" "}
                    to{" "}
                    <Link href={`/admin/members/${i.memberId}`} className="underline underline-offset-4">
                      {mem.get(i.memberId) ?? "Member removed"}
                    </Link>
                    , {day(i.createdAt)}
                    {i.respondedAt && `, closed ${day(i.respondedAt)}`}
                  </p>
                  <p className="mt-4 max-w-3xl whitespace-pre-line text-sm leading-relaxed">{i.message}</p>
                  {i.status === "sent" && (
                    <ActionForm action={cancelInvitation} submit="Withdraw offer" tone="danger" className="mt-5">
                      <input type="hidden" name="id" value={i.id} />
                    </ActionForm>
                  )}
                </li>
              ))}
            </ul>
          )}
          <Pager page={page} pages={pages} sp={sp} />
        </>
      )}
    </AdminPage>
  );
}
