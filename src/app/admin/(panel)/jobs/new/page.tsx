import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { JobForm } from "@/components/admin/JobForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { employmentTypes, jobCategories } from "@/data/brokerJobs";
import { requireAdmin } from "@/lib/admin/auth";
import { readFormOptions } from "@/lib/server/data";

export const metadata: Metadata = { title: "New job" };

const brnOptions = ["BRN required", "BRN or in training", "Training supported"] as const;

export default async function NewJobPage() {
  await requireAdmin();
  const options = await readFormOptions();
  return (
    <>
      <Link href="/admin/jobs" className="mb-6 inline-flex min-h-10 items-center gap-2 text-sm text-ink-soft hover:text-ink">
        <ArrowLeft aria-hidden className="size-4" /> All jobs
      </Link>
      <PageHeader eyebrow="Careers" title="New job" description="Fill in the role. It goes live on the careers page when you publish." />
      <JobForm
        categories={jobCategories}
        experienceLevels={options.experienceLevels}
        areas={options.areas}
        types={employmentTypes}
        brnOptions={brnOptions}
      />
    </>
  );
}
