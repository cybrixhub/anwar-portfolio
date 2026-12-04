import type { Metadata } from "next";
import { Inbox } from "@/components/admin/Inbox";

export const metadata: Metadata = { title: "Webinar sign-ups" };

export default function Page({ searchParams }: PageProps<"/admin/webinars">) {
  return <Inbox inbox="webinars" searchParams={searchParams} />;
}
