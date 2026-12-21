import type { Metadata } from "next";
import { AwaitingApproval } from "@/components/club/AwaitingApproval";
import { Title } from "@/components/club/Shell";
import { StatusForm } from "@/components/club/StatusForm";
import { Empty, Filters, Pager, Pill, ProfileBody, ProfileHeading, has, one, paginate } from "@/components/club/ui";
import { applicantView } from "@/lib/club/access";
import { moveApplication } from "@/lib/club/actions/company";
import { applications, byNewest, members } from "@/lib/club/db";
import { requireCompany } from "@/lib/club/session";
import { applicationLabels, companyStatuses, day } from "@/lib/club/types";

export const metadata: Metadata = { title: "Applications" };

export default async function CompanyApplicationsPage({ searchParams }: PageProps<"/brokers-club/company/applications">) {
  const c = await requireCompany();
  if (c.status !== "approved") return <AwaitingApproval c={c} />;
  const [sp, apps, ms] = await Promise.all([searchParams, applications.all(), members.all()]);
  const byId = new Map(ms.map((m) => [m.id, m]));
  const status = one(sp, "status");
  const mine = byNewest(apps.filter((a) => a.companyId === c.id)).map((a) => ({ a, p: applicantView(byId.get(a.memberId), a) }));
  const found = mine.filter(({ a, p }) => (!status || a.status === status) && has(one(sp, "q"), a.title, p?.name ?? "", p?.headline ?? ""));
  const { items, page, pages } = paginate(found, sp);
  return (
    <>
      <Title note="Members who applied to your posts. Their details are shared with you for this role only.">Applications</Title>
      {mine.length === 0 ? (
        <div className="mt-8">
          <Empty title="No applications yet" href="/brokers-club/company/brokers" cta="Find brokers">
            Members can apply once your post is live. You can also approach verified brokers directly.
          </Empty>
        </div>
      ) : (
        <>
          <Filters
            sp={sp}
            placeholder="Name or role"
            filters={[{ name: "status", label: "Status", all: "All statuses", options: Object.entries(applicationLabels).map(([value, label]) => ({ value, label })) }]}
          />
          {items.length === 0 && (
            <div className="mt-6">
              <Empty title="Nothing matches" href="/brokers-club/company/applications" cta="Clear the search">
                Try another name or status.
              </Empty>
            </div>
          )}
          <ul className="mt-6 grid gap-4">
            {items.map(({ a, p }) => (
              <li key={a.id} className="grid gap-6 rounded-3xl bg-bone p-5 ring-1 ring-ink/10 sm:p-8 lg:grid-cols-[1fr_15rem]">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <Pill status={a.status}>{applicationLabels[a.status]}</Pill>
                    <span className="text-sm text-ink-soft">
                      {a.title}, {day(a.createdAt)}
                    </span>
                  </div>
                  <div className="mt-4">{p ? <ProfileHeading p={p} /> : <p className="text-ink-soft">This member has left the club.</p>}</div>
                  {p?.contact && (
                    <>
                      <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                        <a href={`mailto:${p.contact.email}`} className="break-all underline underline-offset-4">{p.contact.email}</a>
                        <a href={`tel:${p.contact.phone.replace(/[^\d+]/g, "")}`} className="underline underline-offset-4">{p.contact.phone}</a>
                      </p>
                      {a.message && <p className="mt-5 max-w-2xl whitespace-pre-line leading-relaxed">{a.message}</p>}
                      <details className="mt-5 border-t border-ink/10 pt-4">
                        <summary className="min-h-11 cursor-pointer py-2 text-sm font-medium">Full profile</summary>
                        <div className="mt-4">
                          <ProfileBody p={p} />
                        </div>
                      </details>
                    </>
                  )}
                </div>
                {a.status !== "withdrawn" && (
                  <StatusForm action={moveApplication} id={a.id} value={a.status} label={`Status of ${p?.name ?? "this application"}`} options={companyStatuses.map((s) => ({ value: s, label: applicationLabels[s] }))} />
                )}
              </li>
            ))}
          </ul>
          <Pager page={page} pages={pages} sp={sp} />
        </>
      )}
    </>
  );
}
