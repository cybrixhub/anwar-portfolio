import type { Metadata } from "next";
import Link from "next/link";
import { BriefcaseBusiness, ExternalLink, Pencil, Plus, Users } from "lucide-react";
import { setJobStatus } from "@/app/admin/actions";
import { PageHeader } from "@/components/admin/PageHeader";
import { SubmitButton } from "@/components/admin/ui";
import { jobCategories } from "@/data/brokerJobs";
import { requireAdmin } from "@/lib/admin/auth";
import { readJobs, readSubmissions } from "@/lib/server/data";

export const metadata: Metadata = { title: "Jobs" };

export default async function JobsPage() {
  await requireAdmin();
  const [jobs, subs] = await Promise.all([readJobs(), readSubmissions()]);
  const applied = (id: string) => subs.filter((s) => s.type === "job_application" && s.data.role === id).length;
  const cat = (id: string) => jobCategories.find((c) => c.id === id)?.label ?? id;
  const sorted = [...jobs].sort((a, b) => (a.status === b.status ? 0 : a.status === "open" ? -1 : 1));

  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title="Jobs"
        description="Roles shown on the careers page. Closed roles are hidden from the website but kept here."
        action={
          <Link href="/admin/jobs/new" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-copper px-6 text-sm text-bone hover:bg-copper-deep">
            <Plus aria-hidden className="size-4" /> New job
          </Link>
        }
      />

      {sorted.length === 0 ? (
        <div className="mt-10 grid place-items-center rounded-3xl bg-bone px-6 py-16 text-center ring-1 ring-ink/10">
          <BriefcaseBusiness aria-hidden className="size-10 text-copper" />
          <p className="serif mt-4 text-3xl">No jobs yet</p>
          <p className="mt-2 text-sm text-ink-soft">Post the first role and it will appear on the careers page.</p>
        </div>
      ) : (
        <ul className="mt-10 grid gap-3">
          {sorted.map((j) => {
            const n = applied(j.id);
            return (
              <li key={j.id} className={`rounded-3xl bg-bone p-5 ring-1 ring-ink/10 sm:p-6 ${j.status === "closed" ? "opacity-75" : ""}`}>
                <div className="flex flex-col gap-4 md:flex-row md:items-center">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs ${j.status === "open" ? "bg-sage/40 text-forest" : "bg-ink/10 text-ink-soft"}`}>
                        {j.status === "open" ? "Open" : "Closed"}
                      </span>
                      <span className="text-xs uppercase tracking-[0.14em] text-copper-deep">{cat(j.category)}</span>
                    </div>
                    <Link href={`/admin/jobs/${j.id}`} className="serif mt-2 block text-2xl leading-tight hover:text-copper-deep">
                      {j.title}
                    </Link>
                    <p className="mt-1 text-sm text-ink-soft">
                      {j.experience} · {j.type} · {j.areas.slice(0, 3).join(", ")}
                      {j.areas.length > 3 ? ` +${j.areas.length - 3}` : ""}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="inline-flex min-h-10 items-center gap-2 rounded-full bg-limestone px-4">
                      <Users aria-hidden className="size-4 text-copper-deep" />
                      {j.openings ? `${j.openings} needed` : "Openings not set"}
                    </span>
                    <Link href={`/admin/applications?q=${encodeURIComponent(j.title)}`} className="inline-flex min-h-10 items-center rounded-full bg-limestone px-4 hover:bg-copper-light/30">
                      {n} applied
                    </Link>
                    <Link href={`/admin/jobs/${j.id}`} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-forest px-4 text-bone hover:bg-copper-deep">
                      <Pencil aria-hidden className="size-4" /> Edit
                    </Link>
                    <form action={setJobStatus}>
                      <input type="hidden" name="id" value={j.id} />
                      <input type="hidden" name="status" value={j.status === "open" ? "closed" : "open"} />
                      <SubmitButton pendingText="…" className="min-h-10 !bg-bone !px-4 !text-ink ring-1 ring-ink/15 hover:!bg-limestone">
                        {j.status === "open" ? "Close" : "Reopen"}
                      </SubmitButton>
                    </form>
                    {j.status === "open" && (
                      <a href={`/careers#role-${j.id}`} target="_blank" rel="noreferrer" aria-label={`View ${j.title} on the website`} className="grid size-10 place-items-center rounded-full text-ink-soft hover:bg-limestone hover:text-ink">
                        <ExternalLink aria-hidden className="size-4" />
                      </a>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
