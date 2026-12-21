import { randomUUID } from "node:crypto";
import { cacheTag } from "next/cache";
import { careerFaqs, brokerJobs, brnStatuses, dubaiAreas, experienceLevels, hiringSizes, visaStatuses, type BrokerJob } from "@/data/brokerJobs";
import { clubFaqs } from "@/data/club";
import { faqs } from "@/data/content";
import { businessStages } from "@/data/webinarOptions";
import { site } from "@/lib/site";
import { deleteRecords, putRecords, readCollection, readJson, updateJson } from "./store";

/* ---------- Types ---------- */

export type Faq = { q: string; a: string };

export type SiteContent = {
  tagline: string;
  contact: { email: string; phone: string; whatsapp: string; bookingUrl: string };
  /** Home page hero */
  hero: { eyebrow: string; line1: string; line2: string; intro: string };
  /** The Brokers Club landing hero */
  club: { line1: string; line2: string; intro: string };
  careersIntro: string;
  faqs: Faq[];
  careerFaqs: Faq[];
  clubFaqs: Faq[];
};

export type FormOptions = {
  businessStages: string[];
  consultationStages: string[];
  experienceLevels: string[];
  brnStatuses: string[];
  visaStatuses: string[];
  hiringSizes: string[];
  areas: string[];
};

export type Job = Omit<BrokerJob, "experience"> & {
  experience: string;
  /** How many people the brokerage needs; null when not stated */
  openings: number | null;
  status: "open" | "closed";
  updatedAt: string;
};

export type SubmissionType = "job_application" | "broker_hiring" | "consultation" | "webinar_registration";
export type SubmissionStatus = "new" | "reviewed" | "contacted" | "archived";
export type Submission = {
  id: string;
  type: SubmissionType;
  data: Record<string, unknown>;
  status: SubmissionStatus;
  note: string;
  createdAt: string;
};

/* ---------- Defaults (the site as it shipped) ---------- */

export const defaultContent = (): SiteContent => ({
  tagline: site.tagline,
  contact: { ...site.contact },
  hero: {
    eyebrow: "Real estate · Business setup · Dubai",
    line1: "Real Estate",
    line2: "Business Consultant",
    intro:
      "From real estate and company formation to office setup, marketing, recruitment and sales — get the specialists you need, with one dedicated point of contact coordinating their work.",
  },
  club: {
    line1: "A private club for",
    line2: "verified UAE brokers.",
    intro:
      "Every broker registration is checked by a person. Roles come from approved companies. With Discreet Mode, you can hear about your next move without your current employer knowing.",
  },
  careersIntro:
    "Off-plan, secondary, leasing, commercial and prime roles with RERA-registered brokerages — matched through Abdullah's network of more than 500 real estate companies. Browse the roles, check your BRN path and apply in minutes.",
  faqs: faqs.map((f) => ({ q: f.q, a: f.a })),
  careerFaqs: careerFaqs.map((f) => ({ ...f })),
  clubFaqs: clubFaqs.map((f) => ({ ...f })),
});

export const defaultFormOptions = (): FormOptions => ({
  businessStages: [...businessStages],
  consultationStages: ["planning to start", "recently launched", "operating and ready to grow", "exploring Dubai from abroad"],
  experienceLevels: [...experienceLevels],
  brnStatuses: [...brnStatuses],
  visaStatuses: [...visaStatuses],
  hiringSizes: [...hiringSizes],
  areas: dubaiAreas.filter((a) => a !== "Dubai-wide"),
});

const seedJobs = (): Job[] =>
  brokerJobs.map((j) => ({ ...j, openings: null, status: "open", updatedAt: "2026-12-04T00:00:00.000Z" }));

/* ---------- Raw reads (always fresh; admin + form handlers) ---------- */

export async function readContent(): Promise<SiteContent> {
  const d = defaultContent();
  const s = await readJson<Partial<SiteContent>>("content", () => ({}));
  return { ...d, ...s, contact: { ...d.contact, ...s.contact }, hero: { ...d.hero, ...s.hero }, club: { ...d.club, ...s.club } };
}

export async function readFormOptions(): Promise<FormOptions> {
  return { ...defaultFormOptions(), ...(await readJson<Partial<FormOptions>>("form-options", () => ({}))) };
}

export const readJobs = () => readJson<Job[]>("jobs", seedJobs);
/** Newest first */
export const readSubmissions = async () =>
  (await readCollection<Submission>("submissions")).sort((a, b) => b.createdAt.localeCompare(a.createdAt));

/* ---------- Cached reads for public pages (refreshed by updateTag from admin actions) ---------- */

export async function getContent() {
  "use cache";
  cacheTag("content");
  return readContent();
}

export async function getFormOptions() {
  "use cache";
  cacheTag("form-options");
  return readFormOptions();
}

export async function getOpenJobs() {
  "use cache";
  cacheTag("jobs");
  return (await readJobs()).filter((j) => j.status === "open");
}

/* ---------- Writes ---------- */

export const saveContent = (next: SiteContent) => updateJson<SiteContent>("content", defaultContent, () => next);
export const saveFormOptions = (next: FormOptions) => updateJson<FormOptions>("form-options", defaultFormOptions, () => next);
export const saveJobs = (change: (jobs: Job[]) => Job[]) => updateJson<Job[]>("jobs", seedJobs, change);

export async function addSubmission(type: SubmissionType, data: Record<string, unknown>) {
  const record: Submission = { id: randomUUID(), type, data, status: "new", note: "", createdAt: new Date().toISOString() };
  await putRecords("submissions", [record]);
  return record;
}

/** Apply a change to the list; only the records that changed (or were removed) are written. */
export async function updateSubmissions(change: (all: Submission[]) => Submission[]) {
  const before = await readSubmissions();
  const after = change(before);
  const old = new Map(before.map((s) => [s.id, JSON.stringify(s)]));
  const keep = new Set(after.map((s) => s.id));
  await putRecords("submissions", after.filter((s) => old.get(s.id) !== JSON.stringify(s)));
  await deleteRecords(
    "submissions",
    before.filter((s) => !keep.has(s.id)).map((s) => s.id),
  );
}
