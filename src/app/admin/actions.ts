"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { refresh, updateTag } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";
import { SESSION_COOKIE, checkCredentials, createSessionToken, sessionCookieOptions } from "@/lib/admin/token";
import {
  readContent,
  readFormOptions,
  saveContent,
  saveFormOptions,
  saveJobs,
  updateSubmissions,
  type Faq,
  type FormOptions,
  type Job,
  type SubmissionStatus,
} from "@/lib/server/data";
import type { ActionState } from "@/lib/club/types";
import { StorageNotConfiguredError, clearLimit, overLimit } from "@/lib/server/store";

export type { ActionState } from "@/lib/club/types";

const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const lines = (v: string) =>
  v
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

/** Runs a save; returns an error state instead of crashing the page when storage is unavailable. */
async function persist(save: () => Promise<unknown>): Promise<ActionState | null> {
  try {
    await save();
    return null;
  } catch (e) {
    console.error("[admin] save failed:", e);
    return { ok: false, message: e instanceof StorageNotConfiguredError ? e.message : "Could not save right now. Please try again." };
  }
}

/* ---------- Auth ---------- */

export async function login(_: ActionState, fd: FormData): Promise<ActionState> {
  const h = await headers();
  const key = `admin:${(h.get("x-forwarded-for") ?? "").split(",")[0].trim() || "local"}`;
  if (await overLimit(key, 6, 900)) return { ok: false, message: "Too many attempts. Please wait 15 minutes and try again." };
  if (!checkCredentials(str(fd, "email"), String(fd.get("password") ?? ""))) {
    return { ok: false, message: "Email or password is incorrect." };
  }
  await clearLimit(key);
  (await cookies()).set(SESSION_COOKIE, await createSessionToken(), sessionCookieOptions);
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/login");
}

/* ---------- Jobs ---------- */

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60) || "role";

export async function saveJob(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const errors: Record<string, string> = {};
  const title = str(fd, "title");
  const summary = str(fd, "summary");
  const openingsRaw = str(fd, "openings");
  const openings = openingsRaw === "" ? null : Number(openingsRaw);
  const areas = fd.getAll("areas").map(String).filter(Boolean);
  if (title.length < 3) errors.title = "Enter a role title.";
  if (!str(fd, "category")) errors.category = "Choose a speciality.";
  if (!areas.length) errors.areas = "Pick at least one community.";
  if (!str(fd, "experience")) errors.experience = "Choose the experience level.";
  if (summary.length < 20) errors.summary = "Write a short summary (20+ characters).";
  if (openings !== null && (!Number.isInteger(openings) || openings < 1 || openings > 500)) errors.openings = "Use a whole number from 1 to 500, or leave empty.";
  if (Object.keys(errors).length) return { ok: false, errors, message: "Please fix the highlighted fields." };

  const existingId = str(fd, "id");
  let savedId = existingId;
  const failed = await persist(() => saveJobs((jobs) => {
    const job: Job = {
      id: existingId || "",
      title,
      category: str(fd, "category"),
      areas,
      experience: str(fd, "experience"),
      type: (str(fd, "type") || "Full-time") as Job["type"],
      package: str(fd, "package") || "Commission-based",
      brn: (str(fd, "brn") || "BRN or in training") as Job["brn"],
      languages: str(fd, "languages")
        .split(",")
        .map((l) => l.trim())
        .filter(Boolean),
      summary,
      responsibilities: lines(str(fd, "responsibilities")),
      requirements: lines(str(fd, "requirements")),
      openings,
      status: str(fd, "status") === "closed" ? "closed" : "open",
      updatedAt: new Date().toISOString(),
    };
    if (existingId) return jobs.map((j) => (j.id === existingId ? job : j));
    let id = slugify(title);
    for (let n = 2; jobs.some((j) => j.id === id); n++) id = `${slugify(title)}-${n}`;
    job.id = savedId = id;
    return [job, ...jobs];
  }));
  if (failed) return failed;
  updateTag("jobs");
  if (!existingId) redirect(`/admin/jobs/${savedId}?saved=1`);
  return { ok: true, message: "Role saved. The careers page is updated." };
}

export async function setJobStatus(fd: FormData) {
  await requireAdmin();
  const id = str(fd, "id");
  const status = str(fd, "status") === "closed" ? "closed" : "open";
  await saveJobs((jobs) => jobs.map((j) => (j.id === id ? { ...j, status, updatedAt: new Date().toISOString() } : j)));
  refresh();
  updateTag("jobs");
}

