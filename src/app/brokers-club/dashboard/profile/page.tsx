import type { Metadata } from "next";
import { ActionForm, Chips, F } from "@/components/club/form";
import { Title } from "@/components/club/Shell";
import { Panel } from "@/components/club/ui";
import { jobCategories } from "@/data/brokerJobs";
import { saveProfile } from "@/lib/club/actions/member";
import { requireMember } from "@/lib/club/session";
import { readFormOptions } from "@/lib/server/data";

export const metadata: Metadata = { title: "Profile" };

export default async function ProfilePage() {
  const m = await requireMember();
  const options = await readFormOptions();
  const locked = m.verification.status === "verified" || m.verification.status === "submitted";
  return (
    <>
      <Title note="This is what companies read. Your email and phone are shared only when you apply or accept an offer.">Professional profile</Title>
      <ActionForm action={saveProfile} submit="Save profile" className="mt-8 space-y-6">
        <Panel title="About you">
          <div className="grid gap-5 sm:grid-cols-2">
            <F name="fullName" label="Full name" defaultValue={m.fullName} readOnly={locked} hint={locked ? "Fixed while your verification is active. A new verification can change it." : undefined} autoComplete="name" />
            <F name="phone" label="Phone or WhatsApp" type="tel" defaultValue={m.phone} autoComplete="tel" />
            <F name="headline" label="Headline" defaultValue={m.headline} maxLength={120} placeholder="Off-plan specialist, Dubai Creek Harbour" className="sm:col-span-2" />
            <F name="experience" label="Experience" defaultValue={m.experience} options={options.experienceLevels} choose="Choose one" />
            <F name="brokerage" label="Current brokerage (optional)" defaultValue={m.brokerage} />
            <F name="languages" label="Languages" hint="Separate with commas." defaultValue={m.languages.join(", ")} placeholder="English, Arabic" className="sm:col-span-2" />
            <F name="bio" label="Introduction" rows={5} maxLength={1500} defaultValue={m.bio} className="sm:col-span-2" />
          </div>
        </Panel>
        <Panel title="Where you work">
          <div className="space-y-7">
            <Chips name="specialties" label="Specialties" options={jobCategories.map((c) => c.label)} selected={m.specialties} />
            <Chips name="areas" label="Areas" options={options.areas} selected={m.areas} />
          </div>
        </Panel>
        <Panel title="Track record" note="Share only what you may disclose. Leave out client names.">
          <div className="space-y-6">
            <F name="salesRecord" label="Sales record (optional)" rows={4} maxLength={1500} defaultValue={m.salesRecord} />
            <F name="awards" label="Awards and achievements (optional)" hint="One per line." rows={3} defaultValue={m.awards.join("\n")} />
            <fieldset>
              <legend className="text-sm font-medium">Previous roles (optional)</legend>
              <div className="mt-3 space-y-5">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="grid gap-3 border-t border-ink/10 pt-4 sm:grid-cols-[1fr_1fr_10rem]">
                    <F name={`h${i}title`} label="Role" defaultValue={m.history[i]?.title} />
                    <F name={`h${i}company`} label="Company" defaultValue={m.history[i]?.company} />
                    <F name={`h${i}years`} label="Years" placeholder="2021 to 2024" defaultValue={m.history[i]?.years} />
                  </div>
                ))}
              </div>
            </fieldset>
          </div>
        </Panel>
      </ActionForm>
    </>
  );
}
