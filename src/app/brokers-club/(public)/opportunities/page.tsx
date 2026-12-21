import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { H2, JoinButton } from "@/components/club/public";
import { Empty, Filters, Pager, Pill, has, one, paginate } from "@/components/club/ui";
import { jobCategories } from "@/data/brokerJobs";
import { getPublicOpportunities } from "@/lib/club/db";
import { getFormOptions } from "@/lib/server/data";

export const metadata: Metadata = {
  title: "Opportunities",
  description: "Open roles for real estate brokers from companies approved by The Brokers Club. Members apply with their verified profile.",
  alternates: { canonical: "/brokers-club/opportunities" },
};

async function Board({ searchParams }: Pick<PageProps<"/brokers-club/opportunities">, "searchParams">) {
  const [sp, all, options] = await Promise.all([searchParams, getPublicOpportunities(), getFormOptions()]);
  const cat = one(sp, "category");
  const area = one(sp, "area");
  const exp = one(sp, "experience");
  const found = all.filter(
    (o) =>
      has(one(sp, "q"), o.title, o.companyName, o.summary, o.areas, o.languages) &&
      (!cat || o.category === cat) &&
      (!area || o.areas.includes(area) || o.areas.includes("Dubai-wide")) &&
      (!exp || o.experience === exp),
  );
  const { items, page, pages } = paginate(found, sp);
  return (
    <>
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
          {items.map((o) => (
            <li key={o.id} id={`role-${o.id}`} className="scroll-mt-40 rounded-3xl bg-bone p-5 ring-1 ring-ink/10 sm:p-7">
              {o.featured && <Pill tone="wait">Featured</Pill>}
              <h2 className="serif mt-3 text-2xl leading-tight sm:text-3xl">{o.title}</h2>
              <p className="mt-1 text-sm">{o.companyName || "Curated by the club"}</p>
              <p className="mt-3 flex items-start gap-2 text-sm text-ink-soft">
                <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-deep" />
                {o.areas.join(", ")}
              </p>
              <p className="mt-1 text-sm text-ink-soft">
                {o.experience}, {o.type.toLowerCase()}, {o.package.toLowerCase()}
              </p>
              <p className="mt-4 line-clamp-4 leading-relaxed text-ink-soft">{o.summary}</p>
              <Link
                href={`/brokers-club/login?next=/brokers-club/dashboard/opportunities/${o.id}`}
                className="mt-5 inline-flex min-h-11 items-center rounded-full px-5 text-sm ring-1 ring-ink/25 transition hover:ring-ink"
              >
                Sign in to apply
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4">
          <Empty title={all.length ? "Nothing matches" : "No public roles today"} href={all.length ? "/brokers-club/opportunities" : "/brokers-club/join"} cta={all.length ? "Clear the search" : "Become a member"}>
            {all.length ? "Try fewer filters." : "Companies also post roles only for members. Join to see them."}
          </Empty>
        </div>
      )}
      <Pager page={page} pages={pages} sp={sp} />
    </>
  );
}

export default function ClubOpportunitiesPage({ searchParams }: PageProps<"/brokers-club/opportunities">) {
  return (
    <>
      <section className="bg-forest-deep text-bone">
        <div className="frame py-14 sm:py-20">
          <h1 className="serif max-w-4xl text-[clamp(2.8rem,8vw,6rem)] leading-[0.94]">Opportunities from approved companies.</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-bone/85">
            Members apply with their verified profile, and their details go only to the company they apply to. Some roles are shared only inside the club.
          </p>
          <JoinButton className="mt-8 w-full sm:w-auto" />
        </div>
      </section>
      <section aria-labelledby="board" className="bg-limestone">
        <div className="frame py-12 sm:py-16">
          <H2 id="board" className="sr-only">
            Open roles
          </H2>
          <Suspense fallback={<p className="text-sm text-ink-soft">Loading roles…</p>}>
            <Board searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
