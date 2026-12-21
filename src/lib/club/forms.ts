import "server-only";
import { employmentTypes, jobCategories } from "@/data/brokerJobs";
import type { FormOptions } from "@/lib/server/data";
import { StorageNotConfiguredError } from "@/lib/server/store";
import { brnOptions, type ActionState, type Post, type WorkEntry } from "./types";

/** Server-side reading and checking of every club form. Values are trimmed, length-capped and checked against lists. */

export type Errors = Record<string, string>;

export const str = (fd: FormData, k: string, max = 300) => String(fd.get(k) ?? "").trim().slice(0, max);
export const on = (fd: FormData, k: string) => fd.get(k) === "on";
export const list = (fd: FormData, k: string, allowed: readonly string[]) => [...new Set(fd.getAll(k).map(String))].filter((v) => allowed.includes(v));
export const splitLines = (v: string, max = 12, len = 200) =>
  v
    .split(/\r?\n/)
    .map((l) => l.trim().slice(0, len))
    .filter(Boolean)
    .slice(0, max);
export const commas = (v: string) => [...new Set(v.split(",").map((l) => l.trim().slice(0, 40)).filter(Boolean))].slice(0, 12);

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9\s\-()]{7,20}$/;
export const isEmail = (v: string) => EMAIL.test(v) && v.length <= 200;
export const isPhone = (v: string) => PHONE.test(v) && v.replace(/\D/g, "").length >= 7;
export function isLink(v: string) {
  try {
    const u = new URL(v);
    return u.protocol === "https:" && u.hostname.includes(".");
  } catch {
    return false;
  }
}
/** A real calendar date in YYYY-MM-DD form. */
export const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().startsWith(v);

export const fail = (errors: Errors, message = "Please fix the highlighted fields."): ActionState => ({ ok: false, errors, message });
export const problem = (message: string): ActionState => ({ ok: false, message });
export const done = (message: string): ActionState => ({ ok: true, message });

/** Runs a save and turns a storage failure into a message instead of a crashed page. */
export async function attempt(save: () => Promise<ActionState>): Promise<ActionState> {
  try {
    return await save();
  } catch (e) {
    // redirect() and notFound() work by throwing; let them through
    if (e && typeof e === "object" && "digest" in e && String((e as { digest: unknown }).digest).startsWith("NEXT_")) throw e;
    console.error("[club] action failed:", e);
    return problem(e instanceof StorageNotConfiguredError ? "The club's database is not connected yet. Nothing was saved." : "We couldn't save this right now. Please try again.");
  }
}

export function checkPassword(fd: FormData, errors: Errors) {
  const password = String(fd.get("password") ?? "");
  if (password.length < 10) errors.password = "Use at least 10 characters.";
  else if (password.length > 200) errors.password = "Use fewer than 200 characters.";
  else if (password !== String(fd.get("confirm") ?? "")) errors.confirm = "The passwords don't match.";
  return password;
}

export const readHistory = (fd: FormData): WorkEntry[] =>
  [0, 1, 2, 3]
    .map((i) => ({ title: str(fd, `h${i}title`, 100), company: str(fd, `h${i}company`, 100), years: str(fd, `h${i}years`, 40) }))
    .filter((h) => h.title || h.company);

type PostFields = Pick<
  Post,
  "title" | "category" | "areas" | "experience" | "type" | "package" | "brn" | "languages" | "summary" | "responsibilities" | "requirements" | "openings" | "audience"
>;

/** Reads a hiring post. Placement, review state and ownership are set by the server, never by the form. */
export function readPost(fd: FormData, options: FormOptions) {
  const errors: Errors = {};
  const openingsRaw = str(fd, "openings", 5);
  const openings = openingsRaw === "" ? null : Number(openingsRaw);
  const pick = (k: string, allowed: readonly string[]) => (allowed.includes(str(fd, k)) ? str(fd, k) : "");
  const data: PostFields = {
    title: str(fd, "title", 100),
    category: pick("category", jobCategories.map((c) => c.id)),
    areas: list(fd, "areas", [...options.areas, "Dubai-wide"]),
    experience: pick("experience", options.experienceLevels),
    type: pick("type", employmentTypes) || employmentTypes[0],
    package: str(fd, "package", 80) || "Commission-based",
    brn: pick("brn", brnOptions) || brnOptions[1],
    languages: commas(str(fd, "languages")),
    summary: str(fd, "summary", 600),
    responsibilities: splitLines(str(fd, "responsibilities", 4000)),
    requirements: splitLines(str(fd, "requirements", 4000)),
    openings,
    audience: str(fd, "audience") === "members" ? "members" : "public",
  };
  if (data.title.length < 3) errors.title = "Enter a role title.";
  if (!data.category) errors.category = "Choose a speciality.";
  if (!data.areas.length) errors.areas = "Pick at least one community.";
  if (!data.experience) errors.experience = "Choose the experience level.";
  if (data.summary.length < 40) errors.summary = "Describe the role in at least 40 characters.";
  if (openings !== null && (!Number.isInteger(openings) || openings < 1 || openings > 500)) errors.openings = "Use a whole number from 1 to 500, or leave empty.";
  return { data, errors };
}
