import type { Metadata } from "next";
import Link from "next/link";
import { ConfirmButton } from "@/components/admin/ui";
import { AdminPage } from "@/components/club/AdminPage";
import { ActionForm, F } from "@/components/club/form";
import { Empty, Facts, Filters, Pager, Pill, has, one, paginate } from "@/components/club/ui";
import { jobCategories } from "@/data/brokerJobs";
import { requireAdmin } from "@/lib/admin/auth";
import { deletePost, reviewPost } from "@/lib/club/actions/admin";
import { byNewest, clubLocked, companies, posts } from "@/lib/club/db";
import { day } from "@/lib/club/types";

export const metadata: Metadata = { title: "Hiring posts" };

const reviewNames = { pending: "Waiting for review", approved: "Approved", rejected: "Changes needed" };

export default async function AdminPostsPage({ searchParams }: PageProps<"/admin/posts">) {
  await requireAdmin();
  const locked = clubLocked();
  const [sp, all, cs] = await Promise.all([searchParams, locked ? [] : posts.all(), locked ? [] : companies.all()]);
  const name = new Map(cs.map((c) => [c.id, c.name]));
  const review = one(sp, "review");
  const status = one(sp, "status");
  const found = byNewest(all).filter((p) => (!review || p.review === review) && (!status || p.status === status) && has(one(sp, "q"), p.title, name.get(p.companyId) ?? "", p.areas));
  const { items, page, pages } = paginate(found, sp);
  return (
    <AdminPage title="Hiring posts" description="Roles written by companies. Roles you write yourself are under Careers > Jobs.">
      {() => (
        <>
          <Filters
            sp={sp}
            placeholder="Role, company or area"
            filters={[
              { name: "review", label: "Review", all: "Any review state", options: Object.entries(reviewNames).map(([value, label]) => ({ value, label })) },
              { name: "status", label: "Status", all: "Open and closed", options: [{ value: "open", label: "Open" }, { value: "closed", label: "Closed" }] },
            ]}
          />
          {items.length === 0 ? (
            <div className="mt-6">
              <Empty title={all.length ? "Nothing matches" : "No company posts yet"}>{all.length ? "Try fewer filters." : "When an approved company writes a post, you review it here."}</Empty>
            </div>
          ) : (
            <ul className="mt-6 grid gap-4">
              {items.map((p) => (
                <li key={p.id} className="rounded-3xl bg-bone p-5 ring-1 ring-ink/10 sm:p-7">
                  <div className="flex flex-wrap gap-2">
                    <Pill status={p.review}>{reviewNames[p.review]}</Pill>
                    <Pill>{p.status === "open" ? "Open" : "Closed"}</Pill>
                    <Pill>{p.audience === "members" ? "Members only" : "Public"}</Pill>
                  </div>
                  <h2 className="serif mt-3 text-2xl leading-tight">{p.title}</h2>
                  <p className="mt-1 text-sm text-ink-soft">
                    <Link href={`/admin/companies/${p.companyId}`} className="underline underline-offset-4">
                      {name.get(p.companyId) ?? "Company removed"}
                    </Link>
                    , updated {day(p.updatedAt)}
                  </p>
                  <details open={p.review === "pending"} className="mt-4 border-t border-ink/10 pt-3">
                    <summary className="min-h-11 cursor-pointer py-2 text-sm font-medium">Read and decide</summary>
                    <p className="mt-3 max-w-3xl leading-relaxed">{p.summary}</p>
                    <div className="mt-5">
                      <Facts
                        items={[
                          ["Speciality", jobCategories.find((c) => c.id === p.category)?.label],
                          ["Areas", p.areas.join(", ")],
                          ["Experience", p.experience],
                          ["Employment", p.type],
                          ["Package", p.package],
                          ["Licence", p.brn],
                          ["Languages", p.languages.join(", ")],
                          ["Openings", p.openings ? String(p.openings) : ""],
                          ["Responsibilities", p.responsibilities.join(" · ")],
                          ["Requirements", p.requirements.join(" · ")],
                        ]}
                      />
                    </div>
                    <div className="mt-6 grid gap-6 border-t border-ink/10 pt-6 lg:grid-cols-2">
                      <ActionForm action={reviewPost} submit={p.review === "approved" ? "Save" : "Approve post"}>
                        <input type="hidden" name="id" value={p.id} />
                        <input type="hidden" name="updatedAt" value={p.updatedAt} />
                        <input type="hidden" name="review" value="approved" />
                        <F name="until" label="Feature this post until (optional)" type="date" defaultValue={p.featuredUntil?.slice(0, 10)} />
                      </ActionForm>
                      <ActionForm action={reviewPost} submit="Send back to company" tone="danger">
                        <input type="hidden" name="id" value={p.id} />
                        <input type="hidden" name="updatedAt" value={p.updatedAt} />
                        <input type="hidden" name="review" value="rejected" />
                        <F name="note" label="What needs to change" hint="The company sees this." rows={2} maxLength={500} defaultValue={p.reviewNote} />
                      </ActionForm>
                    </div>
                    <form action={deletePost} className="mt-6 border-t border-ink/10 pt-4">
                      <input type="hidden" name="id" value={p.id} />
                      <ConfirmButton message={`Delete “${p.title}”? This cannot be undone.`} className="min-h-11 text-sm text-[#a33a2b] underline underline-offset-4">
                        Delete post
                      </ConfirmButton>
                    </form>
                  </details>
                </li>
              ))}
            </ul>
          )}
          <Pager page={page} pages={pages} sp={sp} />
        </>
      )}
    </AdminPage>
  );
}
