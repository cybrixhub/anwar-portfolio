import type { Metadata } from "next";
import Link from "next/link";
import { AwaitingApproval } from "@/components/club/AwaitingApproval";
import { ActionForm } from "@/components/club/form";
import { Title } from "@/components/club/Shell";
import { Empty, Pager, Pill, paginate } from "@/components/club/ui";
import { setPostStatus } from "@/lib/club/actions/company";
import { applications, byNewest, posts } from "@/lib/club/db";
import { requireCompany } from "@/lib/club/session";
import { day } from "@/lib/club/types";

export const metadata: Metadata = { title: "Hiring posts" };

export default async function PostsPage({ searchParams }: PageProps<"/brokers-club/company/posts">) {
  const c = await requireCompany();
  if (c.status !== "approved") return <AwaitingApproval c={c} />;
  const [sp, all, apps] = await Promise.all([searchParams, posts.all(), applications.all()]);
  const { items, page, pages } = paginate(byNewest(all.filter((p) => p.companyId === c.id)), sp);
  return (
    <>
      <Title
        action={
          <Link href="/brokers-club/company/posts/new" className="inline-flex min-h-12 items-center rounded-full bg-forest px-6 text-sm text-bone hover:bg-copper-deep">
            New hiring post
          </Link>
        }
      >
        Hiring posts
      </Title>
      {items.length === 0 ? (
        <div className="mt-8">
          <Empty title="No posts yet" href="/brokers-club/company/posts/new" cta="Write your first post">
            Describe the role once. Verified members can apply, or you can invite them directly.
          </Empty>
        </div>
      ) : (
        <ul className="mt-8 grid gap-4">
          {items.map((p) => {
            const n = apps.filter((a) => a.postId === p.id && a.status !== "withdrawn").length;
            return (
              <li key={p.id} className="flex flex-col gap-4 rounded-3xl bg-bone p-5 ring-1 ring-ink/10 sm:flex-row sm:items-center sm:p-6">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap gap-2">
                    {p.status === "closed" ? (
                      <Pill>Closed</Pill>
                    ) : p.review === "approved" ? (
                      <Pill status="open">Live</Pill>
                    ) : (
                      <Pill status={p.review}>{p.review === "pending" ? "Waiting for review" : "Changes needed"}</Pill>
                    )}
                    {p.audience === "members" && <Pill>Members only</Pill>}
                  </div>
                  <Link href={`/brokers-club/company/posts/${p.id}`} className="serif mt-2 block text-2xl leading-tight hover:text-copper-deep">
                    {p.title}
                  </Link>
                  <p className="mt-1 text-sm text-ink-soft">
                    {n} {n === 1 ? "application" : "applications"}, updated {day(p.updatedAt)}
                  </p>
                </div>
                <ActionForm action={setPostStatus} submit={p.status === "open" ? "Close" : "Reopen"} tone="quiet">
                  <input type="hidden" name="id" value={p.id} />
                  <input type="hidden" name="status" value={p.status === "open" ? "closed" : "open"} />
                </ActionForm>
              </li>
            );
          })}
        </ul>
      )}
      <Pager page={page} pages={pages} sp={sp} />
    </>
  );
}
