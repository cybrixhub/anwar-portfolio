import type { Metadata } from "next";
import { Inbox } from "@/components/admin/Inbox";

export const metadata: Metadata = { title: "Job applications" };

export default function Page({ searchParams }: PageProps<"/admin/applications">) {
  return <Inbox inbox="applications" searchParams={searchParams} />;
}
