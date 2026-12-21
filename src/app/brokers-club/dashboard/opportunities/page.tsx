import type { Metadata } from "next";
import { Title } from "@/components/club/Shell";
import { Empty, Filters, OpportunityCard, Pager, Pill, has, one, paginate } from "@/components/club/ui";
import { jobCategories } from "@/data/brokerJobs";
import { applications, listOpportunities } from "@/lib/club/db";
import { requireMember } from "@/lib/club/session";
import { applicationLabels } from "@/lib/club/types";
import { readFormOptions } from "@/lib/server/data";

export const metadata: Metadata = { title: "Opportunities" };

export default async function OpportunitiesPage({ searchParams }: PageProps<"/brokers-club/dashboard/opportunities">) {
  const m = await requireMember();
  const [sp, all, options, apps] = await Promise.all([searchParams, listOpportunities(), readFormOptions(), applications.all()]);
  // Members-only posts are for approved members; a pending member sees the public ones
  const open = m.status === "approved" ? all : all.filter((o) => !o.membersOnly);
  const cat = one(sp, "category");
  const area = one(sp, "area");
  const exp = one(sp, "experience");
  const found = open.filter(
    (o) =>
      has(one(sp, "q"), o.title, o.companyName, o.summary, o.areas, o.languages) &&
      (!cat || o.category === cat) &&
      (!area || o.areas.includes(area) || o.areas.includes("Dubai-wide")) &&
      (!exp || o.experience === exp),
  );
  const { items, page, pages } = paginate(found, sp);
  const mine = new Map(apps.filter((a) => a.memberId === m.id).map((a) => [a.postId, a.status]));
  return (
    <>
      <Title note="Roles from approved companies, and roles the club is filling directly.">Opportunities</Title>
      <Filters
        sp={sp}
        placeholder="Role, company, area or language"
        filters={[
          { name: "category", label: "Speciality", all: "All specialities", options: jobCategories.map((c) => ({ value: c.id, label: c.label })) },
          { name: "area", label: "Area", all: "All areas", options: options.areas },
          { name: "experience", label: "Experience", all: "Any experience", options: options.experienceLevels },
        ]}
      />
      <p className="mt-6 text-sm text-ink-soft" role="status">
        {found.length} {found.length === 1 ? "opportunity" : "opportunities"}
      </p>
      {items.length ? (
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {items.map((o) => {
            const s = mine.get(o.id);
            return (
              <OpportunityCard key={o.id} o={o} href={`/brokers-club/dashboard/opportunities/${o.id}`}>
                {s && s !== "withdrawn" && <Pill status={s}>{applicationLabels[s]}</Pill>}
              </OpportunityCard>
            );
          })}
        </ul>
      ) : (
        <div className="mt-4">
          <Empty title="Nothing matches" href="/brokers-club/dashboard/opportunities" cta="Clear the search">
            Try fewer filters. New roles are added as companies post them.
          </Empty>
        </div>
      )}
      <Pager page={page} pages={pages} sp={sp} />
    </>
  );
}
