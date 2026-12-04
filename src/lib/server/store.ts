import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Storage for the admin panel and the public forms. Two backends, same API:
 *
 * 1. Redis over HTTPS (Upstash — "Upstash for Redis" in the Vercel Marketplace). Used when KV_REST_API_URL +
 *    KV_REST_API_TOKEN (or UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN) are set. Required on Vercel and
 *    other serverless hosts, whose file system is read-only.
 * 2. JSON files in DATA_DIR (default <project>/.data, git-ignored) for `next start` on a server with a disk.
 *
 * "Docs" (content, form options, jobs) are whole JSON values. "Collections" (submissions) are records keyed by
 * id, so two visitors submitting at the same moment never overwrite each other.
 */

/* ---------- Backend selection ---------- */

const redisUrl = () => (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "").replace(/\/$/, "");
const redisToken = () => process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";
const redisEnabled = () => Boolean(redisUrl() && redisToken());

/** False on serverless hosting with no database connected: reads fall back to the defaults, saves cannot work. */
export const storageWritable = () => redisEnabled() || !process.env.VERCEL;

export class StorageNotConfiguredError extends Error {
  constructor() {
    super("No database is connected. On Vercel, add Upstash for Redis to this project (see .env.example).");
    this.name = "StorageNotConfiguredError";
  }
}

/* ---------- Redis (Upstash REST) ---------- */

const KEY_PREFIX = "aa:";

async function redis<T>(command: (string | number)[]): Promise<T> {
  const res = await fetch(redisUrl(), {
    method: "POST",
    headers: { Authorization: `Bearer ${redisToken()}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  const body = (await res.json().catch(() => ({}))) as { result?: T; error?: string };
  if (!res.ok || body.error) throw new Error(`Redis ${String(command[0])} failed: ${body.error ?? res.status}`);
  return body.result as T;
}

/* ---------- Files ---------- */

const dataDir = () => process.env.DATA_DIR || path.join(process.cwd(), ".data");
const fileOf = (name: string) => path.join(dataDir(), `${name}.json`);

async function readFile<T>(name: string): Promise<T | undefined> {
  try {
    return JSON.parse(await fs.readFile(fileOf(name), "utf8")) as T;
  } catch (e) {
    const code = (e as NodeJS.ErrnoException).code;
    if (code === "ENOENT" || code === "ENOTDIR") return undefined;
    throw e;
  }
}

async function writeFile(name: string, value: unknown) {
  if (!storageWritable()) throw new StorageNotConfiguredError();
  await fs.mkdir(dataDir(), { recursive: true });
  const file = fileOf(name);
  const tmp = `${file}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(value, null, 2), "utf8");
  await fs.rename(tmp, file);
}

/* Writes are serialised per name within this process. */
const queues = new Map<string, Promise<unknown>>();
function queued<T>(name: string, task: () => Promise<T>): Promise<T> {
  const run = (queues.get(name) ?? Promise.resolve()).catch(() => undefined).then(task);
  queues.set(name, run);
  return run;
}

/* ---------- Docs ---------- */

export async function readJson<T>(name: string, seed: () => T): Promise<T> {
  if (redisEnabled()) {
    const raw = await redis<string | null>(["GET", KEY_PREFIX + name]);
    return raw == null ? seed() : (JSON.parse(raw) as T);
  }
  return (await readFile<T>(name)) ?? seed();
}

/** Read-modify-write of one doc. */
export function updateJson<T>(name: string, seed: () => T, change: (current: T) => T | Promise<T>): Promise<T> {
  return queued(name, async () => {
    if (!storageWritable()) throw new StorageNotConfiguredError();
    const next = await change(await readJson(name, seed));
    if (redisEnabled()) await redis(["SET", KEY_PREFIX + name, JSON.stringify(next)]);
    else await writeFile(name, next);
    return next;
  });
}

/* ---------- Collections (records with an id) ---------- */

type Rec = { id: string };

export async function readCollection<T extends Rec>(name: string): Promise<T[]> {
  if (redisEnabled()) {
    const flat = await redis<string[]>(["HGETALL", KEY_PREFIX + name]);
    const out: T[] = [];
    for (let i = 1; i < flat.length; i += 2) out.push(JSON.parse(flat[i]) as T);
    return out;
  }
  return (await readFile<T[]>(name)) ?? [];
}

/** Insert or replace records. */
export function putRecords<T extends Rec>(name: string, records: T[]): Promise<void> {
  if (!records.length) return Promise.resolve();
  if (!storageWritable()) return Promise.reject(new StorageNotConfiguredError());
  if (redisEnabled()) return redis(["HSET", KEY_PREFIX + name, ...records.flatMap((r) => [r.id, JSON.stringify(r)])]).then(() => undefined);
  return queued(name, async () => {
    const all = (await readFile<T[]>(name)) ?? [];
    const byId = new Map(records.map((r) => [r.id, r]));
    const kept = all.map((r) => byId.get(r.id) ?? r);
    const added = records.filter((r) => !all.some((a) => a.id === r.id));
    await writeFile(name, [...added, ...kept]);
  });
}

export function deleteRecords(name: string, ids: string[]): Promise<void> {
  if (!ids.length) return Promise.resolve();
  if (!storageWritable()) return Promise.reject(new StorageNotConfiguredError());
  if (redisEnabled()) return redis(["HDEL", KEY_PREFIX + name, ...ids]).then(() => undefined);
  return queued(name, async () => {
    const all = (await readFile<Rec[]>(name)) ?? [];
    await writeFile(name, all.filter((r) => !ids.includes(r.id)));
  });
}
