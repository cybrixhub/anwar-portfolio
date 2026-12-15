import type { Metadata } from "next";
import Link from "next/link";
import { AwaitingApproval } from "@/components/club/AwaitingApproval";
import { Title } from "@/components/club/Shell";
import { Empty, Filters, Pager, ProfileHeading, has, one, paginate } from "@/components/club/ui";
import { jobCategories } from "@/data/brokerJobs";
import { discoveryView } from "@/lib/club/access";
import { members } from "@/lib/club/db";
import { requireCompany } from "@/lib/club/session";
import { readFormOptions } from "@/lib/server/data";

export const metadata: Metadata = { title: "Find brokers" };

export default async function BrokersPage({ searchParams }: PageProps<"/brokers-club/company/brokers">) {
  const c = await requireCompany();
  if (c.status !== "approved") return <AwaitingApproval c={c} />;
  const [sp, all, options] = await Promise.all([searchParams, members.all(), readFormOptions()]);
  // Search runs on what this company may see, so a filter can never reveal a hidden detail
  const visible = all.flatMap((m) => discoveryView(m, c) ?? []).sort((a, b) => Number(a.anonymous) - Number(b.anonymous) || a.name.localeCompare(b.name));
  const [q, spec, area, exp] = ["q", "specialty", "area", "experience"].map((k) => one(sp, k));
  const found = visible.filter(
    (p) =>
      has(q, p.name, p.headline, p.bio, p.brokerage, p.languages, p.areas, p.specialties) &&
      (!spec || p.specialties.includes(spec)) &&
      (!area || p.areas.includes(area)) &&
      (!exp || p.experience === exp),
  );
  const { items, page, pages } = paginate(found, sp);
  return (
    <>
      <Title note="Every broker here has been verified by the club. Members in Discreet Mode show only their experience and specialties until they accept an offer.">Find brokers</Title>
      <Filters
        sp={sp}
        placeholder="Name, language or area"
        filters={[
          { name: "specialty", label: "Specialty", all: "All specialties", options: jobCategories.map((x) => x.label) },
          { name: "area", label: "Area", all: "All areas", options: options.areas },
          { name: "experience", label: "Experience", all: "Any experience", options: options.experienceLevels },
        ]}
      />
      <p className="mt-6 text-sm text-ink-soft" role="status">
        {found.length} {found.length === 1 ? "broker" : "brokers"}
      </p>
      {items.length ? (
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {items.map((p) => (
            <li key={p.ref} className="relative rounded-3xl bg-bone p-5 ring-1 ring-ink/10 transition hover:ring-copper sm:p-6">
              <ProfileHeading p={p} />
              <p className="mt-4 text-sm">{[p.experience, p.specialties.join(", ")].filter(Boolean).join(" · ")}</p>
              {p.areas.length > 0 && <p className="mt-1 text-sm text-ink-soft">{p.areas.join(", ")}</p>}
              {p.languages.length > 0 && <p className="mt-1 text-sm text-ink-soft">{p.languages.join(", ")}</p>}
              <Link href={`/brokers-club/company/brokers/${p.ref}`} className="mt-4 inline-flex min-h-11 items-center text-sm underline underline-offset-4 after:absolute after:inset-0">
                View and send a private offer
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4">
          {visible.length ? (
            <Empty title="Nothing matches" href="/brokers-club/company/brokers" cta="Clear the search">
              Try fewer filters.
            </Empty>
          ) : (
            <Empty title="No verified brokers yet" href="/brokers-club/company/posts/new" cta="Write a hiring post">
              Members appear here once the club has verified them. A hiring post reaches them as they join.
            </Empty>
          )}
        </div>
      )}
      <Pager page={page} pages={pages} sp={sp} />
    </>
  );
}
