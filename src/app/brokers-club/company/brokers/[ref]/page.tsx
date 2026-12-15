import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ActionForm, F } from "@/components/club/form";
import { Notice, Panel, ProfileBody, ProfileHeading } from "@/components/club/ui";
import { discoveryView } from "@/lib/club/access";
import { invite } from "@/lib/club/actions/company";
import { invitations, members, posts } from "@/lib/club/db";
import { requireCompany } from "@/lib/club/session";
import { day } from "@/lib/club/types";

export const metadata: Metadata = { title: "Broker" };

export default async function BrokerPage({ params }: PageProps<"/brokers-club/company/brokers/[ref]">) {
  const c = await requireCompany();
  const { ref } = await params;
  const [ms, ps, invs] = await Promise.all([members.all(), posts.all(), invitations.all()]);
  const m = ms.find((x) => x.ref === ref);
  const p = m && discoveryView(m, c);
  if (!m || !p) notFound();
  const open = invs.find((i) => i.companyId === c.id && i.memberId === m.id && i.status === "sent");
  const own = ps.filter((x) => x.companyId === c.id && x.status === "open" && x.review === "approved");
  return (
    <>
      <Link href="/brokers-club/company/brokers" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">
        All brokers
      </Link>
      <div className="mt-4 grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Panel>
          <h1>
            <ProfileHeading p={p} />
          </h1>
          <div className="mt-7 border-t border-ink/10 pt-7">
            <ProfileBody p={p} />
          </div>
          {p.anonymous && <p className="mt-6 text-sm text-ink-soft">This member is in Discreet Mode. Their name, brokerage and areas stay hidden unless they accept your offer.</p>}
        </Panel>
        <Panel title="Private offer" note="The member decides. You get their contact details only if they accept.">
          {open ? (
            <Notice title="Waiting for an answer">
              You sent “{open.title}” on {day(open.createdAt)}.
            </Notice>
          ) : (
            <ActionForm action={invite} submit="Send private offer">
              <input type="hidden" name="ref" value={p.ref} />
              <div className="space-y-5">
                {own.length > 0 && <F name="postId" label="About one of your posts (optional)" options={own.map((x) => ({ value: x.id, label: x.title }))} choose="A role not listed" />}
                <F name="title" label="Role" hint={own.length ? "Leave empty if you chose a post." : undefined} maxLength={100} />
                <F name="message" label="Your message" rows={6} maxLength={1500} hint="The role, the package, and why you're writing to them." />
              </div>
            </ActionForm>
          )}
        </Panel>
      </div>
    </>
  );
}
