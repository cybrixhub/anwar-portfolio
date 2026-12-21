import type { Metadata } from "next";
import { ClubFooter, ClubHeader } from "@/components/club/Chrome";

export const metadata: Metadata = {
  title: { absolute: "The Brokers Club", template: "%s · The Brokers Club" },
  openGraph: { siteName: "The Brokers Club" },
};

/** Public pages of The Brokers Club, with their own header and footer inside Abdullah Anwar's site. */
export default function ClubPublicLayout({ children }: LayoutProps<"/brokers-club">) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-copper focus:px-5 focus:py-3 focus:text-sm focus:text-bone"
      >
        Skip to content
      </a>
      <ClubHeader />
      <main id="main">{children}</main>
      <ClubFooter />
    </>
  );
}
