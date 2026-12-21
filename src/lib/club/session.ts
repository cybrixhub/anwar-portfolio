import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cache } from "react";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getTemp, setTemp, takeTemp } from "@/lib/server/store";
import { accounts, companies, members } from "./db";
import type { Account, Company, Member, Role } from "./types";

/**
 * Member and company sessions: a random token in an httpOnly cookie, its SHA-256 in storage. Nothing about the
 * person is in the cookie, and a session can be revoked at once. Separate from the admin session.
 */
const COOKIE = "bc_session";
const DAYS = 14;

const digest = (t: string) => createHash("sha256").update(t).digest("hex");

export async function startSession(account: Account) {
  const token = randomBytes(32).toString("base64url");
  await setTemp(`s:${digest(token)}`, `${account.id}|${account.sessionVersion}`, DAYS * 86400);
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production" && process.env.ADMIN_INSECURE_COOKIE !== "1",
    path: "/",
    maxAge: DAYS * 86400,
  });
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await takeTemp(`s:${digest(token)}`);
  jar.delete(COOKIE);
}

export const currentAccount = cache(async (): Promise<Account | null> => {
  const token = (await cookies()).get(COOKIE)?.value;
  await connection();
  if (!token) return null;
  const [id, version] = ((await getTemp(`s:${digest(token)}`)) ?? "").split("|");
  const account = id ? await accounts.get(id) : undefined;
  return account && String(account.sessionVersion) === version ? account : null;
});

export const homeFor = (role: Role) => (role === "member" ? "/brokers-club/dashboard" : "/brokers-club/company");

/** Where to go after signing in: the requested page when it is inside the account's own area, else its overview. */
export const landing = (role: Role, next: string) => (next.startsWith(`${homeFor(role)}/`) && /^[\w\-/]+$/.test(next) ? next : homeFor(role));

/** Signed-in member of any status. Pages and actions decide separately what a pending member may do. */
export async function requireMember(): Promise<Member> {
  const account = await currentAccount();
  if (!account) redirect("/brokers-club/login");
  if (account.role !== "member") redirect("/brokers-club/company");
  const m = await members.get(account.id);
  if (!m) redirect("/brokers-club/login");
  return m;
}

export async function requireCompany(): Promise<Company> {
  const account = await currentAccount();
  if (!account) redirect("/brokers-club/login");
  if (account.role !== "company") redirect("/brokers-club/dashboard");
  const c = await companies.get(account.id);
  if (!c) redirect("/brokers-club/login");
  return c;
}

export async function clientKey() {
  return ((await headers()).get("x-forwarded-for") ?? "").split(",")[0].trim() || "local";
}

/* ---------- One-time password links, created by an admin ---------- */

export async function createResetToken(accountId: string) {
  const token = randomBytes(32).toString("base64url");
  await setTemp(`r:${digest(token)}`, accountId, 86400);
  return token;
}
export const peekResetToken = (token: string) => getTemp(`r:${digest(token)}`);
export const takeResetToken = (token: string) => takeTemp(`r:${digest(token)}`);
