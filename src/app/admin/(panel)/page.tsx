import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, FileText, HelpCircle, ListChecks, Plus } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { attention } from "@/lib/club/overview";
import { requireAdmin } from "@/lib/admin/auth";
import { inboxes, type InboxKey } from "@/lib/admin/inboxes";
import { readJobs, readSubmissions } from "@/lib/server/data";

export const metadata: Metadata = { title: "Dashboard" };

const fmt = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Dubai" });

export default async function Dashboard() {
  await requireAdmin();
  const [subs, jobs, club] = await Promise.all([readSubmissions(), readJobs(), attention()]);
  const open = jobs.filter((j) => j.status === "open");
  const openings = open.reduce((n, j) => n + (j.openings ?? 0), 0);
  const keys = Object.keys(inboxes) as InboxKey[];
  const typeToKey = Object.fromEntries(keys.map((k) => [inboxes[k].type, k]));
  const recent = subs.slice(0, 6);

  return (
    <>
      <PageHeader
        eyebrow="Overview"
        title="Dashboard"
        description="What needs a decision, new form queries and quick links to edit the website."
        action={
          <Link href="/admin/jobs/new" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-copper px-6 text-sm text-bone hover:bg-copper-deep">
            <Plus aria-hidden className="size-4" /> Post a job
          </Link>
        }
      />

      <p className="label mt-10 text-copper-deep">The Brokers Club</p>
      <section aria-label="The Brokers Club: waiting for a decision" className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {(
          [
            ["Members to review", club.members, "/admin/members?show=review"],
            ["Companies to review", club.companies, "/admin/companies?status=pending"],
            ["Posts to review", club.posts, "/admin/posts?review=pending"],
            ["Package requests", club.packages, "/admin/packages?status=requested"],
          ] as const
        ).map(([label, n, href]) => (
          <Link key={href} href={href} className={`rounded-3xl p-5 ring-1 ring-ink/10 transition hover:ring-copper sm:p-6 ${n ? "bg-forest text-bone" : "bg-bone"}`}>
            <p className="serif text-5xl leading-none">{n}</p>
            <p className={`mt-3 text-sm ${n ? "text-bone/80" : "text-ink-soft"}`}>{label}</p>
          </Link>
        ))}
      </section>

      <p className="label mt-8 text-copper-deep">Form queries</p>
      <section aria-label="Form queries" className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {keys.map((k) => {
          const mine = subs.filter((s) => s.type === inboxes[k].type);
          const fresh = mine.filter((s) => s.status === "new").length;
          return (
            <Link key={k} href={`/admin/${k}`} className="group rounded-3xl bg-bone p-5 ring-1 ring-ink/10 transition hover:-translate-y-0.5 hover:ring-copper sm:p-6">
              <p className="text-sm text-ink-soft">{inboxes[k].title}</p>
              <p className="serif mt-3 text-5xl leading-none">{fresh}</p>
              <p className="mt-2 text-xs text-ink-soft">
                new · {mine.length} total
              </p>
            </Link>
          );
        })}
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="rounded-3xl bg-bone p-6 ring-1 ring-ink/10 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="serif text-3xl">Latest submissions</h2>
          </div>
          {recent.length === 0 ? (
            <p className="mt-6 text-sm text-ink-soft">No form has been submitted yet. Submissions from every website form will show up here.</p>
          ) : (
            <ul className="mt-5 divide-y divide-ink/10">
              {recent.map((s) => {
                const k = typeToKey[s.type] as InboxKey;
                const d = s.data;
                return (
                  <li key={s.id}>
                    <Link href={`/admin/${k}`} className="flex items-center gap-4 py-3.5 hover:text-copper-deep">
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{String(d[inboxes[k].primary] ?? "—")}</p>
                        <p className="truncate text-xs text-ink-soft">
                          {inboxes[k].title} · {fmt.format(new Date(s.createdAt))}
                        </p>
                      </div>
                      {s.status === "new" && <span className="rounded-full bg-copper px-2.5 py-0.5 text-xs text-bone">New</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="rounded-3xl bg-forest p-6 text-bone sm:p-8">
          <BriefcaseBusiness aria-hidden className="size-7 text-copper-light" />
          <h2 className="serif mt-4 text-3xl">Careers</h2>
          <dl className="mt-5 grid grid-cols-2 gap-4">
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-bone/60">Open roles</dt>
              <dd className="serif mt-1 text-4xl">{open.length}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-bone/60">People needed</dt>
              <dd className="serif mt-1 text-4xl">{openings || "—"}</dd>
            </div>
          </dl>
          <Link href="/admin/jobs" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-bone px-5 text-sm text-forest hover:bg-copper-light">
            Manage jobs <ArrowRight aria-hidden className="size-4" />
          </Link>
        </section>
      </div>

      <section aria-label="Edit the website" className="mt-6 grid gap-3 sm:grid-cols-3">
        {[
          { href: "/admin/content", icon: FileText, title: "Site content", body: "Tagline, hero text, contact details" },
          { href: "/admin/faqs", icon: HelpCircle, title: "FAQs", body: "Site and careers questions" },
          { href: "/admin/forms", icon: ListChecks, title: "Form fields", body: "Dropdown options in every form" },
        ].map(({ href, icon: Icon, title, body }) => (
          <Link key={href} href={href} className="flex items-start gap-4 rounded-3xl bg-bone p-5 ring-1 ring-ink/10 hover:ring-copper">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-limestone text-copper-deep">
              <Icon aria-hidden className="size-5" />
            </span>
            <span>
              <span className="block font-medium">{title}</span>
              <span className="mt-0.5 block text-sm text-ink-soft">{body}</span>
            </span>
          </Link>
        ))}
      </section>
    </>
  );
}
