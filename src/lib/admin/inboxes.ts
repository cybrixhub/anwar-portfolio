import type { SubmissionType } from "@/lib/server/data";

export type InboxKey = "applications" | "employers" | "consultations" | "webinars";

type FieldDef = { key: string; label: string; kind?: "email" | "phone" | "url" | "long" | "bool" | "list" };

export type InboxDef = {
  key: InboxKey;
  type: SubmissionType;
  title: string;
  description: string;
  /** Field shown as the card's heading */
  primary: string;
  /** Short line under the heading */
  secondary: (d: Record<string, unknown>) => string;
  fields: FieldDef[];
};

const s = (v: unknown) => (typeof v === "string" ? v : "");

export const inboxes: Record<InboxKey, InboxDef> = {
  applications: {
    key: "applications",
    type: "job_application",
    title: "Job applications",
    description: "Brokers who applied from the careers page.",
    primary: "fullName",
    secondary: (d) => [s(d.roleTitle) || s(d.role), s(d.experience)].filter(Boolean).join(" · "),
    fields: [
      { key: "roleTitle", label: "Role" },
      { key: "fullName", label: "Full name" },
      { key: "email", label: "Email", kind: "email" },
      { key: "phone", label: "Phone / WhatsApp", kind: "phone" },
      { key: "experience", label: "Experience" },
      { key: "brn", label: "RERA BRN" },
      { key: "visa", label: "Visa status" },
      { key: "languages", label: "Languages" },
      { key: "areas", label: "Communities" },
      { key: "profileUrl", label: "LinkedIn / CV", kind: "url" },
      { key: "message", label: "Message", kind: "long" },
      { key: "consent", label: "Consent to share", kind: "bool" },
    ],
  },
  employers: {
    key: "employers",
    type: "broker_hiring",
    title: "Brokerage requests",
    description: "Brokerages asking for brokers to hire.",
    primary: "company",
    secondary: (d) => [s(d.contactName), s(d.size)].filter(Boolean).join(" · "),
    fields: [
      { key: "company", label: "Brokerage" },
      { key: "orn", label: "RERA ORN" },
      { key: "contactName", label: "Contact name" },
      { key: "email", label: "Email", kind: "email" },
      { key: "phone", label: "Phone", kind: "phone" },
      { key: "size", label: "Brokers needed" },
      { key: "roles", label: "Roles" },
      { key: "message", label: "Details", kind: "long" },
      { key: "consent", label: "Consent", kind: "bool" },
    ],
  },
  consultations: {
    key: "consultations",
    type: "consultation",
    title: "Consultations",
    description: "Letters sent from the contact page and home page.",
    primary: "name",
    secondary: (d) => [s(d.company), s(d.stage)].filter(Boolean).join(" · "),
    fields: [
      { key: "name", label: "Name" },
      { key: "company", label: "Company" },
      { key: "stage", label: "Business stage" },
      { key: "areas", label: "Help needed with", kind: "list" },
      { key: "message", label: "Message", kind: "long" },
    ],
  },
  webinars: {
    key: "webinars",
    type: "webinar_registration",
    title: "Webinar sign-ups",
    description: "Registrations from the webinar pages.",
    primary: "fullName",
    secondary: (d) => [s(d.webinar), s(d.company)].filter(Boolean).join(" · "),
    fields: [
      { key: "webinar", label: "Webinar" },
      { key: "fullName", label: "Full name" },
      { key: "email", label: "Email", kind: "email" },
      { key: "phone", label: "Phone", kind: "phone" },
      { key: "company", label: "Company" },
      { key: "country", label: "Country" },
      { key: "stage", label: "Business stage" },
      { key: "consent", label: "Consent", kind: "bool" },
    ],
  },
};

export const statusLabels = { new: "New", reviewed: "Reviewed", contacted: "Contacted", archived: "Archived" } as const;

export function display(v: unknown, kind?: FieldDef["kind"]): string {
  if (kind === "bool") return v === true ? "Yes" : "No";
  if (Array.isArray(v)) return v.map(String).join(", ");
  return v == null ? "" : String(v);
}
