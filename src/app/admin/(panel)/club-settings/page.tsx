import type { Metadata } from "next";
import { AdminPage } from "@/components/club/AdminPage";
import { ActionForm, Check, F } from "@/components/club/form";
import { Panel } from "@/components/club/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { saveClubSettings } from "@/lib/club/actions/admin";
import { readSettings } from "@/lib/club/db";

export const metadata: Metadata = { title: "Club settings" };

export default async function ClubSettingsPage() {
  await requireAdmin();
  const s = await readSettings();
  return (
    <AdminPage title="Club settings" description="Registration, community link and proposed prices.">
      {() => (
        <ActionForm action={saveClubSettings} submit="Save settings" className="mt-8 space-y-6">
          <Panel title="Access">
            <div className="space-y-4">
              <Check name="memberRegistration" defaultChecked={s.memberRegistration}>Brokers can register</Check>
              <Check name="foundingOpen" defaultChecked={s.foundingOpen} hint="Turn this off when the founding places are filled. Existing founding members keep the status.">New members join as founding members</Check>
              <Check name="companyRegistration" defaultChecked={s.companyRegistration}>Companies can register</Check>
              <Check name="postsNeedReview" defaultChecked={s.postsNeedReview} hint="Includes edits to posts that are already live.">
                Review every hiring post before members see it
              </Check>
            </div>
          </Panel>
          <Panel title="WhatsApp community" note="Shown only to approved members.">
            <F name="whatsappUrl" label="Invite link" type="url" placeholder="https://chat.whatsapp.com/…" defaultValue={s.whatsappUrl} />
          </Panel>
          <Panel title="Proposed prices" note="In AED. Nothing is charged by the website. These are starting points for your own agreements.">
            <div className="space-y-5">
              {s.products.map((p) => (
                <fieldset key={p.id} className="grid gap-3 border-t border-ink/10 pt-4 sm:grid-cols-[1fr_9rem_9rem] sm:items-end">
                  <legend className="sr-only">{p.name}</legend>
                  <div className="sm:pb-3">
                    <p className="font-medium">{p.name}</p>
                    <p className="text-sm text-ink-soft">
                      {p.description} {p.unit[0].toUpperCase() + p.unit.slice(1)}.
                    </p>
                  </div>
                  <F name={`${p.id}-min`} label="From" type="number" min={0} defaultValue={p.min} />
                  <F name={`${p.id}-max`} label="To" type="number" min={0} defaultValue={p.max} />
                </fieldset>
              ))}
              <Check name="showPrices" defaultChecked={s.showPrices} hint="When off, companies see “Price on request”.">
                Show hiring prices to companies
              </Check>
            </div>
          </Panel>
        </ActionForm>
      )}
    </AdminPage>
  );
}
