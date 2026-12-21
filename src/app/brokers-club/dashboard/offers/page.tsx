import type { Metadata } from "next";
import { ActionForm } from "@/components/club/form";
import { Title } from "@/components/club/Shell";
import { Empty, Facts, Pager, Pill, paginate } from "@/components/club/ui";
import { companyView } from "@/lib/club/access";
import { answerInvitation } from "@/lib/club/actions/member";
import { byNewest, companies, invitations } from "@/lib/club/db";
import { requireMember } from "@/lib/club/session";
import { day, invitationLabels } from "@/lib/club/types";

export const metadata: Metadata = { title: "Private offers" };

export default async function OffersPage({ searchParams }: PageProps<"/brokers-club/dashboard/offers">) {
  const m = await requireMember();
  const [sp, all, cs] = await Promise.all([searchParams, invitations.all(), companies.all()]);
  const byId = new Map(cs.map((c) => [c.id, c]));
  const mine = byNewest(all.filter((i) => i.memberId === m.id)).sort((a, b) => Number(b.status === "sent") - Number(a.status === "sent"));
  const { items, page, pages } = paginate(mine, sp);
  return (
    <>
      <Title note="Sent to you by approved companies. They get your contact details only if you accept.">Private offers</Title>
      {items.length === 0 ? (
        <div className="mt-8">
          <Empty title="No private offers yet" href="/brokers-club/dashboard/privacy" cta="Check who can reach you">
            Verified members can be approached by approved companies. Your privacy settings decide how.
          </Empty>
        </div>
      ) : (
        <ul className="mt-8 grid gap-5">
          {items.map((i) => {
            const c = companyView(byId.get(i.companyId));
            return (
              <li key={i.id} className="rounded-3xl bg-bone p-5 ring-1 ring-ink/10 sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <Pill status={i.status}>{invitationLabels[i.status]}</Pill>
                  <span className="text-sm text-ink-soft">{day(i.createdAt)}</span>
                </div>
                <h2 className="serif mt-3 text-3xl leading-tight">{i.title}</h2>
                <p className="mt-1">{c?.name ?? "Company no longer in the club"}</p>
                <p className="mt-5 max-w-2xl whitespace-pre-line leading-relaxed">{i.message}</p>
                {c && (
                  <div className="mt-6 border-t border-ink/10 pt-5">
                    <Facts items={[["Contact", c.contactName], ["Location", c.location], ["RERA ORN", c.orn], ["Website", c.website && <a href={c.website} target="_blank" rel="noreferrer nofollow" className="underline">{c.website}</a>]]} />
                  </div>
                )}
                {i.status === "accepted" && <p className="mt-6 border-t border-ink/10 pt-5 text-sm text-ink-soft">You shared your profile, email and phone with {c?.name ?? "this company"} on {day(i.respondedAt)}. They can contact you directly.</p>}
                {i.status === "sent" && (
                  <div className="mt-6 border-t border-ink/10 pt-5">
                    <p className="text-sm text-ink-soft">
                      Accepting shares your name, profile, email and phone with {c?.name}.{i.anonymous && " They don't know who you are yet."}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <ActionForm action={answerInvitation} submit="Accept and share my details">
                        <input type="hidden" name="id" value={i.id} />
                        <input type="hidden" name="answer" value="accepted" />
                      </ActionForm>
                      <ActionForm action={answerInvitation} submit="Decline" tone="quiet">
                        <input type="hidden" name="id" value={i.id} />
                        <input type="hidden" name="answer" value="declined" />
                      </ActionForm>
                    </div>
                  </div>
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
