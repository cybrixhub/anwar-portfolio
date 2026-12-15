import type { Metadata } from "next";
import { ContentForm } from "@/components/admin/ContentForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/admin/auth";
import { readContent } from "@/lib/server/data";

export const metadata: Metadata = { title: "Site content" };

export default async function ContentPage() {
  await requireAdmin();
  const content = await readContent();
  return (
    <>
      <PageHeader eyebrow="Website" title="Site content" description="Edit the home page hero, tagline, careers intro, The Brokers Club page and contact details." />
      <ContentForm content={content} />
    </>
  );
}
