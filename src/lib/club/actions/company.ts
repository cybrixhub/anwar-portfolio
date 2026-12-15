"use server";

import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { readFormOptions } from "@/lib/server/data";
import { overLimit } from "@/lib/server/store";
import { discoveryView } from "../access";
import { applications, audit, companies, invitations, members, newId, now, orders, posts, readSettings } from "../db";
import { attempt, done, fail, isLink, isPhone, problem, readPost, str, type Errors } from "../forms";
import { requireCompany } from "../session";
import { applicationLabels, companyProducts, companyStatuses, type ActionState, type ApplicationStatus, type Company, type Post, type ProductId } from "../types";

const who = (c: Company) => `Company ${c.name}`;
const NOT_APPROVED = "This opens once the club has approved your company.";

export async function saveCompany(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    const c = await requireCompany();
    const errors: Errors = {};
    // Identity details are what the admin approved; after that they change only through the club
    const locked = c.status === "approved";
    const name = locked ? c.name : str(fd, "name", 120);
    const contactName = str(fd, "contactName", 100);
    const phone = str(fd, "phone", 25);
    const website = str(fd, "website", 200);
    if (name.length < 2) errors.name = "Enter the company name.";
    if (contactName.length < 2) errors.contactName = "Enter a contact name.";
    if (!isPhone(phone)) errors.phone = "Enter a valid number with the country code.";
    if (website && !isLink(website)) errors.website = "Use a full https:// link, or leave this empty.";
    if (Object.keys(errors).length) return fail(errors);
    await companies.put({
      ...c,
      name,
      contactName,
      phone,
      website,
      orn: locked ? c.orn : str(fd, "orn", 20),
      licence: locked ? c.licence : str(fd, "licence", 40),
      location: str(fd, "location", 120),
      size: str(fd, "size", 60),
      about: str(fd, "about", 1500),
      updatedAt: now(),
    });
    await audit(who(c), "company.profile_saved", who(c));
    refresh();
    return done("Company profile saved.");
  });
}

export async function savePost(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    const c = await requireCompany();
    if (c.status !== "approved") return problem(NOT_APPROVED);
    const { data, errors } = readPost(fd, await readFormOptions());
    if (Object.keys(errors).length) return fail(errors);
    const review: Post["review"] = (await readSettings()).postsNeedReview ? "pending" : "approved";
    const id = str(fd, "id");
    const at = now();
    if (id) {
      const p = await posts.get(id);
      if (!p || p.companyId !== c.id) return problem("We couldn't find this post.");
      await posts.put({ ...p, ...data, review, reviewNote: "", updatedAt: at });
      await audit(who(c), "post.updated", data.title);
      updateTag("jobs");
      refresh();
      return done(review === "pending" ? "Saved. The post is hidden until the club has reviewed the change." : "Saved. Your post is up to date.");
    }
    if (await overLimit(`post:${c.id}`, 20, 86400)) return problem("You've reached today's limit of 20 new posts.");
    const post: Post = { ...data, id: `post-${newId()}`, companyId: c.id, status: "open", review, reviewNote: "", featuredUntil: null, createdAt: at, updatedAt: at };
    await posts.put(post);
    await audit(who(c), "post.created", data.title);
    updateTag("jobs");
    redirect(`/brokers-club/company/posts/${post.id}?saved=1`);
  });
}

export async function setPostStatus(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    const c = await requireCompany();
    if (c.status !== "approved") return problem(NOT_APPROVED);
    const p = await posts.get(str(fd, "id"));
    if (!p || p.companyId !== c.id) return problem("We couldn't find this post.");
    const status = str(fd, "status") === "open" ? "open" : "closed";
    await posts.put({ ...p, status, updatedAt: now() });
    await audit(who(c), status === "open" ? "post.reopened" : "post.closed", p.title);
    updateTag("jobs");
    refresh();
    return done(status === "open" ? "Reopened." : "Closed. Members can no longer apply.");
  });
}

