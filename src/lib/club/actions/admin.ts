"use server";

import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { accounts, applications, audit, clubLocked, companies, eraseCompany, eraseMember, invitations, members, newRef, now, orders, posts, readSettings, saveSettings } from "../db";
import { attempt, done, fail, isDate, isLink, on, problem, str, type Errors } from "../forms";
import { createResetToken } from "../session";
import { applicationLabels, orderLabels, reviewLabels, type ActionState, type ApplicationStatus, type OrderStatus, type ReviewStatus, type Visibility } from "../types";

const ADMIN = "Admin";

async function guard() {
  await requireAdmin();
  if (clubLocked()) redirect("/admin/members");
}

/** Ends every open session of an account. */
async function signOutEverywhere(id: string) {
  const a = await accounts.get(id);
  if (a) await accounts.put({ ...a, sessionVersion: a.sessionVersion + 1 });
}

/** End of that day in Dubai, or null when the field is empty. */
const endDate = (v: string) => (isDate(v) ? `${v}T19:59:59.000Z` : null);

/* ---------- Members ---------- */

export async function reviewMember(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    await guard();
    const m = await members.get(str(fd, "id"));
    const status = str(fd, "status") as ReviewStatus;
    if (!m || !(status in reviewLabels)) return problem("We couldn't find this member.");
    const note = str(fd, "note", 500);
    if ((status === "rejected" || status === "suspended") && !note) return fail({ note: "Give a reason. The member sees it." });
    await members.put({ ...m, status, statusNote: note, updatedAt: now() });
    if (status === "suspended" && m.status !== "suspended") await signOutEverywhere(m.id);
    await audit(ADMIN, `member.${status}`, `Member ${m.fullName}`, note);
    refresh();
    return done(`Membership set to “${reviewLabels[status]}”.`);
  });
}

export async function reviewVerification(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    await guard();
    const m = await members.get(str(fd, "id"));
    if (!m) return problem("We couldn't find this member.");
    const decision = str(fd, "decision");
    const note = str(fd, "note", 500);
    const v = m.verification;
    if (decision === "verified") {
      if (v.status !== "submitted") return problem("There is no submitted evidence to approve.");
      // The badge is a claim the club makes, so both checks have to be confirmed each time
      if (!on(fd, "checkedRegister") || !on(fd, "checkedName")) return fail({ checkedRegister: "Confirm both checks before verifying." }, "Confirm both checks before verifying.");
      if (v.submittedAt !== str(fd, "submittedAt")) return problem("The member changed these details while you were reading. Check the new version.");
    } else if (decision !== "rejected") return problem("Choose a decision.");
    else if (v.status === "none") return problem("There is no evidence to review yet.");
    else if (!note) return fail({ note: "Say what needs to change. The member sees it." });
    await members.put({
      ...m,
      fullName: decision === "verified" ? v.nameOnCard : m.fullName,
      verification: { ...v, status: decision, reviewNote: note, reviewedAt: now() },
      updatedAt: now(),
    });
    await audit(ADMIN, decision === "verified" ? "verification.approved" : "verification.rejected", `Member ${m.fullName}`, note);
    refresh();
    return done(decision === "verified" ? "Verified. The badge is now shown." : "Sent back to the member.");
  });
}

export async function manageMember(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    await guard();
    const m = await members.get(str(fd, "id"));
    const visibility = str(fd, "visibility") as Visibility;
    if (!m) return problem("We couldn't find this member.");
    // An admin can hide a profile but never expose one the member chose to keep private
    const order: Visibility[] = ["public", "club", "discreet"];
    if (!order.includes(visibility)) return problem("Choose a visibility.");
    if (order.indexOf(visibility) < order.indexOf(m.visibility)) return problem("Only the member can make their profile more visible.");
    const founding = on(fd, "founding");
    await members.put({ ...m, founding, visibility, ref: visibility === "discreet" && m.visibility !== "discreet" ? newRef() : m.ref, updatedAt: now() });
    await audit(ADMIN, "member.updated", `Member ${m.fullName}`, [founding && "founding member", visibility].filter(Boolean).join(", "));
    refresh();
    return done("Saved.");
  });
}

/** Returns the one-time path as the message; the admin sends it to the account holder. */
export async function makeResetLink(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    await guard();
    const a = await accounts.get(str(fd, "id"));
    if (!a) return problem("We couldn't find this account.");
    const token = await createResetToken(a.id);
    await audit(ADMIN, "account.reset_link_created", a.email);
    return done(`/brokers-club/reset/${token}`);
  });
}

export async function deleteMember(fd: FormData) {
  await guard();
  const m = await members.get(str(fd, "id"));
  if (m) {
    await eraseMember(m);
    await audit(ADMIN, "member.deleted", `Member ${m.fullName}`);
  }
  redirect("/admin/members");
}

/* ---------- Companies ---------- */

export async function reviewCompany(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    await guard();
    const c = await companies.get(str(fd, "id"));
    const status = str(fd, "status") as ReviewStatus;
    if (!c || !(status in reviewLabels)) return problem("We couldn't find this company.");
    const note = str(fd, "note", 500);
    if ((status === "rejected" || status === "suspended") && !note) return fail({ note: "Give a reason. The company sees it." });
    await companies.put({ ...c, status, statusNote: note, updatedAt: now() });
    if (status === "suspended" && c.status !== "suspended") await signOutEverywhere(c.id);
    await audit(ADMIN, `company.${status}`, `Company ${c.name}`, note);
    updateTag("jobs");
    refresh();
    return done(`Company set to “${reviewLabels[status]}”.`);
  });
}

