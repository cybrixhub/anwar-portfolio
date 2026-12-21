import "server-only";
import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

/** scrypt with a random salt per password. Parameters are stored with the hash so they can be raised later. */
const N = 2 ** 16;
const R = 8;
const P = 1;
const KEY = 64;

const derive = (password: string, salt: Buffer, n: number, r: number, p: number) =>
  new Promise<Buffer>((resolve, reject) =>
    scrypt(password.normalize("NFKC"), salt, KEY, { N: n, r, p, maxmem: 256 * n * r }, (e, k) => (e ? reject(e) : resolve(k))),
  );

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const key = await derive(password, salt, N, R, P);
  return ["scrypt", N, R, P, salt.toString("base64url"), key.toString("base64url")].join("$");
}

/** Same cost whether or not the account exists, so timing does not reveal who is registered. */
const DECOY = ["scrypt", N, R, P, Buffer.alloc(16, 1).toString("base64url"), Buffer.alloc(KEY, 1).toString("base64url")].join("$");

export async function verifyPassword(password: string, stored: string | undefined) {
  const [, n, r, p, salt, key] = (stored ?? DECOY).split("$");
  const got = await derive(password, Buffer.from(salt, "base64url"), Number(n), Number(r), Number(p));
  const want = Buffer.from(key, "base64url");
  return got.length === want.length && timingSafeEqual(got, want) && Boolean(stored);
}