export async function deleteJob(fd: FormData) {
  await requireAdmin();
  const id = str(fd, "id");
  await saveJobs((jobs) => jobs.filter((j) => j.id !== id));
  updateTag("jobs");
  redirect("/admin/jobs");
}

/* ---------- Submissions ---------- */

const statuses: SubmissionStatus[] = ["new", "reviewed", "contacted", "archived"];

export async function updateSubmission(fd: FormData) {
  await requireAdmin();
  const id = str(fd, "id");
  const status = str(fd, "status") as SubmissionStatus;
  const note = str(fd, "note").slice(0, 2000);
  await updateSubmissions((all) => all.map((s) => (s.id === id ? { ...s, status: statuses.includes(status) ? status : s.status, note } : s)));
  refresh();
}

export async function deleteSubmission(fd: FormData) {
  await requireAdmin();
  const id = str(fd, "id");
  await updateSubmissions((all) => all.filter((s) => s.id !== id));
  refresh();
}

/* ---------- Content ---------- */

export async function saveSiteContent(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const current = await readContent();
  const errors: Record<string, string> = {};
  const email = str(fd, "email");
  const bookingUrl = str(fd, "bookingUrl");
  const whatsapp = str(fd, "whatsapp").replace(/[^\d]/g, "");
  if (str(fd, "tagline").length < 3) errors.tagline = "Enter a tagline.";
  if (str(fd, "clubLine1").length < 2) errors.clubLine1 = "Enter the first title line.";
  if (str(fd, "line1").length < 2) errors.line1 = "Enter the first title line.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Enter a valid email or leave empty.";
  if (bookingUrl && !/^https:\/\/\S+\.\S+/.test(bookingUrl)) errors.bookingUrl = "Use a full https:// link or leave empty.";
  if (Object.keys(errors).length) return { ok: false, errors, message: "Please fix the highlighted fields." };
  const failed = await persist(() => saveContent({
    ...current,
    tagline: str(fd, "tagline"),
    hero: { eyebrow: str(fd, "eyebrow"), line1: str(fd, "line1"), line2: str(fd, "line2"), intro: str(fd, "intro") },
    club: { line1: str(fd, "clubLine1"), line2: str(fd, "clubLine2"), intro: str(fd, "clubIntro") },
    careersIntro: str(fd, "careersIntro"),
    contact: { email, phone: str(fd, "phone"), whatsapp, bookingUrl },
  }));
  if (failed) return failed;
  updateTag("content");
  return { ok: true, message: "Content saved. The site is updated." };
}

function parseFaqs(raw: string): Faq[] {
  try {
    const v = JSON.parse(raw) as unknown;
    if (!Array.isArray(v)) return [];
    return v
      .map((f) => ({ q: String((f as Faq).q ?? "").trim(), a: String((f as Faq).a ?? "").trim() }))
      .filter((f) => f.q && f.a)
      .slice(0, 60);
  } catch {
    return [];
  }
}

export async function saveFaqs(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const current = await readContent();
  const faqs = parseFaqs(str(fd, "faqs"));
  const careerFaqs = parseFaqs(str(fd, "careerFaqs"));
  const clubFaqs = parseFaqs(str(fd, "clubFaqs"));
  if (!faqs.length || !careerFaqs.length || !clubFaqs.length) return { ok: false, message: "Each list needs at least one question with an answer." };
  const failed = await persist(() => saveContent({ ...current, faqs, careerFaqs, clubFaqs }));
  if (failed) return failed;
  updateTag("content");
  return { ok: true, message: "FAQs saved." };
}

const optionKeys: (keyof FormOptions)[] = ["businessStages", "consultationStages", "experienceLevels", "brnStatuses", "visaStatuses", "hiringSizes", "areas"];

export async function saveOptions(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const current = await readFormOptions();
  const next = { ...current };
  const errors: Record<string, string> = {};
  for (const k of optionKeys) {
    const list = [...new Set(lines(str(fd, k)).map((l) => l.slice(0, 80)))].slice(0, 40);
    if (!list.length) errors[k] = "Add at least one option.";
    next[k] = list;
  }
  if (Object.keys(errors).length) return { ok: false, errors, message: "Every list needs at least one option." };
  const failed = await persist(() => saveFormOptions(next));
  if (failed) return failed;
  updateTag("form-options");
  return { ok: true, message: "Form options saved." };
}
