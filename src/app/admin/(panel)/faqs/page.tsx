import type { Metadata } from "next";
import { FaqEditor } from "@/components/admin/FaqEditor";
import { PageHeader } from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/admin/auth";
import { readContent } from "@/lib/server/data";

export const metadata: Metadata = { title: "FAQs" };

export default async function FaqsPage() {
  await requireAdmin();
  const { faqs, careerFaqs, clubFaqs } = await readContent();
  return (
    <>
      <PageHeader eyebrow="Website" title="FAQs" description="Add, edit, reorder or remove questions." />
      <FaqEditor clubFaqs={clubFaqs} faqs={faqs} careerFaqs={careerFaqs} />
    </>
  );
}
