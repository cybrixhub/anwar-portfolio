import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { dataDir } from "@/lib/server/store";

/**
 * Admin sign-in.
 *
 * Credentials come from ADMIN_EMAIL / ADMIN_PASSWORD. The fallbacks below are the ones requested for this
 * project — set your own in the server environment before going live.
 * Sessions are HMAC-signed cookies (httpOnly, 7 days). The signing key is ADMIN_SESSION_SECRET, or a random
 * key generated once and kept in the data folder.
 */

export const SESSION_COOKIE = "aa_admin";
const SESSION_DAYS = 7;

const adminEmail = () => (process.env.ADMIN_EMAIL || "admin@gmail.com").trim().toLowerCase();
const adminPassword = () => process.env.ADMIN_PASSWORD || "admin12345";

let cachedSecret: string | null = null;
async function secret(): Promise<string> {
  if (process.env.ADMIN_SESSION_SECRET) return process.env.ADMIN_SESSION_SECRET;
  if (cachedSecret) return cachedSecret;
  const file = path.join(dataDir(), ".session-secret");
  try {
    cachedSecret = (await fs.readFile(file, "utf8")).trim();
  } catch {
    cachedSecret = randomBytes(32).toString("hex");
    await fs.mkdir(dataDir(), { recursive: true });
    await fs.writeFile(file, cachedSecret, { encoding: "utf8", mode: 0o600 });
  }
  return cachedSecret;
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
  return `${payload}.${sign(payload, await secret())}`;
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig || !safeEqual(sig, sign(payload, await secret()))) return false;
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

/* Login throttle: 5 failed attempts per address per 15 minutes */
const attempts = new Map<string, { n: number; until: number }>();
export function loginBlocked(key: string) {
  const a = attempts.get(key);
  return Boolean(a && a.n >= 5 && a.until > Date.now());
}
export function noteFailure(key: string) {
  const a = attempts.get(key);
  const fresh = !a || a.until < Date.now();
  attempts.set(key, { n: fresh ? 1 : a.n + 1, until: Date.now() + 15 * 60_000 });
}
export const clearFailures = (key: string) => attempts.delete(key);
