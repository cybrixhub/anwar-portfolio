import { Notice } from "./ui";
import { PageHeader } from "@/components/admin/PageHeader";
import { clubLocked } from "@/lib/club/db";

/** Frame of every club page in the admin panel. Private data stays out of it until the admin password is set. */
export function AdminPage({ title, description, children }: { title: string; description?: string; children: () => React.ReactNode }) {
  return (
    <>
      <PageHeader eyebrow="The Brokers Club" title={title} description={description} />
      {clubLocked() ? (
        <div className="mt-8">
          <Notice tone="bad" title="The club is closed until you set an admin password">
            This site still uses the built-in password from the source code, so member data would not be safe. In Vercel, add the environment variables ADMIN_PASSWORD and ADMIN_SESSION_SECRET, then redeploy.
          </Notice>
        </div>
      ) : (
        children()
      )}
    </>
  );
}
