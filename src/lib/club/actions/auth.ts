"use server";

import { randomBytes } from "node:crypto";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { clearLimit, overLimit } from "@/lib/server/store";
import { accounts, audit, clubOpen, companies, emails, eraseCompany, eraseMember, members, newId, newRef, now, readSettings } from "../db";
import { attempt, checkPassword, done, fail, isEmail, isPhone, on, problem, str, type Errors } from "../forms";
import { hashPassword, verifyPassword } from "../password";
import { clientKey, currentAccount, endSession, homeFor, landing, startSession, takeResetToken } from "../session";
import type { Account, ActionState, Company, Member, Role } from "../types";

const CLOSED = "Registration isn't open yet. Please check back soon or contact the club.";
const WAIT = "Too many attempts. Please wait 15 minutes and try again.";

/** Claims the email first; the account itself is written last, once its profile exists. */
async function newAccount(role: Role, email: string, password: string): Promise<Account | null> {
  const account: Account = { id: newId(), role, email, passwordHash: await hashPassword(password), sessionVersion: 1, createdAt: now() };
  return (await emails.insert({ id: email, accountId: account.id })) ? account : null;
}

const taken = () => fail({ email: "We can't create an account with this email." }, "We couldn't create this account. If you already have one, sign in instead.");

const tooManyJoins = async () => overLimit(`join:${await clientKey()}`, 8, 3600);

export async function registerMember(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    if (str(fd, "url")) return problem("We couldn't submit this form.");
    const settings = await readSettings();
    if (!clubOpen() || !settings.memberRegistration) return problem(CLOSED);
    const errors: Errors = {};
    const fullName = str(fd, "fullName", 100);
    const email = str(fd, "email", 200).toLowerCase();
    const phone = str(fd, "phone", 25);
    if (fullName.length < 2) errors.fullName = "Enter your full name.";
    if (!isEmail(email)) errors.email = "Enter a valid email address.";
    if (!isPhone(phone)) errors.phone = "Enter a valid number with the country code.";
    const password = checkPassword(fd, errors);
    if (!on(fd, "consent")) errors.consent = "Please agree before joining.";
    if (Object.keys(errors).length) return fail(errors);
    if (await tooManyJoins()) return problem("Too many registrations from this connection. Please try again in an hour.");

    const account = await newAccount("member", email, password);
    if (!account) return taken();
    const at = now();
    const base = fullName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "member";
    const member: Member = {
      id: account.id,
      slug: `${base}-${randomBytes(3).toString("hex")}`,
      ref: newRef(),
      fullName,
      email,
      phone,
      status: "pending",
      statusNote: "",
      founding: settings.foundingOpen,
      headline: "",
      bio: "",
      experience: "",
      brokerage: "",
      languages: [],
      areas: [],
      specialties: [],
      salesRecord: "",
      awards: [],
      history: [],
      visibility: "club",
      discreetReach: false,
      blockedCompanies: [],
      verification: { status: "none", nameOnCard: "", brn: "", licenceExpiry: "", brokerage: "", orn: "", evidenceUrl: "", submittedAt: null, reviewedAt: null, reviewNote: "" },
      consentAt: at,
      createdAt: at,
      updatedAt: at,
    };
    await members.put(member);
    await accounts.put(account);
    await audit(`Member ${fullName}`, "member.registered", `Member ${fullName}`);
    await startSession(account);
    redirect("/brokers-club/dashboard");
  });
}

