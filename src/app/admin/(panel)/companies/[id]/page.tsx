import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ConfirmButton } from "@/components/admin/ui";
import { AdminPage } from "@/components/club/AdminPage";
import { ActionForm, F, ResetLink } from "@/components/club/form";
import { Facts, Panel, Pill } from "@/components/club/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { deleteCompany, featureCompany, makeResetLink, reviewCompany } from "@/lib/club/actions/admin";
import { applications, clubLocked, companies, invitations, posts } from "@/lib/club/db";
import { day, reviewLabels } from "@/lib/club/types";

export const metadata: Metadata = { title: "Company" };

export default async function CompanyPage({ params }: PageProps<"/admin/companies/[id]">) {
  await requireAdmin();
  const { id } = await params;
  if (clubLocked()) return <AdminPage title="Company">{() => null}</AdminPage>;
  const [c, ps, apps, invs] = await Promise.all([companies.get(id), posts.all(), applications.all(), invitations.all()]);
  if (!c) notFound();
  return (
    <AdminPage title={c.name} description={`Joined ${day(c.createdAt)}`}>
      {() => (
        <>
          <div className="mt-5">
            <Pill status={c.status}>{reviewLabels[c.status]}</Pill>
          </div>
          <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-6">
              <Panel title="Details">
                <Facts
                  items={[
                    ["Trade licence", c.licence],
                    ["RERA ORN", c.orn],
                    ["Contact", c.contactName],
                    ["Email", c.email],
                    ["Phone", c.phone],
                    ["Location", c.location],
                    ["Team size", c.size],
                    ["Website", c.website && <a href={c.website} target="_blank" rel="noreferrer nofollow" className="break-all underline">{c.website}</a>],
                  ]}
                />
                {c.about && <p className="mt-6 max-w-2xl whitespace-pre-line border-t border-ink/10 pt-6 leading-relaxed">{c.about}</p>}
              </Panel>
              <Panel title="Activity">
                <Facts
                  items={[
                    ["Hiring posts", String(ps.filter((p) => p.companyId === c.id).length)],
                    ["Applications received", String(apps.filter((a) => a.companyId === c.id).length)],
                    ["Private offers sent", String(invs.filter((i) => i.companyId === c.id).length)],
                  ]}
                />
              </Panel>
            </div>
            <div className="space-y-6">
              <Panel title="Approval">
                <ActionForm action={reviewCompany} submit="Save decision">
                  <input type="hidden" name="id" value={c.id} />
                  <div className="space-y-5">
                    <F name="status" label="Status" options={Object.entries(reviewLabels).map(([value, label]) => ({ value, label }))} defaultValue={c.status} />
                    <F name="note" label="Note to the company" hint="Required to reject or suspend." rows={3} maxLength={500} defaultValue={c.statusNote} />
                  </div>
                </ActionForm>
              </Panel>
              <Panel title="Featured employer" note="Its roles are listed first until this date. Clear the date to stop.">
                <ActionForm action={featureCompany} submit="Save">
                  <input type="hidden" name="id" value={c.id} />
                  <F name="until" label="Featured until" type="date" defaultValue={c.featuredUntil?.slice(0, 10)} />
                </ActionForm>
              </Panel>
              <Panel title="Account" note="No emails are sent by the site. Create a link and send it to the company yourself.">
                <div className="flex flex-wrap items-start gap-3">
                  <ResetLink action={makeResetLink} id={c.id} />
                  <form action={deleteCompany}>
                    <input type="hidden" name="id" value={c.id} />
                    <ConfirmButton message={`Delete ${c.name} with its posts, applications and offers? This cannot be undone.`} className="min-h-12 rounded-full px-5 text-sm text-[#a33a2b] ring-1 ring-[#a33a2b]/35 hover:bg-[#a33a2b]/10">
                      Delete company
                    </ConfirmButton>
                  </form>
                </div>
              </Panel>
            </div>
          </div>
        </>
      )}
    </AdminPage>
  );
}
