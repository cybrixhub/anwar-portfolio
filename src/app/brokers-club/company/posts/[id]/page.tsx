import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostForm } from "@/components/club/PostForm";
import { Title } from "@/components/club/Shell";
import { Notice } from "@/components/club/ui";
import { posts, readSettings } from "@/lib/club/db";
import { requireCompany } from "@/lib/club/session";
import { readFormOptions } from "@/lib/server/data";

export const metadata: Metadata = { title: "Edit hiring post" };

export default async function EditPostPage({ params, searchParams }: PageProps<"/brokers-club/company/posts/[id]">) {
  const c = await requireCompany();
  const [{ id }, sp, options, settings] = await Promise.all([params, searchParams, readFormOptions(), readSettings()]);
  const p = await posts.get(id);
  if (!p || p.companyId !== c.id) notFound();
  return (
    <>
      <Title note={settings.postsNeedReview && p.review === "approved" ? "Saving a change hides the post until the club has reviewed it again." : undefined}>{p.title}</Title>
      {sp.saved === "1" && p.createdAt === p.updatedAt && (
        <div className="mt-6" role="status">
          <Notice tone="good" title="Post created">{p.review === "pending" ? "It goes live once the club has reviewed it." : "It is live now."}</Notice>
        </div>
      )}
      {p.review === "rejected" && (
        <div className="mt-6">
          <Notice tone="bad" title="Changes needed">
            {p.reviewNote}
          </Notice>
        </div>
      )}
      <PostForm post={p} options={options} needsReview={settings.postsNeedReview} />
    </>
  );
}
