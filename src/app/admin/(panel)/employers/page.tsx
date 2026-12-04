import type { Metadata } from "next";
import { Inbox } from "@/components/admin/Inbox";

export const metadata: Metadata = { title: "Brokerage requests" };

export default function Page({ searchParams }: PageProps<"/admin/employers">) {
  return <Inbox inbox="employers" searchParams={searchParams} />;
}
