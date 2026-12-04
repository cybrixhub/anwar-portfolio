import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Trash2 } from "lucide-react";
import { deleteJob } from "@/app/admin/actions";
import { JobForm } from "@/components/admin/JobForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { ConfirmButton } from "@/components/admin/ui";
import { employmentTypes, jobCategories } from "@/data/brokerJobs";
import { requireAdmin } from "@/lib/admin/auth";
import { readFormOptions, readJobs } from "@/lib/server/data";

export const metadata: Metadata = { title: "Edit job" };

const brnOptions = ["BRN required", "BRN or in training", "Training supported"] as const;

export default async function EditJobPage({ params, searchParams }: PageProps<"/admin/jobs/[id]">) {
  await requireAdmin();
  const [{ id }, sp, jobs, options] = await Promise.all([params, searchParams, readJobs(), readFormOptions()]);
  const job = jobs.find((j) => j.id === id);
  if (!job) notFound();
  return (
    <>
      <Link href="/admin/jobs" className="mb-6 inline-flex min-h-10 items-center gap-2 text-sm text-ink-soft hover:text-ink">
        <ArrowLeft aria-hidden className="size-4" /> All jobs
      </Link>
      <PageHeader
        eyebrow="Careers · Edit job"
        title={job.title}
        description={job.status === "open" ? "Live on the careers page." : "Closed — hidden from the careers page."}
        action={
          <form action={deleteJob}>
            <input type="hidden" name="id" value={job.id} />
            <ConfirmButton
              message={`Delete “${job.title}” permanently? To just hide it, set the status to Closed instead.`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm text-[#a33a2b] ring-1 ring-[#a33a2b]/30 hover:bg-[#a33a2b]/10"
            >
              <Trash2 aria-hidden className="size-4" /> Delete job
            </ConfirmButton>
          </form>
        }
      />
      <JobForm
        job={job}
        justCreated={sp.saved === "1"}
        categories={jobCategories}
        experienceLevels={options.experienceLevels}
        areas={options.areas}
        types={employmentTypes}
        brnOptions={brnOptions}
      />
    </>
  );
}
