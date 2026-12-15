import type { Metadata } from "next";
import { AccountPage } from "@/components/club/AccountPage";
import { requireCompany } from "@/lib/club/session";

export const metadata: Metadata = { title: "Account" };

export default async function Page() {
  const c = await requireCompany();
  return <AccountPage email={c.email} removal="Deletes your company profile, hiring posts, received applications, private offers and package requests from the club." />;
}
