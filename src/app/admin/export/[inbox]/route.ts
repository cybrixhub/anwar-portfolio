import { cookies } from "next/headers";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/admin/token";
import { display, inboxes, statusLabels, type InboxKey } from "@/lib/admin/inboxes";
import { readSubmissions } from "@/lib/server/data";

/** CSV download of one inbox. Signed-in admins only. */
export async function GET(_: Request, ctx: RouteContext<"/admin/export/[inbox]">) {
  if (!(await verifySessionToken((await cookies()).get(SESSION_COOKIE)?.value))) {
    return new Response("Unauthorized", { status: 401 });
  }
  const { inbox } = await ctx.params;
  const def = inboxes[inbox as InboxKey];
  if (!def) return new Response("Not found", { status: 404 });

  // Leading =,+,-,@ would run as a formula in Excel — prefix them so the cell stays text.
  const cell = (v: string) => {
    const safe = /^[=+\-@\t\r]/.test(v) ? `'${v}` : v;
    return `"${safe.replace(/"/g, '""')}"`;
  };
  const rows = (await readSubmissions()).filter((s) => s.type === def.type);
  const header = ["Received", "Status", ...def.fields.map((f) => f.label), "Note"];
  const lines = rows.map((s) =>
    [s.createdAt, statusLabels[s.status], ...def.fields.map((f) => display(s.data[f.key], f.kind)), s.note].map(cell).join(","),
  );
  const csv = "﻿" + [header.map(cell).join(","), ...lines].join("\r\n");
  const date = new Date().toISOString().slice(0, 10);
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${inbox}-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
