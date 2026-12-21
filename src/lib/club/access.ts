import type { Application, Company, Invitation, Member, WorkEntry } from "./types";

/**
 * Privacy rules. Pages never hand a Member record to anyone but its owner and the admin: companies and the
 * public get one of the views below, built field by field, so a new private field stays private by default.
 */

/** The badge needs an admin's approval and a licence that has not expired. */
export const isVerified = (m: Member) => m.verification.status === "verified" && m.verification.licenceExpiry >= new Date().toISOString().slice(0, 10);

export type ProfileView = {
  ref: string;
  anonymous: boolean;
  name: string;
  verified: boolean;
  founding: boolean;
  headline: string;
  bio: string;
  experience: string;
  brokerage: string;
  languages: string[];
  areas: string[];
  specialties: string[];
  salesRecord: string;
  awards: string[];
  history: WorkEntry[];
};

const full = (m: Member): ProfileView => ({
  ref: m.ref,
  anonymous: false,
  name: m.fullName,
  verified: isVerified(m),
  founding: m.founding,
  headline: m.headline,
  bio: m.bio,
  experience: m.experience,
  brokerage: m.brokerage,
  languages: m.languages,
  areas: m.areas,
  specialties: m.specialties,
  salesRecord: m.salesRecord,
  awards: m.awards,
  history: m.history,
});

/** Only what cannot single a person out: experience band and specialties. */
const anonymous = (m: Member): ProfileView => ({
  ref: m.ref,
  anonymous: true,
  name: "Discreet member",
  verified: isVerified(m),
  founding: false,
  headline: "",
  bio: "",
  experience: m.experience,
  brokerage: "",
  languages: [],
  areas: [],
  specialties: m.specialties,
  salesRecord: "",
  awards: [],
  history: [],
});

/** Showcase page. Anything but an approved, verified, public profile does not exist for visitors. */
export const publicView = (m: Member | undefined): ProfileView | null =>
  m && m.status === "approved" && m.visibility === "public" && isVerified(m) ? full(m) : null;

/** What an approved company finds in broker discovery, or null when it must not see the member at all. */
export function discoveryView(m: Member, c: Company): ProfileView | null {
  if (c.status !== "approved" || m.status !== "approved" || !isVerified(m) || m.blockedCompanies.includes(c.id)) return null;
  if (m.visibility === "discreet") return m.discreetReach ? anonymous(m) : null;
  return full(m);
}

export type SharedView = ProfileView & { contact: { email: string; phone: string } | null };

/** Applying shares the profile and contact details with that one company, until the member withdraws. */
export function applicantView(m: Member | undefined, a: Application): SharedView | null {
  if (!m) return null;
  if (a.status === "withdrawn" || m.status !== "approved") return { ...anonymous(m), ref: "", name: "Details no longer shared", specialties: [], experience: "", contact: null };
  return { ...full(m), ref: "", contact: { email: m.email, phone: m.phone } };
}

/** Contact details, and a discreet member's identity, appear only after the member accepts. */
export function inviteeView(m: Member | undefined, i: Invitation): SharedView | null {
  if (!m) return null;
  if (i.status === "accepted" && m.status === "approved") return { ...full(m), ref: "", contact: { email: m.email, phone: m.phone } };
  return { ...(i.anonymous || m.visibility === "discreet" ? anonymous(m) : full(m)), ref: "", contact: null };
}

/** Company details a member sees with an invitation. */
export const companyView = (c: Company | undefined) =>
  c ? { name: c.name, orn: c.orn, location: c.location, website: c.website, about: c.about, size: c.size, contactName: c.contactName } : null;
