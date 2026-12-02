import { InView } from "@/components/visuals/InView";
import { DesertNight } from "@/components/visuals/DubaiScenes";
import Link from "next/link";
import { MagneticLink } from "@/components/animations/MagneticLink";

type Props = {
  title?: React.ReactNode;
  body?: string;
  secondary?: { label: string; href: string };
  /** Line-art scene for this page's closing band (each page uses a different one) */
  visual?: React.ReactNode;
};

/** Closing band shared by inner pages, always leading to the consultation page. */
export function ConsultCta({
  title = (
    <>
      Your business deserves more than <em className="text-copper-light">another over promise.</em>
    </>
  ),
  body = "Whether you're starting a company or growing an existing business in Dubai, Abdullah helps you find the right specialists, coordinate the work, and keep your plans moving forward.",
  secondary,
  visual,
}: Props) {
  return (
    <section className="relative overflow-hidden bg-forest py-14 text-bone sm:py-20">
      <div aria-hidden className="facade absolute inset-0" />
      <InView className="absolute inset-x-0 bottom-0 h-40 text-bone/[0.2] sm:h-56">
        {visual ?? <DesertNight className="h-full w-full" />}
      </InView>
      <div className="frame relative grid gap-10 lg:grid-cols-12 lg:items-end">
        <h2 className="serif text-[clamp(2.4rem,6vw,5.6rem)] leading-[0.95] lg:col-span-8">{title}</h2>
        <div className="lg:col-span-4">
          <p className="leading-relaxed text-bone/80">{body}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <MagneticLink
              href="/contact"
              className="group inline-flex min-h-14 items-center justify-center gap-4 rounded-full bg-copper px-8 text-sm font-medium text-bone transition-colors hover:bg-copper-deep"
            >
              Book Your Consultation
              <span aria-hidden className="h-px w-6 bg-bone transition-all duration-500 group-hover:w-10" />
            </MagneticLink>
            {secondary && (
              <Link
                href={secondary.href}
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-bone/30 px-6 text-sm text-bone transition-colors hover:border-bone"
              >
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
