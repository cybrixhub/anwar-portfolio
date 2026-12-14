import type { Metadata } from "next";
import { AccountPage } from "@/components/club/AccountPage";
import { requireMember } from "@/lib/club/session";

export const metadata: Metadata = { title: "Account" };

export default async function Page() {
  const m = await requireMember();
  return <AccountPage email={m.email} removal="Deletes your profile, verification details, applications and private offers from the club. Activity log entries keep your name for the club's records." />;
}
