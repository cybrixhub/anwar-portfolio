import Link from "next/link";
import { AwaitingApproval } from "@/components/club/AwaitingApproval";
import { Title } from "@/components/club/Shell";
import { Empty, Panel, Pill } from "@/components/club/ui";
import { discoveryView } from "@/lib/club/access";
import { applications, byNewest, invitations, members, posts } from "@/lib/club/db";
import { requireCompany } from "@/lib/club/session";
import { applicationLabels, day } from "@/lib/club/types";

export default async function CompanyHome() {
  const c = await requireCompany();
  if (c.status !== "approved")
    return (
      <>
        <Title>{c.name}</Title>
        <div className="mt-8 space-y-6">
          <AwaitingApproval c={c} />
          {c.status === "pending" && !c.about && (
            <Empty title="Introduce your company" href="/brokers-club/company/profile" cta="Complete company profile">
              Members read your profile before they apply or answer an offer.
            </Empty>
          )}
        </div>
      </>
    );
  const [ps, apps, invs, ms] = await Promise.all([posts.all(), applications.all(), invitations.all(), members.all()]);
  const mine = byNewest(apps.filter((a) => a.companyId === c.id));
  const own = ps.filter((p) => p.companyId === c.id);
  const numbers: [string, number, string][] = [
    ["Open posts", own.filter((p) => p.status === "open" && p.review === "approved").length, "/brokers-club/company/posts"],
    ["New applications", mine.filter((a) => a.status === "submitted").length, "/brokers-club/company/applications?status=submitted"],
    ["Offers awaiting reply", invs.filter((i) => i.companyId === c.id && i.status === "sent").length, "/brokers-club/company/offers"],
    ["Verified brokers to discover", ms.filter((m) => discoveryView(m, c)).length, "/brokers-club/company/brokers"],
  ];
  return (
    <>
      <Title
        action={
          <Link href="/brokers-club/company/posts/new" className="inline-flex min-h-12 items-center rounded-full bg-forest px-6 text-sm text-bone hover:bg-copper-deep">
            New hiring post
          </Link>
        }
      >
        {c.name}
      </Title>
      <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-ink/10 ring-1 ring-ink/10 lg:grid-cols-4">
        {numbers.map(([label, n, href]) => (
          <div key={label} className="relative flex flex-col-reverse justify-end bg-bone p-5 hover:bg-white sm:p-7">
            <dt className="mt-2 text-sm text-ink-soft">
              <Link href={href} className="after:absolute after:inset-0">
                {label}
              </Link>
            </dt>
            <dd className="serif text-5xl">{n}</dd>
          </div>
        ))}
      </dl>
      <Panel title="Latest applications" className="mt-6">
        {mine.length ? (
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {mine.slice(0, 5).map((a) => (
              <li key={a.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <span>
                  {a.title}
                  <span className="block text-sm text-ink-soft">{day(a.createdAt)}</span>
                </span>
                <Pill status={a.status}>{applicationLabels[a.status]}</Pill>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-ink-soft">No applications yet. Members can apply as soon as a post is approved.</p>
        )}
      </Panel>
    </>
  );
}
