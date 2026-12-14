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

/** One record by id. */
export async function getRecord<T extends Rec>(name: string, id: string): Promise<T | undefined> {
  if (!id) return undefined;
  if (redisEnabled()) {
    const raw = await redis<string | null>(["HGET", KEY_PREFIX + name, id]);
    return raw == null ? undefined : (JSON.parse(raw) as T);
  }
  return ((await readFile<T[]>(name)) ?? []).find((r) => r.id === id);
}

/** Insert only when the id is free. Atomic, so two requests can never both claim it. */
export async function insertRecord<T extends Rec>(name: string, record: T): Promise<boolean> {
  if (!storageWritable()) throw new StorageNotConfiguredError();
  if (redisEnabled()) return (await redis<number>(["HSETNX", KEY_PREFIX + name, record.id, JSON.stringify(record)])) === 1;
  return queued(name, async () => {
    const all = (await readFile<T[]>(name)) ?? [];
    if (all.some((r) => r.id === record.id)) return false;
    await writeFile(name, [record, ...all]);
    return true;
  });
}

/* ---------- Values that expire (sessions, one-time links, rate limits) ---------- */

type Temp = Record<string, { v: string; exp: number }>;
const TEMP = "temp";
const tempKey = (key: string) => `${KEY_PREFIX}t:${key}`;

const changeTemp = <R>(change: (all: Temp) => R): Promise<R> =>
  queued(TEMP, async () => {
    const now = Date.now();
    const all = Object.fromEntries(Object.entries((await readFile<Temp>(TEMP)) ?? {}).filter(([, x]) => x.exp > now));
    const out = change(all);
    await writeFile(TEMP, all);
    return out;
  });

export async function setTemp(key: string, value: string, seconds: number): Promise<void> {
  if (!storageWritable()) throw new StorageNotConfiguredError();
  if (redisEnabled()) await redis(["SET", tempKey(key), value, "EX", seconds]);
  else await changeTemp((all) => void (all[key] = { v: value, exp: Date.now() + seconds * 1000 }));
}

export async function getTemp(key: string): Promise<string | null> {
  if (redisEnabled()) return redis<string | null>(["GET", tempKey(key)]);
  const x = ((await readFile<Temp>(TEMP)) ?? {})[key];
  return x && x.exp > Date.now() ? x.v : null;
}

/** Reads and removes in one step, so a one-time link works once. */
export async function takeTemp(key: string): Promise<string | null> {
  if (redisEnabled()) return redis<string | null>(["GETDEL", tempKey(key)]);
  return changeTemp((all) => {
    const v = all[key]?.v ?? null;
    delete all[key];
    return v;
  });
}

/** Counts a hit and reports whether the limit for the window is exceeded. Shared by every server instance. */
export async function overLimit(key: string, max: number, seconds: number): Promise<boolean> {
  if (redisEnabled()) {
    // The window is set before counting, so a counter is never left without an expiry
    await redis(["SET", tempKey(`rl:${key}`), 0, "EX", seconds, "NX"]);
    return (await redis<number>(["INCR", tempKey(`rl:${key}`)])) > max;
  }
  if (!storageWritable()) return false;
  return changeTemp((all) => {
    const k = `rl:${key}`;
    const n = Number(all[k]?.v ?? 0) + 1;
    all[k] = { v: String(n), exp: all[k]?.exp ?? Date.now() + seconds * 1000 };
    return n > max;
  });
}

export async function clearLimit(key: string): Promise<void> {
  if (redisEnabled()) await redis(["DEL", tempKey(`rl:${key}`)]);
  else if (storageWritable()) await changeTemp((all) => void delete all[`rl:${key}`]);
}

/* ---------- Append-only log, newest first ---------- */

const LOG_MAX = 5000;

export async function appendLog(name: string, entry: unknown): Promise<void> {
  if (redisEnabled()) {
    await redis(["LPUSH", KEY_PREFIX + name, JSON.stringify(entry)]);
    await redis(["LTRIM", KEY_PREFIX + name, 0, LOG_MAX - 1]);
    return;
  }
  await queued(name, async () => writeFile(name, [entry, ...((await readFile<unknown[]>(name)) ?? [])].slice(0, LOG_MAX)));
}

export async function readLog<T>(name: string, start: number, count: number): Promise<{ items: T[]; total: number }> {
  if (redisEnabled()) {
    const [rows, total] = await Promise.all([
      redis<string[]>(["LRANGE", KEY_PREFIX + name, start, start + count - 1]),
      redis<number>(["LLEN", KEY_PREFIX + name]),
    ]);
    return { items: rows.map((r) => JSON.parse(r) as T), total };
  }
  const all = (await readFile<T[]>(name)) ?? [];
  return { items: all.slice(start, start + count), total: all.length };
}
