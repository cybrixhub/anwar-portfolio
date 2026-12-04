import { connection } from "next/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, verifySessionToken } from "./token";

/** Data-access guard: every admin page and action calls this, the proxy is only the first line. */
export async function requireAdmin() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  // Session expiry compares against the clock, so this must run at request time, never in a prerender.
  await connection();
  if (!(await verifySessionToken(token))) redirect("/admin/login");
}