export async function moveApplication(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    const c = await requireCompany();
    if (c.status !== "approved") return problem(NOT_APPROVED);
    const a = await applications.get(str(fd, "id"));
    const status = str(fd, "status") as ApplicationStatus;
    if (!a || a.companyId !== c.id) return problem("We couldn't find this application.");
    if (a.status === "withdrawn") return problem("The member has withdrawn this application.");
    if (!companyStatuses.includes(status)) return problem("Choose a status.");
    await applications.put({ ...a, status, updatedAt: now() });
    await audit(who(c), "application.status_changed", a.title, applicationLabels[status]);
    refresh();
    return done("Updated. The member can see this status.");
  });
}

export async function invite(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    const c = await requireCompany();
    if (c.status !== "approved") return problem(NOT_APPROVED);
    const ref = str(fd, "ref", 40);
    const m = (await members.all()).find((x) => x.ref === ref);
    const view = m && discoveryView(m, c);
    if (!m || !view) return problem("This member is no longer available.");
    const errors: Errors = {};
    const message = str(fd, "message", 1500);
    const postId = str(fd, "postId", 60);
    const post = postId ? await posts.get(postId) : undefined;
    if (postId && post?.companyId !== c.id) errors.postId = "Choose one of your own posts.";
    const title = post?.title || str(fd, "title", 100);
    if (title.length < 3) errors.title = "Name the role, or choose one of your posts.";
    if (message.length < 30) errors.message = "Write at least 30 characters: the role, the package and why them.";
    if (Object.keys(errors).length) return fail(errors);
    if ((await invitations.all()).some((i) => i.companyId === c.id && i.memberId === m.id && i.status === "sent")) return problem("This member already has an open offer from you.");
    if (await overLimit(`invite:${c.id}`, 20, 86400)) return problem("You've reached today's limit of 20 private offers.");
    await invitations.put({
      id: newId(),
      companyId: c.id,
      memberId: m.id,
      postId: post?.id ?? null,
      title,
      message,
      anonymous: view.anonymous,
      status: "sent",
      createdAt: now(),
      respondedAt: null,
    });
    await audit(who(c), "invitation.sent", `Member ${m.fullName}`, title);
    refresh();
    return done("Private offer sent. You'll see the answer under Private offers.");
  });
}

export async function withdrawInvitation(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    const c = await requireCompany();
    const i = await invitations.get(str(fd, "id"));
    if (!i || i.companyId !== c.id) return problem("We couldn't find this offer.");
    if (i.status !== "sent") return problem("This offer has already been answered.");
    await invitations.put({ ...i, status: "withdrawn", respondedAt: now() });
    await audit(who(c), "invitation.withdrawn", i.title);
    refresh();
    return done("Offer withdrawn.");
  });
}

/** Records interest in a paid product. The club agrees terms directly; no payment is taken here. */
export async function requestProduct(_: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(async () => {
    const c = await requireCompany();
    if (c.status !== "approved") return problem(NOT_APPROVED);
    const id = str(fd, "product") as ProductId;
    const product = (await readSettings()).products.find((p) => p.id === id);
    if (!product || !companyProducts.includes(id)) return problem("Choose a package.");
    if ((await orders.all()).some((o) => o.companyId === c.id && o.product === id && o.status === "requested")) return problem("You've already asked about this. The club will contact you.");
    const at = now();
    await orders.put({
      id: newId(),
      companyId: c.id,
      product: id,
      priceMin: product.min,
      priceMax: product.max,
      message: str(fd, "message", 800),
      status: "requested",
      adminNote: "",
      endsAt: null,
      paymentProvider: null,
      paymentReference: null,
      createdAt: at,
      updatedAt: at,
    });
    await audit(who(c), "package.requested", product.name);
    refresh();
    return done("Request sent. The club will contact you to agree the details.");
  });
}
