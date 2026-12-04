import type { Metadata } from "next";
import { OptionsForm } from "@/components/admin/OptionsForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/admin/auth";
import { readFormOptions } from "@/lib/server/data";

export const metadata: Metadata = { title: "Form fields" };

export default async function FormsPage() {
  await requireAdmin();
  const options = await readFormOptions();
  return (
    <>
      <PageHeader eyebrow="Website" title="Form fields" description="The dropdown choices people see in each website form." />
      <OptionsForm options={options} />
    </>
  );
}
