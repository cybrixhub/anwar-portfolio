import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import { AdminNav } from "@/components/admin/AdminNav";
import { AutoRefresh } from "@/components/admin/AutoRefresh";
import { attention } from "@/lib/club/overview";
import { requireAdmin } from "@/lib/admin/auth";
import { readSubmissions } from "@/lib/server/data";
import { storageWritable } from "@/lib/server/store";

/** Admin pages read the session and live data on every request. */
export const instant = false;

async function Panel({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const [subs, club] = await Promise.all([readSubmissions(), attention()]);
  const fresh = (t: string) => subs.filter((s) => s.type === t && s.status === "new").length;
  const counts = {
    applications: fresh("job_application"),
    employers: fresh("broker_hiring"),
    consultations: fresh("consultation"),
    webinars: fresh("webinar_registration"),
    ...club,
  };
  return (
    <>
      <AutoRefresh />
      <AdminNav counts={counts} />
      <div className="lg:pl-72">
        <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
          {!storageWritable() && (
            <p role="alert" className="mb-8 rounded-2xl bg-[#a33a2b]/10 px-5 py-4 text-sm leading-relaxed text-[#7d2a1f]">
              <strong className="font-medium">No database connected.</strong> This host cannot save files, so new form submissions
              and changes made here cannot be stored. Connect Upstash for Redis to the Vercel project, then redeploy.
            </p>
          )}
          {children}
        </main>
      </div>
    </>
  );
}

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-dvh place-items-center text-ink-soft">
          <Loader2 aria-label="Loading" className="size-6 animate-spin" />
        </div>
      }
    >
      <Panel>{children}</Panel>
    </Suspense>
  );
}
