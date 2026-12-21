import { createHash, createHmac, timingSafeEqual } from "node:crypto";

/**
 * Admin sign-in.
 *
 * Credentials come from ADMIN_EMAIL / ADMIN_PASSWORD. The fallbacks below are the ones requested for this
 * project — set your own in the server environment before going live.
 * Sessions are HMAC-signed cookies (httpOnly, 7 days). The signing key is ADMIN_SESSION_SECRET. Without it the
 * key is derived from the admin credentials, so it is the same on every server instance (serverless included)
 * and changing the password signs everyone out. Nothing is written to disk.
 */

export const SESSION_COOKIE = "aa_admin";
const SESSION_DAYS = 7;

const adminEmail = () => (process.env.ADMIN_EMAIL || "admin@gmail.com").trim().toLowerCase();
const adminPassword = () => process.env.ADMIN_PASSWORD || "admin12345";

/** The built-in fallback is readable in the source code, so it must not protect a live site. */
export const usingDefaultPassword = () => !process.env.ADMIN_PASSWORD;

function secret(): string {
  const configured = process.env.ADMIN_SESSION_SECRET?.trim();
  if (configured) return configured;
  return createHash("sha256").update(`aa-admin-session|${adminEmail()}|${adminPassword()}`).digest("hex");
}

const sign = (payload: string, key: string) => createHmac("sha256", key).update(payload).digest("base64url");

function safeEqual(a: string, b: string) {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

export function checkCredentials(email: string, password: string) {
  // Compare both, always, so timing does not reveal which one was wrong
  const okEmail = safeEqual(email.trim().toLowerCase(), adminEmail());
  const okPass = safeEqual(password, adminPassword());
  return okEmail && okPass;
}

export async function createSessionToken() {
  const payload = Buffer.from(JSON.stringify({ sub: adminEmail(), exp: Date.now() + SESSION_DAYS * 864e5 })).toString("base64url");
  return `${payload}.${sign(payload, secret())}`;
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig || !safeEqual(sig, sign(payload, secret()))) return false;
  try {
    const { sub, exp } = JSON.parse(Buffer.from(payload, "base64url").toString()) as { sub: string; exp: number };
    return sub === adminEmail() && typeof exp === "number" && exp > Date.now();
  } catch {
    return false;
  }
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production" && process.env.ADMIN_INSECURE_COOKIE !== "1",
  path: "/",
  maxAge: SESSION_DAYS * 86400,
};
