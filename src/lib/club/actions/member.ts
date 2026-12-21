"use server";

import { refresh } from "next/cache";
import { jobCategories } from "@/data/brokerJobs";
import { readFormOptions } from "@/lib/server/data";
import { applications, audit, companies, invitations, listOpportunities, members, newRef, now } from "../db";
import { attempt, commas, done, fail, isDate, isLink, isPhone, list, on, problem, readHistory, splitLines, str, type Errors } from "../forms";
import { requireMember } from "../session";
import type { ActionState, Application, Member, Visibility } from "../types";

const who = (m: Member) => `Member ${m.fullName}`;

export async function saveProfile(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    const m = await requireMember();
    const options = await readFormOptions();
    const errors: Errors = {};
    // A verified name is the one an admin checked, so it only changes through a new verification
    const locked = m.verification.status === "verified" || m.verification.status === "submitted";
    const fullName = locked ? m.fullName : str(fd, "fullName", 100);
    const phone = str(fd, "phone", 25);
    const experience = str(fd, "experience");
    if (fullName.length < 2) errors.fullName = "Enter your full name.";
    if (!isPhone(phone)) errors.phone = "Enter a valid number with the country code.";
    if (!options.experienceLevels.includes(experience)) errors.experience = "Choose your experience.";
    if (Object.keys(errors).length) return fail(errors);
    await members.put({
      ...m,
      fullName,
      phone,
      experience,
      headline: str(fd, "headline", 120),
      bio: str(fd, "bio", 1500),
      brokerage: str(fd, "brokerage", 120),
      languages: commas(str(fd, "languages")),
      areas: list(fd, "areas", options.areas),
      specialties: list(fd, "specialties", jobCategories.map((c) => c.label)),
      salesRecord: str(fd, "salesRecord", 1500),
      awards: splitLines(str(fd, "awards", 2000), 10),
      history: readHistory(fd),
      updatedAt: now(),
    });
    await audit(who(m), "member.profile_saved", who(m));
    refresh();
    return done("Profile saved.");
  });
}

export async function submitVerification(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    const m = await requireMember();
    if (m.status === "rejected" || m.status === "suspended") return problem("Your membership isn't active. Please contact the club.");
    const errors: Errors = {};
    const nameOnCard = str(fd, "nameOnCard", 100);
    const brn = str(fd, "brn", 12);
    const licenceExpiry = str(fd, "licenceExpiry", 10);
    const brokerage = str(fd, "brokerage", 120);
    const evidenceUrl = str(fd, "evidenceUrl", 400);
    if (nameOnCard.length < 2) errors.nameOnCard = "Enter the name exactly as on your broker card.";
    if (!/^\d{3,10}$/.test(brn)) errors.brn = "Enter the BRN, numbers only.";
    if (!isDate(licenceExpiry)) errors.licenceExpiry = "Enter the expiry date on the card.";
    else if (licenceExpiry < now().slice(0, 10)) errors.licenceExpiry = "This card has expired. Renew it first, then submit.";
    if (brokerage.length < 2) errors.brokerage = "Enter the brokerage on your card.";
    if (evidenceUrl && !isLink(evidenceUrl)) errors.evidenceUrl = "Use a full https:// link, or leave this empty.";
    if (!on(fd, "confirm")) errors.confirm = "Please confirm these details are yours.";
    if (Object.keys(errors).length) return fail(errors);
    await members.put({
      ...m,
      verification: { status: "submitted", nameOnCard, brn, licenceExpiry, brokerage, orn: str(fd, "orn", 20), evidenceUrl, submittedAt: now(), reviewedAt: null, reviewNote: "" },
      updatedAt: now(),
    });
    await audit(who(m), "verification.submitted", who(m));
    refresh();
    return done("Submitted. An admin will check your details and you'll see the result here.");
  });
}

const visibilities: Visibility[] = ["public", "club", "discreet"];

export async function savePrivacy(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    const m = await requireMember();
    const visibility = str(fd, "visibility") as Visibility;
    if (!visibilities.includes(visibility)) return problem("Choose who can see your profile.");
    const known = (await companies.all()).filter((c) => c.status === "approved").map((c) => c.id);
    const discreet = visibility === "discreet";
    await members.put({
      ...m,
      visibility,
      discreetReach: discreet && on(fd, "discreetReach"),
      // A new reference, so a company that saw the named profile cannot match it to the anonymous summary
      ref: discreet && m.visibility !== "discreet" ? newRef() : m.ref,
      // Companies that are not approved right now stay blocked
      blockedCompanies: [...m.blockedCompanies.filter((id) => !known.includes(id)), ...list(fd, "blocked", known)],
      updatedAt: now(),
    });
    await audit(who(m), "member.visibility_changed", who(m), visibility);
    refresh();
    return done(discreet ? "Discreet Mode is on. Your profile is hidden." : "Privacy settings saved.");
  });
}

export async function apply(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    const m = await requireMember();
    if (m.status !== "approved") return problem("You can apply once your membership is approved.");
    if (!m.experience) return problem("Complete your profile before applying, so the company has something to read.");
    const o = (await listOpportunities()).find((x) => x.id === str(fd, "postId"));
    if (!o) return problem("This opportunity is no longer open.");
    if (!on(fd, "consent")) return fail({ consent: "Please confirm you want to share your details." });
    const at = now();
    const record: Application = {
      id: `${m.id}.${o.id}`,
      memberId: m.id,
      postId: o.id,
      companyId: o.companyId,
      title: o.title,
      companyName: o.companyName || "The Brokers Club",
      message: str(fd, "message", 1500),
      status: "submitted",
      createdAt: at,
      updatedAt: at,
    };
    if (!(await applications.insert(record))) {
      const old = await applications.get(record.id);
      if (old?.status !== "withdrawn") return problem("You have already applied for this opportunity.");
      await applications.put(record);
    }
    await audit(who(m), "application.submitted", o.title, record.companyName);
    refresh();
    return done("Application sent. Follow it under My applications.");
  });
}

export async function withdrawApplication(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    const m = await requireMember();
    const a = await applications.get(str(fd, "id"));
    if (!a || a.memberId !== m.id) return problem("We couldn't find this application.");
    await applications.put({ ...a, status: "withdrawn", updatedAt: now() });
    await audit(who(m), "application.withdrawn", a.title, a.companyName);
    refresh();
    return done("Withdrawn. The company can no longer see your details here.");
  });
}

export async function answerInvitation(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    const m = await requireMember();
    const answer = str(fd, "answer");
    const i = await invitations.get(str(fd, "id"));
    if (!i || i.memberId !== m.id) return problem("We couldn't find this offer.");
    if (m.status !== "approved") return problem("Your membership isn't active. Please contact the club.");
    if (i.status !== "sent" || (answer !== "accepted" && answer !== "declined")) return problem("This offer has already been answered or withdrawn.");
    await invitations.put({ ...i, status: answer, respondedAt: now() });
    await audit(who(m), `invitation.${answer}`, i.title);
    refresh();
    return done(answer === "accepted" ? "Accepted. The company can now see your name and contact details." : "Declined. Your contact details were not shared.");
  });
}
