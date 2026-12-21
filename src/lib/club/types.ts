/** Shared types and labels for The Brokers Club. Safe to import in the browser: no secrets, no storage access. */

export type ReviewStatus = "pending" | "approved" | "rejected" | "suspended";
export type VerificationStatus = "none" | "submitted" | "verified" | "rejected";
/** public: showcase page anyone can open. club: approved companies only. discreet: hidden everywhere. */
export type Visibility = "public" | "club" | "discreet";
export type Role = "member" | "company";

/** Sign-in record. Kept apart from profiles so listing members never loads password hashes. */
export type Account = {
  id: string;
  role: Role;
  email: string;
  passwordHash: string;
  /** Raised on password change or suspension: every older session stops working */
  sessionVersion: number;
  createdAt: string;
};

export type WorkEntry = { title: string; company: string; years: string };

export type Verification = {
  status: VerificationStatus;
  nameOnCard: string;
  brn: string;
  licenceExpiry: string;
  brokerage: string;
  orn: string;
  evidenceUrl: string;
  submittedAt: string | null;
  reviewedAt: string | null;
  reviewNote: string;
};

export type Member = {
  id: string;
  /** Public address of the showcase profile */
  slug: string;
  /** Opaque reference shown to companies. Replaced whenever Discreet Mode is switched on. */
  ref: string;
  fullName: string;
  email: string;
  phone: string;
  status: ReviewStatus;
  statusNote: string;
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
  visibility: Visibility;
  /** Discreet members only: approved companies may see an anonymous summary and send a private offer */
  discreetReach: boolean;
  blockedCompanies: string[];
  verification: Verification;
  consentAt: string;
  createdAt: string;
  updatedAt: string;
};

export type Company = {
  id: string;
  name: string;
  orn: string;
  licence: string;
  website: string;
  location: string;
  about: string;
  size: string;
  contactName: string;
  email: string;
  phone: string;
  status: ReviewStatus;
  statusNote: string;
  featuredUntil: string | null;
  consentAt: string;
  createdAt: string;
  updatedAt: string;
};