export async function registerCompany(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    if (str(fd, "url")) return problem("We couldn't submit this form.");
    if (!clubOpen() || !(await readSettings()).companyRegistration) return problem(CLOSED);
    const errors: Errors = {};
    const name = str(fd, "name", 120);
    const contactName = str(fd, "contactName", 100);
    const email = str(fd, "email", 200).toLowerCase();
    const phone = str(fd, "phone", 25);
    const licence = str(fd, "licence", 40);
    if (name.length < 2) errors.name = "Enter the company name.";
    if (licence.length < 3) errors.licence = "Enter the trade licence number.";
    if (contactName.length < 2) errors.contactName = "Enter your name.";
    if (!isEmail(email)) errors.email = "Enter a valid email address.";
    if (!isPhone(phone)) errors.phone = "Enter a valid number with the country code.";
    const password = checkPassword(fd, errors);
    if (!on(fd, "consent")) errors.consent = "Please agree before registering.";
    if (Object.keys(errors).length) return fail(errors);
    if (await tooManyJoins()) return problem("Too many registrations from this connection. Please try again in an hour.");

    const account = await newAccount("company", email, password);
    if (!account) return taken();
    const at = now();
    const company: Company = {
      id: account.id,
      name,
      orn: str(fd, "orn", 20),
      licence,
      website: "",
      location: "",
      about: "",
      size: "",
      contactName,
      email,
      phone,
      status: "pending",
      statusNote: "",
      featuredUntil: null,
      consentAt: at,
      createdAt: at,
      updatedAt: at,
    };
    await companies.put(company);
    await accounts.put(account);
    await audit(`Company ${name}`, "company.registered", `Company ${name}`);
    await startSession(account);
    redirect("/brokers-club/company");
  });
}

export async function signIn(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    const email = str(fd, "email", 200).toLowerCase();
    const password = String(fd.get("password") ?? "").slice(0, 200);
    const ip = await clientKey();
    if (await overLimit(`in-ip:${ip}`, 40, 900)) return problem(WAIT);
    if (await overLimit(`in:${ip}:${email}`, 6, 900)) return problem(WAIT);
    const link = await emails.get(email);
    const account = link ? await accounts.get(link.accountId) : undefined;
    const ok = await verifyPassword(password, account?.passwordHash);
    if (!ok || !account) return problem("Email or password is incorrect.");
    await clearLimit(`in:${ip}:${email}`);
    await startSession(account);
    redirect(landing(account.role, str(fd, "next", 200)));
  });
}

export async function signOut() {
  await endSession();
  redirect("/brokers-club/login");
}

export async function changePassword(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    const account = await currentAccount();
    if (!account) redirect("/brokers-club/login");
    if (await overLimit(`pw:${account.id}`, 6, 900)) return problem(WAIT);
    const errors: Errors = {};
    if (!(await verifyPassword(String(fd.get("current") ?? "").slice(0, 200), account.passwordHash))) errors.current = "This isn't your current password.";
    const password = checkPassword(fd, errors);
    if (Object.keys(errors).length) return fail(errors);
    const next = { ...account, passwordHash: await hashPassword(password), sessionVersion: account.sessionVersion + 1 };
    await accounts.put(next);
    await startSession(next);
    return done("Password changed. Other devices have been signed out.");
  });
}

export async function resetPassword(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    if (await overLimit(`reset:${await clientKey()}`, 10, 900)) return problem(WAIT);
    const errors: Errors = {};
    const password = checkPassword(fd, errors);
    if (Object.keys(errors).length) return fail(errors);
    const id = await takeResetToken(str(fd, "token", 100));
    const account = id ? await accounts.get(id) : undefined;
    if (!account) return problem("This link has expired or was already used. Ask the club for a new one.");
    const next = { ...account, passwordHash: await hashPassword(password), sessionVersion: account.sessionVersion + 1 };
    await accounts.put(next);
    await startSession(next);
    redirect(homeFor(next.role));
  });
}

/** Removes the account and everything attached to it. */
export async function closeAccount(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    const account = await currentAccount();
    if (!account) redirect("/brokers-club/login");
    if (await overLimit(`pw:${account.id}`, 6, 900)) return problem(WAIT);
    if (!(await verifyPassword(String(fd.get("closePassword") ?? "").slice(0, 200), account.passwordHash)))
      return fail({ closePassword: "This isn't your current password." });
    if (account.role === "member") {
      const m = await members.get(account.id);
      if (m) await eraseMember(m);
      await audit("Member", "member.closed", "Member account");
    } else {
      const c = await companies.get(account.id);
      if (c) await eraseCompany(c);
      await audit("Company", "company.closed", `Company ${c?.name ?? ""}`);
      updateTag("jobs");
    }
    await endSession();
    redirect("/brokers-club/login?closed=1");
  });
}
