import Link from "next/link";
import { ChevronDown, Download, Inbox as InboxIcon, Mail, Phone, Trash2 } from "lucide-react";
import { deleteSubmission, updateSubmission } from "@/app/admin/actions";
import { display, inboxes, statusLabels, type InboxKey } from "@/lib/admin/inboxes";
import { requireAdmin } from "@/lib/admin/auth";
import { readSubmissions, type SubmissionStatus } from "@/lib/server/data";
import { ConfirmButton, SubmitButton, inputCls } from "./ui";
import { PageHeader } from "./PageHeader";

const fmt = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Dubai" });

const badge: Record<SubmissionStatus, string> = {
  new: "bg-copper text-bone",
  reviewed: "bg-sage/40 text-forest",
  contacted: "bg-forest text-bone",
  archived: "bg-ink/10 text-ink-soft",
};

export async function Inbox({ inbox, searchParams }: { inbox: InboxKey; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireAdmin();
  const def = inboxes[inbox];
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
  const q = one(sp.q);
  const status = one(sp.status) in statusLabels ? one(sp.status) : "";
  const all = (await readSubmissions()).filter((x) => x.type === def.type);
  const query = q.trim().toLowerCase();
  const list = all.filter(
    (x) =>
      (status ? x.status === status : x.status !== "archived") &&
      (!query || JSON.stringify(x.data).toLowerCase().includes(query) || x.note.toLowerCase().includes(query)),
  );
  const count = (st: string) => all.filter((x) => x.status === st).length;
  const tabs = [
    { v: "", label: "Active", n: all.filter((x) => x.status !== "archived").length },
    ...(Object.keys(statusLabels) as SubmissionStatus[]).map((v) => ({ v, label: statusLabels[v], n: count(v) })),
  ];
  const href = (st: string) => `?${new URLSearchParams({ ...(st && { status: st }), ...(q && { q }) })}`;

  return (
    <>
      <PageHeader
        eyebrow="Form queries"
        title={def.title}
        description={def.description}
        action={
          all.length > 0 && (
            <a href={`/admin/export/${inbox}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-bone px-5 text-sm ring-1 ring-ink/15 hover:ring-copper">
              <Download aria-hidden className="size-4" /> Export CSV
            </a>
          )
        }
      />

      <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <div className="flex w-max gap-1 rounded-full bg-bone p-1 ring-1 ring-ink/10">
            {tabs.map((t) => (
              <Link
                key={t.v}
                href={href(t.v)}
                aria-current={status === t.v ? "page" : undefined}
                className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm whitespace-nowrap transition-colors ${
                  status === t.v ? "bg-forest text-bone" : "text-ink-soft hover:text-ink"
                }`}
              >
                {t.label}
                <span className={`text-xs ${status === t.v ? "text-bone/70" : "text-ink-soft/70"}`}>{t.n}</span>
              </Link>
            ))}
          </div>
        </div>
        <form className="flex gap-2">
          {status && <input type="hidden" name="status" value={status} />}
          <input name="q" defaultValue={q} placeholder="Search name, email, note…" aria-label="Search" className={`${inputCls} min-h-11 py-2 lg:w-72`} />
          <button type="submit" className="min-h-11 rounded-full bg-forest px-5 text-sm text-bone hover:bg-copper-deep">
            Search
          </button>
        </form>
      </div>

      {list.length === 0 ? (
        <div className="mt-8 grid place-items-center rounded-3xl bg-bone px-6 py-16 text-center ring-1 ring-ink/10">
          <InboxIcon aria-hidden className="size-10 text-copper" />
          <p className="serif mt-4 text-3xl">{all.length ? "Nothing here" : "No submissions yet"}</p>
          <p className="mt-2 max-w-sm text-sm text-ink-soft">
            {all.length ? "Try another tab or clear the search." : "New submissions from the website will appear here as soon as they are sent."}
          </p>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {list.map((x) => {
            const d = x.data;
            const email = typeof d.email === "string" ? d.email : "";
            const phone = typeof d.phone === "string" ? d.phone : "";
            return (
              <li key={x.id}>
                <details className="group rounded-2xl bg-bone ring-1 ring-ink/10 open:ring-copper/50" open={list.length === 1}>
                  <summary className="flex cursor-pointer list-none items-start gap-4 p-5 sm:items-center [&::-webkit-details-marker]:hidden">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate text-base font-medium text-ink">{display(d[def.primary]) || "—"}</p>
                        <span className={`rounded-full px-2.5 py-0.5 text-xs ${badge[x.status]}`}>{statusLabels[x.status]}</span>
                      </div>
                      <p className="mt-1 truncate text-sm text-ink-soft">{def.secondary(d) || "—"}</p>
                    </div>
                    <time dateTime={x.createdAt} className="hidden shrink-0 text-xs text-ink-soft sm:block">
                      {fmt.format(new Date(x.createdAt))}
                    </time>
                    <ChevronDown aria-hidden className="mt-1 size-5 shrink-0 text-ink-soft transition-transform group-open:rotate-180 sm:mt-0" />
                  </summary>
                  <div className="border-t border-ink/10 p-5">
                    <p className="text-xs text-ink-soft sm:hidden">{fmt.format(new Date(x.createdAt))}</p>
                    {(email || phone) && (
                      <div className="mb-5 flex flex-wrap gap-2">
                        {email && (
                          <a href={`mailto:${email}`} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-limestone px-4 text-sm hover:bg-copper-light/30">
                            <Mail aria-hidden className="size-4" /> Email
                          </a>
                        )}
                        {phone && (
                          <>
                            <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-limestone px-4 text-sm hover:bg-copper-light/30">
                              <Phone aria-hidden className="size-4" /> Call
                            </a>
                            <a
                              href={`https://wa.me/${phone.replace(/[^\d]/g, "")}`}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-limestone px-4 text-sm hover:bg-copper-light/30"
                            >
                              WhatsApp
                            </a>
                          </>
                        )}
                      </div>
                    )}
                    <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                      {def.fields.map((f) => {
                        const v = display(d[f.key], f.kind);
                        if (!v && f.kind !== "bool") return null;
                        return (
                          <div key={f.key} className={f.kind === "long" ? "sm:col-span-2" : ""}>
                            <dt className="text-xs uppercase tracking-[0.14em] text-ink-soft">{f.label}</dt>
                            <dd className="mt-1 text-sm break-words whitespace-pre-line text-ink">
                              {f.kind === "url" && /^https?:\/\//.test(v) ? (
                                <a href={v} target="_blank" rel="noreferrer noopener" className="text-copper-deep underline underline-offset-2">
                                  {v}
                                </a>
                              ) : f.kind === "email" ? (
                                <a href={`mailto:${v}`} className="text-copper-deep underline underline-offset-2">
                                  {v}
                                </a>
                              ) : (
                                v
                              )}
                            </dd>
                          </div>
                        );
                      })}
                    </dl>

                    <form action={updateSubmission} className="mt-6 grid gap-3 rounded-2xl bg-limestone p-4 sm:grid-cols-[12rem_1fr_auto] sm:items-end">
                      <input type="hidden" name="id" value={x.id} />
                      <label className="text-sm">
                        <span className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-ink-soft">Status</span>
                        <select name="status" defaultValue={x.status} className={`${inputCls} py-2.5`}>
                          {(Object.keys(statusLabels) as SubmissionStatus[]).map((v) => (
                            <option key={v} value={v}>
                              {statusLabels[v]}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="text-sm">
                        <span className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-ink-soft">Private note</span>
                        <input name="note" defaultValue={x.note} placeholder="e.g. Called on Monday, sending CV to …" className={`${inputCls} py-2.5`} />
                      </label>
                      <SubmitButton className="min-h-11">Save</SubmitButton>
                    </form>
                    <form action={deleteSubmission} className="mt-3 text-right">
                      <input type="hidden" name="id" value={x.id} />
                      <ConfirmButton
                        message="Delete this submission permanently? This cannot be undone."
                        className="inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm text-[#a33a2b] hover:bg-[#a33a2b]/10"
                      >
                        <Trash2 aria-hidden className="size-4" /> Delete
                      </ConfirmButton>
                    </form>
                  </div>
                </details>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
