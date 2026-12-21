import type { Metadata } from "next";
import { AwaitingApproval } from "@/components/club/AwaitingApproval";
import { ActionForm } from "@/components/club/form";
import { Title } from "@/components/club/Shell";
import { Empty, Pager, Pill, ProfileBody, ProfileHeading, paginate } from "@/components/club/ui";
import { inviteeView } from "@/lib/club/access";
import { withdrawInvitation } from "@/lib/club/actions/company";
import { byNewest, invitations, members } from "@/lib/club/db";
import { requireCompany } from "@/lib/club/session";
import { day, invitationLabels } from "@/lib/club/types";

export const metadata: Metadata = { title: "Private offers" };

export default async function CompanyOffersPage({ searchParams }: PageProps<"/brokers-club/company/offers">) {
  const c = await requireCompany();
  if (c.status !== "approved") return <AwaitingApproval c={c} />;
  const [sp, invs, ms] = await Promise.all([searchParams, invitations.all(), members.all()]);
  const byId = new Map(ms.map((m) => [m.id, m]));
  const { items, page, pages } = paginate(byNewest(invs.filter((i) => i.companyId === c.id)), sp);
  return (
    <>
      <Title note="Offers you sent to brokers. Contact details appear after they accept.">Private offers</Title>
      {items.length === 0 ? (
        <div className="mt-8">
          <Empty title="No offers sent" href="/brokers-club/company/brokers" cta="Find brokers">
            Open a broker&apos;s profile to send a private offer.
          </Empty>
        </div>
      ) : (
        <ul className="mt-8 grid gap-4">
          {items.map((i) => {
            const p = inviteeView(byId.get(i.memberId), i);
            return (
              <li key={i.id} className="rounded-3xl bg-bone p-5 ring-1 ring-ink/10 sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <Pill status={i.status}>{invitationLabels[i.status]}</Pill>
                  <span className="text-sm text-ink-soft">
                    {i.title}, sent {day(i.createdAt)}
                  </span>
                </div>
                <div className="mt-4">{p ? <ProfileHeading p={p} /> : <p className="text-ink-soft">This member has left the club.</p>}</div>
                {p?.contact && (
                  <>
                    <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                      <a href={`mailto:${p.contact.email}`} className="break-all underline underline-offset-4">{p.contact.email}</a>
                      <a href={`tel:${p.contact.phone.replace(/[^\d+]/g, "")}`} className="underline underline-offset-4">{p.contact.phone}</a>
                    </p>
                    <details className="mt-5 border-t border-ink/10 pt-4">
                      <summary className="min-h-11 cursor-pointer py-2 text-sm font-medium">Full profile</summary>
                      <div className="mt-4">
                        <ProfileBody p={p} />
                      </div>
                    </details>
                  </>
                )}
                <p className="mt-5 max-w-2xl whitespace-pre-line text-sm leading-relaxed text-ink-soft">{i.message}</p>
                {i.status === "sent" && (
                  <ActionForm action={withdrawInvitation} submit="Withdraw offer" tone="danger" className="mt-5">
                    <input type="hidden" name="id" value={i.id} />
                  </ActionForm>
                )}
              </li>
            );
          })}
        </ul>
      )}
      <Pager page={page} pages={pages} sp={sp} />
    </>
  );
}
