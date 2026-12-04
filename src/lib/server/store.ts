import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Tiny JSON file store used by the admin panel and the public forms.
 *
 * Files live in DATA_DIR (default: <project>/.data, git-ignored). This works on any server that runs
 * `next start` with a writable disk (VPS, Docker with a volume, Render/Railway disk …). Read-only or
 * serverless hosting cannot write files: there, form submissions fail honestly instead of claiming success.
 * Writes are serialised per file and replace the file atomically, so a crash never leaves half a file.
 */

export const dataDir = () => process.env.DATA_DIR || path.join(process.cwd(), ".data");
const fileOf = (name: string) => path.join(dataDir(), `${name}.json`);
const queues = new Map<string, Promise<unknown>>();

export async function readJson<T>(name: string, seed: () => T): Promise<T> {
  try {
    return JSON.parse(await fs.readFile(fileOf(name), "utf8")) as T;
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return seed();
    throw e;
  }
}

async function writeAtomic(name: string, value: unknown) {
  await fs.mkdir(dataDir(), { recursive: true });
  const file = fileOf(name);
  const tmp = `${file}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(value, null, 2), "utf8");
  await fs.rename(tmp, file);
}

/** Read-modify-write under a per-file queue. */
export function updateJson<T>(name: string, seed: () => T, change: (current: T) => T | Promise<T>): Promise<T> {
  const run = (queues.get(name) ?? Promise.resolve())
    .catch(() => undefined)
    .then(async () => {
      const next = await change(await readJson(name, seed));
      await writeAtomic(name, next);
      return next;
    });
  queues.set(name, run);
  return run;
}
