import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ConfirmButton } from "@/components/admin/ui";
import { AdminPage } from "@/components/club/AdminPage";
import { ActionForm, Check, F, ResetLink } from "@/components/club/form";
import { Facts, Notice, Panel, Pill, ProfileBody } from "@/components/club/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { isVerified } from "@/lib/club/access";
import { deleteMember, makeResetLink, manageMember, reviewMember, reviewVerification } from "@/lib/club/actions/admin";
import { applications, clubLocked, invitations, members } from "@/lib/club/db";
import { dateTime, day, reviewLabels, verificationLabels, visibilityLabels } from "@/lib/club/types";

export const metadata: Metadata = { title: "Member" };

export default async function MemberPage({ params }: PageProps<"/admin/members/[id]">) {
  await requireAdmin();
  const { id } = await params;
  if (clubLocked()) return <AdminPage title="Member">{() => null}</AdminPage>;
  const [all, apps, invs] = await Promise.all([members.all(), applications.all(), invitations.all()]);
  const m = all.find((x) => x.id === id);
  if (!m) notFound();
  const v = m.verification;
  const sameBrn = v.brn ? all.filter((x) => x.id !== m.id && x.verification.brn === v.brn) : [];
  const levels = (["public", "club", "discreet"] as const).slice(["public", "club", "discreet"].indexOf(m.visibility));
  return (
    <AdminPage title={m.fullName} description={`Joined ${day(m.createdAt)}. ${m.email}, ${m.phone}`}>
      {() => (
        <>
          <div className="mt-5 flex flex-wrap gap-2">
            <Pill status={m.status}>{reviewLabels[m.status]}</Pill>
            <Pill status={v.status}>BRN: {verificationLabels[v.status].toLowerCase()}</Pill>
            {v.status === "verified" && !isVerified(m) && <Pill tone="bad">Card expired</Pill>}
            <Pill>{visibilityLabels[m.visibility]}</Pill>
          </div>
          <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-6">
              <Panel title="Broker verification">
                {v.status === "none" ? (
                  <p className="text-sm text-ink-soft">This member hasn&apos;t sent their broker details yet.</p>
                ) : (
                  <>
                    <Facts
                      items={[
                        ["Name on card", v.nameOnCard],
                        ["BRN", v.brn],
                        ["Card expires", day(v.licenceExpiry)],
                        ["Brokerage", v.brokerage],
                        ["ORN", v.orn],
                        ["Evidence", v.evidenceUrl && <a href={v.evidenceUrl} target="_blank" rel="noreferrer nofollow" className="break-all underline">{v.evidenceUrl}</a>],
                        ["Submitted", dateTime(v.submittedAt)],
                        ["Decided", v.reviewedAt ? dateTime(v.reviewedAt) : ""],
                        ["Note to member", v.reviewNote],
                      ]}
                    />
                    {sameBrn.length > 0 && (
                      <div className="mt-5">
                        <Notice tone="bad" title="The same BRN appears on another account">
                          {sameBrn.map((x) => (
                            <Link key={x.id} href={`/admin/members/${x.id}`} className="mr-3 underline">
                              {x.fullName}
                            </Link>
                          ))}
                        </Notice>
                      </div>
                    )}
                    {v.status === "submitted" && (
                      <ActionForm action={reviewVerification} submit="Verify this broker" className="mt-6 border-t border-ink/10 pt-6">
                        <input type="hidden" name="id" value={m.id} />
                        <input type="hidden" name="decision" value="verified" />
                        <input type="hidden" name="submittedAt" value={v.submittedAt ?? ""} />
                        <div className="space-y-3">
                          <Check name="checkedRegister">
                            I found this BRN as active in the{" "}
                            <a href="https://dubailand.gov.ae/en/eservices/licensed-real-estate-brokers/" target="_blank" rel="noreferrer" className="underline">
                              Dubai Land Department broker register
                            </a>
                            .
                          </Check>
                          <Check name="checkedName">The name, brokerage and expiry date match the register.</Check>
                        </div>
                      </ActionForm>
                    )}
                    <ActionForm action={reviewVerification} submit={v.status === "verified" ? "Remove verification" : "Ask for changes"} tone="danger" className="mt-6 border-t border-ink/10 pt-6">
                      <input type="hidden" name="id" value={m.id} />
                      <input type="hidden" name="decision" value="rejected" />
                      <F name="note" label="What needs to change" hint="The member sees this." rows={2} maxLength={500} />
                    </ActionForm>
                  </>
                )}
              </Panel>
              <Panel title="Profile">
                {m.experience ? <ProfileBody p={{ ...m, anonymous: false, name: m.fullName, verified: isVerified(m) }} /> : <p className="text-sm text-ink-soft">Not filled in yet.</p>}
              </Panel>
            </div>
            <div className="space-y-6">
              <Panel title="Membership">
                <ActionForm action={reviewMember} submit="Save decision">
                  <input type="hidden" name="id" value={m.id} />
                  <div className="space-y-5">
                    <F name="status" label="Status" options={Object.entries(reviewLabels).map(([value, label]) => ({ value, label }))} defaultValue={m.status} />
                    <F name="note" label="Note to the member" hint="Required to reject or suspend." rows={3} maxLength={500} defaultValue={m.statusNote} />
                  </div>
                </ActionForm>
              </Panel>
              <Panel title="Visibility" note="You can hide a profile. Only the member can make it more visible.">
                <ActionForm action={manageMember} submit="Save">
                  <input type="hidden" name="id" value={m.id} />
                  <div className="space-y-5">
                    <F name="visibility" label="Who can see the profile" options={levels.map((x) => ({ value: x, label: visibilityLabels[x] }))} defaultValue={m.visibility} />
                    <Check name="founding" defaultChecked={m.founding}>
                      Founding member
                    </Check>
                  </div>
                </ActionForm>
                <p className="mt-5 text-sm text-ink-soft">
                  Discreet offers: {m.discreetReach ? "allowed" : "not allowed"}. Blocked companies: {m.blockedCompanies.length}.
                </p>
              </Panel>
              <Panel title="Activity">
                <Facts
                  items={[
                    ["Applications", String(apps.filter((a) => a.memberId === m.id).length)],
                    ["Private offers", String(invs.filter((i) => i.memberId === m.id).length)],
                  ]}
                />
              </Panel>
              <Panel title="Account" note="No emails are sent by the site. Create a link and send it to the member yourself.">
                <div className="flex flex-wrap items-start gap-3">
                  <ResetLink action={makeResetLink} id={m.id} />
                  <form action={deleteMember}>
                    <input type="hidden" name="id" value={m.id} />
                    <ConfirmButton message={`Delete ${m.fullName} with all applications and offers? This cannot be undone.`} className="min-h-12 rounded-full px-5 text-sm text-[#a33a2b] ring-1 ring-[#a33a2b]/35 hover:bg-[#a33a2b]/10">
                      Delete member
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
