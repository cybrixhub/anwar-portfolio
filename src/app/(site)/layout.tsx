import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { getContent } from "@/lib/server/data";

/** Public site chrome. Tagline and contact details come from the admin panel's content settings. */
export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const content = await getContent();
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-copper focus:px-5 focus:py-3 focus:text-sm focus:text-bone"
      >
        Skip to content
      </a>
      <Header tagline={content.tagline} />
      <main id="main">{children}</main>
      <Footer tagline={content.tagline} contact={content.contact} />
    </>
  );
}
