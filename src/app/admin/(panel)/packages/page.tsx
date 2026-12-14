import type { Metadata } from "next";
import Link from "next/link";
import { AdminPage } from "@/components/club/AdminPage";
import { ActionForm, F } from "@/components/club/form";
import { Empty, Pager, Pill, one, paginate } from "@/components/club/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { updateOrder } from "@/lib/club/actions/admin";
import { byNewest, clubLocked, companies, orders, readSettings } from "@/lib/club/db";
import { day, orderLabels, price } from "@/lib/club/types";

export const metadata: Metadata = { title: "Packages" };

export default async function AdminPackagesPage({ searchParams }: PageProps<"/admin/packages">) {
  await requireAdmin();
  const locked = clubLocked();
  const [sp, all, cs, settings] = await Promise.all([searchParams, locked ? [] : orders.all(), locked ? [] : companies.all(), readSettings()]);
  const com = new Map(cs.map((c) => [c.id, c.name]));
  const names = new Map(settings.products.map((p) => [p.id, p.name]));
  const status = one(sp, "status");
  const { items, page, pages } = paginate(byNewest(all).filter((o) => !status || o.status === status), sp);
  return (
    <AdminPage title="Packages" description="Requests from companies. Online payment is off: agree the terms yourself, then set the request to active.">
      {() => (
        <>
          <nav aria-label="Filter by status" className="mt-8 flex flex-wrap gap-2">
            {[["", "All"], ...Object.entries(orderLabels)].map(([v, l]) => (
              <Link key={v} href={v ? `?status=${v}` : "?"} aria-current={status === v ? "true" : undefined} className={`inline-flex min-h-11 items-center rounded-full px-5 text-sm ring-1 ${status === v ? "bg-forest text-bone ring-forest" : "ring-ink/15 hover:ring-copper"}`}>
                {l}
              </Link>
            ))}
          </nav>
          {items.length === 0 ? (
            <div className="mt-6">
              <Empty title="No requests here" href="/admin/club-settings" cta="Edit prices">
                Companies ask for a package from their own area.
              </Empty>
            </div>
          ) : (
            <ul className="mt-6 grid gap-4">
              {items.map((o) => (
                <li key={o.id} className="grid gap-6 rounded-3xl bg-bone p-5 ring-1 ring-ink/10 sm:p-7 lg:grid-cols-2">
                  <div>
                    <Pill status={o.status}>{orderLabels[o.status]}</Pill>
                    <p className="serif mt-3 text-2xl">{names.get(o.product)}</p>
                    <p className="mt-1 text-sm text-ink-soft">
                      <Link href={`/admin/companies/${o.companyId}`} className="underline underline-offset-4">
                        {com.get(o.companyId) ?? "Company removed"}
                      </Link>
                      , requested {day(o.createdAt)}
                    </p>
                    <p className="mt-1 text-sm text-ink-soft">Proposed price when requested: {price({ min: o.priceMin, max: o.priceMax })}</p>
                    {o.message && <p className="mt-4 whitespace-pre-line text-sm leading-relaxed">{o.message}</p>}
                    {o.product === "featured-employer" && <p className="mt-4 text-sm text-ink-soft">Set the featured date on the company&apos;s page.</p>}
                  </div>
                  <ActionForm action={updateOrder} submit="Save">
                    <input type="hidden" name="id" value={o.id} />
                    <div className="grid gap-4 sm:grid-cols-2">
                      <F name="status" label="Status" options={Object.entries(orderLabels).map(([value, label]) => ({ value, label }))} defaultValue={o.status} />
                      <F name="until" label="Runs until" type="date" defaultValue={o.endsAt?.slice(0, 10)} />
                      <F name="note" label="Private note" rows={2} maxLength={500} defaultValue={o.adminNote} className="sm:col-span-2" />
                    </div>
                  </ActionForm>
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