export async function featureCompany(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    await guard();
    const c = await companies.get(str(fd, "id"));
    if (!c) return problem("We couldn't find this company.");
    const featuredUntil = endDate(str(fd, "until"));
    await companies.put({ ...c, featuredUntil, updatedAt: now() });
    await audit(ADMIN, featuredUntil ? "company.featured" : "company.unfeatured", `Company ${c.name}`, str(fd, "until"));
    updateTag("jobs");
    refresh();
    return done(featuredUntil ? "Featured. Its roles now appear first." : "No longer featured.");
  });
}

export async function deleteCompany(fd: FormData) {
  await guard();
  const c = await companies.get(str(fd, "id"));
  if (c) {
    await eraseCompany(c);
    await audit(ADMIN, "company.deleted", `Company ${c.name}`);
    updateTag("jobs");
  }
  redirect("/admin/companies");
}

/* ---------- Posts, applications, offers, packages ---------- */

export async function reviewPost(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    await guard();
    const p = await posts.get(str(fd, "id"));
    const review = str(fd, "review");
    if (!p || (review !== "approved" && review !== "rejected")) return problem("Choose a decision.");
    if (p.updatedAt !== str(fd, "updatedAt")) return problem("This post changed while you were reading. Check the new version.");
    const note = str(fd, "note", 500);
    if (review === "rejected" && !note) return fail({ note: "Say what needs to change. The company sees it." });
    await posts.put({ ...p, review, reviewNote: note, featuredUntil: endDate(str(fd, "until")), updatedAt: now() });
    await audit(ADMIN, `post.${review}`, p.title, note);
    updateTag("jobs");
    refresh();
    return done(review === "approved" ? "Approved. The post is live while it is open." : "Sent back to the company.");
  });
}

export async function deletePost(fd: FormData) {
  await guard();
  const p = await posts.get(str(fd, "id"));
  if (p) {
    await posts.remove(p.id);
    await audit(ADMIN, "post.deleted", p.title);
    updateTag("jobs");
  }
  refresh();
}

export async function setApplicationStatus(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    await guard();
    const a = await applications.get(str(fd, "id"));
    const status = str(fd, "status") as ApplicationStatus;
    if (!a || !(status in applicationLabels)) return problem("We couldn't find this application.");
    if (a.status === "withdrawn") return problem("The member has withdrawn this application.");
    await applications.put({ ...a, status, updatedAt: now() });
    await audit(ADMIN, "application.status_changed", a.title, applicationLabels[status]);
    refresh();
    return done("Updated.");
  });
}

export async function cancelInvitation(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    await guard();
    const i = await invitations.get(str(fd, "id"));
    if (!i || i.status !== "sent") return problem("This offer has already been answered or withdrawn.");
    await invitations.put({ ...i, status: "withdrawn", respondedAt: now() });
    await audit(ADMIN, "invitation.withdrawn", i.title);
    refresh();
    return done("Offer withdrawn.");
  });
}

export async function updateOrder(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    await guard();
    const o = await orders.get(str(fd, "id"));
    const status = str(fd, "status") as OrderStatus;
    if (!o || !(status in orderLabels)) return problem("We couldn't find this request.");
    await orders.put({ ...o, status, adminNote: str(fd, "note", 500), endsAt: endDate(str(fd, "until")), updatedAt: now() });
    await audit(ADMIN, "package.status_changed", o.product, orderLabels[status]);
    refresh();
    return done("Saved.");
  });
}

/* ---------- Settings ---------- */

export async function saveClubSettings(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    await guard();
    const current = await readSettings();
    const errors: Errors = {};
    const whatsappUrl = str(fd, "whatsappUrl");
    if (whatsappUrl && !(isLink(whatsappUrl) && /(^|\.)(whatsapp\.com|wa\.me)$/.test(new URL(whatsappUrl).hostname)))
      errors.whatsappUrl = "Use a WhatsApp invite link (https://chat.whatsapp.com/…).";
    const products = current.products.map((p) => {
      const min = Number(str(fd, `${p.id}-min`, 9) || NaN);
      const max = Number(str(fd, `${p.id}-max`, 9) || NaN);
      if (!Number.isInteger(min) || !Number.isInteger(max) || min < 0 || max < min) errors[`${p.id}-min`] = "Use whole numbers, the first not above the second.";
      return { ...p, min, max };
    });
    if (Object.keys(errors).length) return fail(errors);
    await saveSettings({
      memberRegistration: on(fd, "memberRegistration"),
      companyRegistration: on(fd, "companyRegistration"),
      foundingOpen: on(fd, "foundingOpen"),
      postsNeedReview: on(fd, "postsNeedReview"),
      showPrices: on(fd, "showPrices"),
      whatsappUrl,
      products,
    });
    await audit(ADMIN, "settings.saved", "Club settings");
    updateTag("club-settings");
    refresh();
    return done("Settings saved.");
  });
}
