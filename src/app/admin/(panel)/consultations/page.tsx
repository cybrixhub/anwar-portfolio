import type { Metadata } from "next";
import { Inbox } from "@/components/admin/Inbox";

export const metadata: Metadata = { title: "Consultations" };

export default function Page({ searchParams }: PageProps<"/admin/consultations">) {
  return <Inbox inbox="consultations" searchParams={searchParams} />;
}
