import type { Metadata } from "next";
import { AwaitingApproval } from "@/components/club/AwaitingApproval";
import { ActionForm, F } from "@/components/club/form";
import { Title } from "@/components/club/Shell";
import { Panel, Pill } from "@/components/club/ui";
import { requestProduct } from "@/lib/club/actions/company";
import { byNewest, orders, readSettings } from "@/lib/club/db";
import { requireCompany } from "@/lib/club/session";
import { companyProducts, day, orderLabels, price } from "@/lib/club/types";

export const metadata: Metadata = { title: "Packages" };

export default async function PackagesPage() {
  const c = await requireCompany();
  if (c.status !== "approved") return <AwaitingApproval c={c} />;
  const [settings, all] = await Promise.all([readSettings(), orders.all()]);
  const mine = byNewest(all.filter((o) => o.companyId === c.id));
  const names = new Map(settings.products.map((p) => [p.id, p.name]));
  return (
    <>
      <Title note="Nothing is charged here. Tell the club what you need, and they'll contact you to agree the terms.">Packages</Title>
      <div className="mt-8 grid items-stretch gap-5 lg:grid-cols-3">
        {settings.products
          .filter((p) => companyProducts.includes(p.id))
          .map((p) => (
            <Panel key={p.id} title={p.name} note={p.description} className="flex flex-col">
              <p className="serif text-2xl">{settings.showPrices ? price(p) : "Price on request"}</p>
              {settings.showPrices && <p className="mt-1 text-sm text-ink-soft">{p.unit}, proposed price</p>}
              <div className="mt-5">
                {mine.some((o) => o.product === p.id && o.status === "requested") ? (
                  <Pill status="requested">Requested</Pill>
                ) : (
                  <ActionForm action={requestProduct} submit="Request this">
                    <input type="hidden" name="product" value={p.id} />
                    <F name="message" label="What do you need? (optional)" rows={3} maxLength={800} />
                  </ActionForm>
                )}
              </div>
            </Panel>
          ))}
      </div>
      {mine.length > 0 && (
        <Panel title="Your requests" className="mt-6">
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {mine.map((o) => (
              <li key={o.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <span>
                  {names.get(o.product)}
                  <span className="block text-sm text-ink-soft">
                    Requested {day(o.createdAt)}
                    {o.endsAt && `, runs until ${day(o.endsAt)}`}
                  </span>
                </span>
                <Pill status={o.status}>{orderLabels[o.status]}</Pill>
              </li>
            ))}
          </ul>
        </Panel>
      )}
    </>
  );
}
