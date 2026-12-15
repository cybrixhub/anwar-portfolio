import type { Metadata } from "next";
import { ActionForm, F } from "@/components/club/form";
import { Title } from "@/components/club/Shell";
import { Panel } from "@/components/club/ui";
import { saveCompany } from "@/lib/club/actions/company";
import { requireCompany } from "@/lib/club/session";

export const metadata: Metadata = { title: "Company profile" };

export default async function CompanyProfilePage() {
  const c = await requireCompany();
  const locked = c.status === "approved";
  const fixed = locked ? "Approved by the club. Contact the club to change it." : undefined;
  return (
    <>
      <Title note="Members see your profile on your posts and private offers. Your phone and email stay with the club.">Company profile</Title>
      <ActionForm action={saveCompany} submit="Save company profile" className="mt-8 space-y-6">
        <Panel title="Company">
          <div className="grid gap-5 sm:grid-cols-2">
            <F name="name" label="Company name" defaultValue={c.name} readOnly={locked} hint={fixed} className="sm:col-span-2" />
            <F name="licence" label="Trade licence number" defaultValue={c.licence} readOnly={locked} />
            <F name="orn" label="RERA ORN" defaultValue={c.orn} readOnly={locked} />
            <F name="location" label="Office location" defaultValue={c.location} placeholder="Business Bay, Dubai" />
            <F name="size" label="Team size" defaultValue={c.size} placeholder="40 brokers" />
            <F name="website" label="Website (optional)" type="url" placeholder="https://" defaultValue={c.website} className="sm:col-span-2" />
            <F name="about" label="About the company" rows={6} maxLength={1500} defaultValue={c.about} className="sm:col-span-2" />
          </div>
        </Panel>
        <Panel title="Contact person">
          <div className="grid gap-5 sm:grid-cols-2">
            <F name="contactName" label="Name" defaultValue={c.contactName} />
            <F name="phone" label="Phone" type="tel" defaultValue={c.phone} />
          </div>
        </Panel>
      </ActionForm>
    </>
  );
}
