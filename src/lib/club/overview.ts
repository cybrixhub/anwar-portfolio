import "server-only";
import { clubLocked, companies, members, orders, posts } from "./db";

/** A member needs the admin when the membership is undecided or evidence is waiting. */
export const needsReview = (m: { status: string; verification: { status: string } }) => m.status === "pending" || (m.status === "approved" && m.verification.status === "submitted");

/** How many records wait for an admin decision. */
export async function attention() {
  if (clubLocked()) return { members: 0, companies: 0, posts: 0, packages: 0 };
  const [ms, cs, ps, os] = await Promise.all([members.all(), companies.all(), posts.all(), orders.all()]);
  return {
    members: ms.filter(needsReview).length,
    companies: cs.filter((c) => c.status === "pending").length,
    posts: ps.filter((p) => p.review === "pending" && p.status === "open").length,
    packages: os.filter((o) => o.status === "requested").length,
  };
}
