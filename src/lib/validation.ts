/** Shared form rules — the same checks run in the browser and again on the server. */

import { businessStages, webinarOptions } from "@/data/webinarOptions";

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

export function validateWebinarRegistration(d: WebinarRegistration): FieldErrors {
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
