import type { Metadata } from "next";
import { AwaitingApproval } from "@/components/club/AwaitingApproval";
import { PostForm } from "@/components/club/PostForm";
import { Title } from "@/components/club/Shell";
import { readSettings } from "@/lib/club/db";
import { requireCompany } from "@/lib/club/session";
import { readFormOptions } from "@/lib/server/data";

export const metadata: Metadata = { title: "New hiring post" };

export default async function NewPostPage() {
  const c = await requireCompany();
  if (c.status !== "approved") return <AwaitingApproval c={c} />;
  const [options, settings] = await Promise.all([readFormOptions(), readSettings()]);
  return (
    <>
      <Title note={settings.postsNeedReview ? "The club reads every post before members see it." : undefined}>New hiring post</Title>
      <PostForm options={options} needsReview={settings.postsNeedReview} />
    </>
  );
}
