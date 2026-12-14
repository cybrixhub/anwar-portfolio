import "server-only";
import { randomBytes, randomUUID } from "node:crypto";
import { cacheTag } from "next/cache";
import { usingDefaultPassword } from "@/lib/admin/token";
import { readJobs, type Job } from "@/lib/server/data";
import {
  appendLog,
  deleteRecords,
  getRecord,
  insertRecord,
  putRecords,
  readCollection,
  readJson,
  readLog,
  storageWritable,
  updateJson,
} from "@/lib/server/store";
import { defaultSettings, type Account, type Application, type AuditEntry, type ClubSettings, type Company, type Invitation, type Member, type Order, type Post } from "./types";

/**
 * Storage for the club. Each entity is its own collection (a Redis hash: id → JSON record), so concurrent
 * writers never overwrite each other's records. See docs/BROKERS_CLUB.md for the schema.
 */

function collection<T extends { id: string }>(name: string) {
  return {
    get: (id: string) => getRecord<T>(name, id),
    all: () => readCollection<T>(name),
    insert: (r: T) => insertRecord<T>(name, r),
    put: (...r: T[]) => putRecords<T>(name, r),
    remove: (...ids: string[]) => deleteRecords(name, ids),
  };
}

export const accounts = collection<Account>("club-accounts");
/** Email → account id. Claimed atomically, which is what keeps emails unique. */
export const emails = collection<{ id: string; accountId: string }>("club-emails");
export const members = collection<Member>("club-members");
export const companies = collection<Company>("club-companies");
export const posts = collection<Post>("club-posts");
export const applications = collection<Application>("club-applications");
export const invitations = collection<Invitation>("club-invitations");
export const orders = collection<Order>("club-orders");

export const newId = () => randomUUID();
export const newRef = () => randomBytes(9).toString("base64url");
export const now = () => new Date().toISOString();

export const byNewest = <T extends { createdAt: string }>(list: T[]) => [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

/* ---------- Settings ---------- */

export async function readSettings(): Promise<ClubSettings> {
  const d = defaultSettings();
  const s = await readJson<Partial<ClubSettings>>("club-settings", () => ({}));
  return { ...d, ...s, products: d.products.map((p) => ({ ...p, ...s.products?.find((x) => x.id === p.id) })) };
}
export const saveSettings = (next: ClubSettings) => updateJson<Partial<ClubSettings>>("club-settings", () => ({}), () => next);

export async function getSettings() {
  "use cache";
  cacheTag("club-settings");
  return readSettings();
}

/**
 * The club holds private broker data, so it stays closed on a hosted site until the admin password is set:
 * the built-in default is visible in the source code.
 */
export const clubLocked = () => Boolean(process.env.VERCEL) && usingDefaultPassword();
export const clubOpen = () => storageWritable() && !clubLocked();

/* ---------- Opportunities: roles curated by the club + posts from approved companies ---------- */

/** What a job card needs. Contains nothing about the company beyond its name. */
export type Opportunity = Job & { companyId: string | null; companyName: string; featured: boolean; membersOnly: boolean };

const until = (iso: string | null) => Boolean(iso && iso > now());

export const postLive = (p: Post, c: Company | undefined) => p.status === "open" && p.review === "approved" && c?.status === "approved";

function fromPost(p: Post, c: Company): Opportunity {
  return {
    id: p.id,
    title: p.title,
    category: p.category,
    areas: p.areas,
    experience: p.experience,
    type: p.type as Job["type"],
    package: p.package,
    brn: p.brn as Job["brn"],
    languages: p.languages,
    summary: p.summary,
    responsibilities: p.responsibilities,
    requirements: p.requirements,
    openings: p.openings,
    status: p.status,
    updatedAt: p.updatedAt,
    companyId: c.id,
    companyName: c.name,
    featured: until(p.featuredUntil) || until(c.featuredUntil),
    membersOnly: p.audience === "members",
  };
}
const curated = (j: Job): Opportunity => ({ ...j, companyId: null, companyName: "", featured: false, membersOnly: false });

/** Everything an approved member can see. */
export async function listOpportunities(): Promise<Opportunity[]> {
  const [jobs, allPosts, allCompanies] = await Promise.all([readJobs(), posts.all(), companies.all()]);
  const byId = new Map(allCompanies.map((c) => [c.id, c]));
  const live = byNewest(allPosts)
    .filter((p) => postLive(p, byId.get(p.companyId)))
    .map((p) => fromPost(p, byId.get(p.companyId)!));
  return [...live.filter((o) => o.featured), ...live.filter((o) => !o.featured), ...jobs.filter((j) => j.status === "open").map(curated)];
}

/** Website list: members-only posts never leave the server. */
export async function getPublicOpportunities() {
  "use cache";
  cacheTag("jobs");
  return (await listOpportunities()).filter((o) => !o.membersOnly).map((o) => ({ ...o, companyId: o.companyId && "club" }));
}

/* ---------- Activity log ---------- */

/** Records who did what. A logging problem must not undo the action itself, so it is reported, not thrown. */
export async function audit(actor: string, action: string, target: string, detail = "") {
  try {
    await appendLog("club-audit", { id: newId(), at: now(), actor, action, target, detail } satisfies AuditEntry);
  } catch (e) {
    console.error("[club] audit entry could not be written:", action, e);
  }
}
export const readAudit = (start: number, count: number) => readLog<AuditEntry>("club-audit", start, count);

/* ---------- Removal ---------- */

export async function eraseMember(m: Member) {
  const [apps, invs] = await Promise.all([applications.all(), invitations.all()]);
  await applications.remove(...apps.filter((a) => a.memberId === m.id).map((a) => a.id));
  await invitations.remove(...invs.filter((i) => i.memberId === m.id).map((i) => i.id));
  await members.remove(m.id);
  await emails.remove(m.email);
  await accounts.remove(m.id);
}

export async function eraseCompany(c: Company) {
  const [ps, apps, invs, os] = await Promise.all([posts.all(), applications.all(), invitations.all(), orders.all()]);
  await posts.remove(...ps.filter((p) => p.companyId === c.id).map((p) => p.id));
  await applications.remove(...apps.filter((a) => a.companyId === c.id).map((a) => a.id));
  await invitations.remove(...invs.filter((i) => i.companyId === c.id).map((i) => i.id));
  await orders.remove(...os.filter((o) => o.companyId === c.id).map((o) => o.id));
  await companies.remove(c.id);
  await emails.remove(c.email);
  await accounts.remove(c.id);
}
