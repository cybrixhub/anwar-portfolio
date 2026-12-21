import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ActionForm, Check, F } from "@/components/club/form";
import { Title } from "@/components/club/Shell";
import { Facts, Notice, Panel, Pill } from "@/components/club/ui";
import { apply, withdrawApplication } from "@/lib/club/actions/member";
import { companyView } from "@/lib/club/access";
import { applications, companies, listOpportunities } from "@/lib/club/db";
import { requireMember } from "@/lib/club/session";
import { applicationLabels, day } from "@/lib/club/types";

export const metadata: Metadata = { title: "Opportunity" };

export default async function OpportunityPage({ params }: PageProps<"/brokers-club/dashboard/opportunities/[id]">) {
  const m = await requireMember();
  const { id } = await params;
  const o = (await listOpportunities()).find((x) => x.id === id);
  if (!o || (o.membersOnly && m.status !== "approved")) notFound();
  const [mine, company] = await Promise.all([applications.get(`${m.id}.${o.id}`), o.companyId ? companies.get(o.companyId) : undefined]);
  const c = companyView(company);
  const active = mine && mine.status !== "withdrawn";
  return (
    <>
      <Link href="/brokers-club/dashboard/opportunities" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">
        All opportunities
      </Link>
      <div className="mt-4 flex flex-wrap gap-2">
        {o.featured && <Pill tone="wait">Featured</Pill>}
        {o.membersOnly && <Pill tone="good">Members only</Pill>}
      </div>
      <div className="mt-3">
        <Title note={o.companyName || "Curated by the club"}>{o.title}</Title>
      </div>
      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <Panel>
            <p className="text-lg leading-relaxed">{o.summary}</p>
            <div className="mt-6">
              <Facts
                items={[
                  ["Areas", o.areas.join(", ")],
                  ["Experience", o.experience],
                  ["Employment", o.type],
                  ["Package", o.package],
                  ["Licence", o.brn],
                  ["Languages", o.languages.join(", ")],
                  ["Openings", o.openings ? String(o.openings) : ""],
                  ["Updated", day(o.updatedAt)],
                ]}
              />
            </div>
          </Panel>
          {(o.responsibilities.length > 0 || o.requirements.length > 0) && (
            <Panel>
              <div className="grid gap-8 sm:grid-cols-2">
                {[
                  ["What you'll do", o.responsibilities],
                  ["What you'll need", o.requirements],
                ].map(([h, l]) =>
                  l.length ? (
                    <div key={h as string}>
                      <h2 className="serif text-2xl">{h}</h2>
                      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-copper">
                        {(l as string[]).map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null,
                )}
              </div>
            </Panel>
          )}
          {c && (
            <Panel title={`About ${c.name}`}>
              {c.about && <p className="mb-5 whitespace-pre-line leading-relaxed">{c.about}</p>}
              <Facts items={[["Location", c.location], ["Team size", c.size], ["RERA ORN", c.orn], ["Website", c.website && <a href={c.website} target="_blank" rel="noreferrer nofollow" className="underline">{c.website}</a>]]} />
            </Panel>
          )}
        </div>
        <Panel title={active ? "Your application" : "Express interest"} className="lg:sticky lg:top-6">
          {active ? (
            <>
              <Pill status={mine.status}>{applicationLabels[mine.status]}</Pill>
              <p className="mt-3 text-sm text-ink-soft">Sent {day(mine.createdAt)}.</p>
              <ActionForm action={withdrawApplication} submit="Withdraw application" tone="danger" className="mt-5">
                <input type="hidden" name="id" value={mine.id} />
              </ActionForm>
            </>
          ) : m.status !== "approved" ? (
            <Notice title="Approval needed">You can apply as soon as the club approves your membership.</Notice>
          ) : (
            <ActionForm action={apply} submit="Send application">
              <input type="hidden" name="postId" value={o.id} />
              <div className="space-y-5">
                <F name="message" label="Message (optional)" rows={5} maxLength={1500} />
                <Check name="consent">
                  Share my profile, email and phone with {o.companyName || "the club"} for this role.
                  {m.visibility === "discreet" && " This reveals my identity to them, even in Discreet Mode."}
                </Check>
              </div>
            </ActionForm>
          )}
        </Panel>
      </div>
    </>
  );
}