export type Post = {
  id: string;
  companyId: string;
  title: string;
  category: string;
  areas: string[];
  experience: string;
  type: string;
  package: string;
  brn: string;
  languages: string[];
  summary: string;
  responsibilities: string[];
  requirements: string[];
  openings: number | null;
  status: "open" | "closed";
  /** public: listed on the website. members: visible to approved members only. */
  audience: "public" | "members";
  review: "pending" | "approved" | "rejected";
  reviewNote: string;
  featuredUntil: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ApplicationStatus = "submitted" | "reviewing" | "shortlisted" | "interview" | "hired" | "declined" | "withdrawn";
export type Application = {
  /** `${memberId}.${postId}`: one application per member and opportunity */
  id: string;
  memberId: string;
  postId: string;
  /** null for roles curated by the club itself */
  companyId: string | null;
  title: string;
  companyName: string;
  message: string;
  status: ApplicationStatus;
  createdAt: string;
  updatedAt: string;
};

export type InvitationStatus = "sent" | "accepted" | "declined" | "withdrawn";
export type Invitation = {
  id: string;
  companyId: string;
  memberId: string;
  postId: string | null;
  title: string;
  message: string;
  /** True when the member was anonymous to this company at the time; the name appears only after acceptance */
  anonymous: boolean;
  status: InvitationStatus;
  createdAt: string;
  respondedAt: string | null;
};

export type ProductId = "single-post" | "hiring-package" | "featured-employer" | "premium-membership" | "sponsor";
export type Product = { id: ProductId; name: string; description: string; min: number; max: number; unit: string };

export type OrderStatus = "requested" | "active" | "declined" | "ended";
/** A company's request for a paid product. No money is collected: provider fields stay null until one is approved. */
export type Order = {
  id: string;
  companyId: string;
  product: ProductId;
  priceMin: number;
  priceMax: number;
  message: string;
  status: OrderStatus;
  adminNote: string;
  endsAt: string | null;
  paymentProvider: null;
  paymentReference: null;
  createdAt: string;
  updatedAt: string;
};

export type ClubSettings = {
  memberRegistration: boolean;
  companyRegistration: boolean;
  /** New registrations join as founding members while this is on */
  foundingOpen: boolean;
  postsNeedReview: boolean;
  showPrices: boolean;
  whatsappUrl: string;
  products: Product[];
};

export type AuditEntry = {
  id: string;
  at: string;
  actor: string;
  action: string;
  target: string;
  detail: string;
};

/* ---------- Labels ---------- */

export const reviewLabels: Record<ReviewStatus, string> = { pending: "Pending review", approved: "Approved", rejected: "Not approved", suspended: "Suspended" };
export const verificationLabels: Record<VerificationStatus, string> = { none: "Not submitted", submitted: "Under review", verified: "Verified", rejected: "Needs changes" };
export const visibilityLabels: Record<Visibility, string> = { public: "Public showcase", club: "Club only", discreet: "Discreet" };
export const applicationLabels: Record<ApplicationStatus, string> = {
  submitted: "Submitted",
  reviewing: "In review",
  shortlisted: "Shortlisted",
  interview: "Interview",
  hired: "Hired",
  declined: "Not selected",
  withdrawn: "Withdrawn",
};
export const invitationLabels: Record<InvitationStatus, string> = { sent: "Awaiting reply", accepted: "Accepted", declined: "Declined", withdrawn: "Withdrawn" };
export const orderLabels: Record<OrderStatus, string> = { requested: "Requested", active: "Active", declined: "Declined", ended: "Ended" };
export const brnOptions = ["BRN required", "BRN or in training", "Training supported"] as const;

export const defaultSettings = (): ClubSettings => ({
  memberRegistration: true,
  companyRegistration: true,
  foundingOpen: true,
  postsNeedReview: true,
  showPrices: false,
  whatsappUrl: "",
  // Prices start empty (shown as "Price on request"): the owner sets them in Admin > Club settings
  products: [
    { id: "single-post", name: "Single hiring post", description: "One role in front of verified members.", min: 0, max: 0, unit: "per post" },
    { id: "hiring-package", name: "Hiring package", description: "Ongoing hiring for growing teams and new offices.", min: 0, max: 0, unit: "per year" },
    { id: "featured-employer", name: "Featured employer", description: "Top placement for your company and its roles.", min: 0, max: 0, unit: "per campaign" },
    { id: "premium-membership", name: "Premium membership", description: "Planned for a later phase. Members join free.", min: 0, max: 0, unit: "per year" },
    { id: "sponsor", name: "Sponsorship", description: "Webinar, event and club partnerships.", min: 0, max: 0, unit: "per event or year" },
  ],
});

/** Products a company can request today; the rest belong to later phases. */
export const companyProducts: ProductId[] = ["single-post", "hiring-package", "featured-employer"];

export const price = (p: { min: number; max: number }) => {
  const f = (n: number) => n.toLocaleString("en-US");
  if (!p.max) return "Price on request";
  return `AED ${p.min === p.max ? f(p.min) : `${f(p.min)} – ${f(p.max)}`}`;
};

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Dubai" });
const timeFmt = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Dubai" });
export const day = (iso: string | null) => (iso ? dateFmt.format(new Date(iso)) : "—");
export const dateTime = (iso: string | null) => (iso ? timeFmt.format(new Date(iso)) : "—");

/** Steps a company can move an application to. Submitting and withdrawing belong to the member. */
export const companyStatuses: ApplicationStatus[] = ["reviewing", "shortlisted", "interview", "hired", "declined"];

/** What every form action returns. */
export type ActionState = { ok?: boolean; message?: string; errors?: Record<string, string> } | undefined;
