/** Shared form rules — the same checks run in the browser and again on the server. */

import { businessStages as defaultStages, webinarOptions } from "@/data/webinarOptions";

export type FieldErrors = Record<string, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9\s\-()]{7,20}$/;

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export type WebinarRegistration = {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  stage: string;
  webinar: string;
  consent: boolean;
};

export function readWebinarRegistration(input: Record<string, unknown>): WebinarRegistration {
  return {
    fullName: text(input.fullName),
    email: text(input.email).toLowerCase(),
    phone: text(input.phone),
    company: text(input.company),
    country: text(input.country),
    stage: text(input.stage),
    webinar: text(input.webinar),
    consent: input.consent === true || input.consent === "on" || input.consent === "true",
  };
}

export function validateWebinarRegistration(d: WebinarRegistration, businessStages: readonly string[] = defaultStages): FieldErrors {
  const e: FieldErrors = {};
  if (d.fullName.length < 2) e.fullName = "Please enter your full name.";
  else if (d.fullName.length > 100) e.fullName = "Please keep your name under 100 characters.";
  if (!EMAIL.test(d.email)) e.email = "Please enter a valid email address.";
  if (!PHONE.test(d.phone) || d.phone.replace(/\D/g, "").length < 7) e.phone = "Please enter a valid phone number, including country code.";
  if (d.company.length > 120) e.company = "Please keep the company name under 120 characters.";
  if (d.country.length < 2) e.country = "Please enter your country.";
  if (!businessStages.includes(d.stage)) e.stage = "Please choose your business stage.";
  if (!webinarOptions.some((w) => w.slug === d.webinar)) e.webinar = "Please choose a webinar.";
  if (!d.consent) e.consent = "Please confirm you agree to be contacted about this webinar.";
  return e;
}

export type Consultation = {
  name: string;
  company: string;
  stage: string;
  areas: string[];
  message: string;
};

export function readConsultation(input: Record<string, unknown>): Consultation {
  return {
    name: text(input.name),
    company: text(input.company),
    stage: text(input.stage),
    areas: Array.isArray(input.areas) ? input.areas.map(text).filter(Boolean).slice(0, 10) : [],
    message: text(input.message),
  };
}

export function validateConsultation(d: Consultation): FieldErrors {
  const e: FieldErrors = {};
  if (d.name.length < 2) e.name = "Please enter your name.";
  if (!d.stage) e.stage = "Please choose your business stage.";
  if (d.message.length < 10) e.message = "Please tell us a little more about your challenge.";
  if (d.message.length > 3000) e.message = "Please keep your message under 3,000 characters.";
  return e;
}

/* ---------- Broker careers ---------- */

const URL_RE = /^https?:\/\/[^\s.]+\.[^\s]{2,}$/i;

export type JobApplication = {
  role: string;
  fullName: string;
  email: string;
  phone: string;
  experience: string;
  brn: string;
  visa: string;
  areas: string;
  languages: string;
  profileUrl: string;
  message: string;
  consent: boolean;
};

export function readJobApplication(input: Record<string, unknown>): JobApplication {
  return {
    role: text(input.role),
    fullName: text(input.fullName),
    email: text(input.email).toLowerCase(),
    phone: text(input.phone),
    experience: text(input.experience),
    brn: text(input.brn),
    visa: text(input.visa),
    areas: text(input.areas),
    languages: text(input.languages),
    profileUrl: text(input.profileUrl),
    message: text(input.message),
    consent: input.consent === true || input.consent === "on" || input.consent === "true",
  };
}

/** Options the careers form offers; the server passes the saved ones, the browser the ones it rendered */
export type CareerOptions = { jobIds: string[]; experienceLevels: string[]; brnStatuses: string[]; visaStatuses: string[] };

export function validateJobApplication(d: JobApplication, o: CareerOptions): FieldErrors {
  const e: FieldErrors = {};
  if (d.role !== "talent-pool" && !o.jobIds.includes(d.role)) e.role = "Please choose a role.";
  if (d.fullName.length < 2) e.fullName = "Please enter your full name.";
  else if (d.fullName.length > 100) e.fullName = "Please keep your name under 100 characters.";
  if (!EMAIL.test(d.email)) e.email = "Please enter a valid email address.";
  if (!PHONE.test(d.phone) || d.phone.replace(/\D/g, "").length < 7) e.phone = "Please enter a valid phone number, including country code.";
  if (!o.experienceLevels.includes(d.experience)) e.experience = "Please choose your experience.";
  if (!o.brnStatuses.includes(d.brn)) e.brn = "Please choose your BRN status.";
  if (!o.visaStatuses.includes(d.visa)) e.visa = "Please choose your visa status.";
  if (d.areas.length > 200) e.areas = "Please keep this under 200 characters.";
  if (d.languages.length > 120) e.languages = "Please keep this under 120 characters.";
  if (d.profileUrl && !URL_RE.test(d.profileUrl)) e.profileUrl = "Please enter a full link starting with https://";
  if (d.message.length > 1500) e.message = "Please keep your message under 1,500 characters.";
  if (!d.consent) e.consent = "Please confirm you agree to be contacted about roles.";
  return e;
}

export type EmployerRequest = {
  company: string;
  contactName: string;
  email: string;
  phone: string;
  orn: string;
  roles: string;
  size: string;
  message: string;
  consent: boolean;
};

export function readEmployerRequest(input: Record<string, unknown>): EmployerRequest {
  return {
    company: text(input.company),
    contactName: text(input.contactName),
    email: text(input.email).toLowerCase(),
    phone: text(input.phone),
    orn: text(input.orn),
    roles: text(input.roles),
    size: text(input.size),
    message: text(input.message),
    consent: input.consent === true || input.consent === "on" || input.consent === "true",
  };
}

export function validateEmployerRequest(d: EmployerRequest, hiringSizes: string[]): FieldErrors {
  const e: FieldErrors = {};
  if (d.company.length < 2) e.company = "Please enter your brokerage's name.";
  if (d.contactName.length < 2) e.contactName = "Please enter your name.";
  if (!EMAIL.test(d.email)) e.email = "Please enter a valid email address.";
  if (!PHONE.test(d.phone) || d.phone.replace(/\D/g, "").length < 7) e.phone = "Please enter a valid phone number, including country code.";
  if (d.orn.length > 20) e.orn = "Please enter a valid ORN.";
  if (d.roles.length < 3) e.roles = "Please tell us which roles you're hiring for.";
  else if (d.roles.length > 300) e.roles = "Please keep this under 300 characters.";
  if (!hiringSizes.includes(d.size)) e.size = "Please choose how many brokers you need.";
  if (d.message.length > 1500) e.message = "Please keep your message under 1,500 characters.";
  if (!d.consent) e.consent = "Please confirm you agree to be contacted.";
  return e;
}
