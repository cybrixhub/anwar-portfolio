import { getFormOptions } from "@/lib/server/data";
import { CalendarPages } from "@/components/visuals/DubaiScenes";
import { InView } from "@/components/visuals/InView";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RegistrationForm } from "@/components/webinars/RegistrationForm";
import { ScheduleList } from "@/components/webinars/ScheduleList";
import { getWebinar, webinars } from "@/data/webinars";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return webinars.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps<"/webinars/[slug]/register">): Promise<Metadata> {
  const { slug } = await params;
  const w = getWebinar(slug);
  if (!w) return {};
  return {
    title: `Register — ${w.title}`,
    description: `Register for the webinar "${w.title}" presented by ${site.name}.`,
    alternates: { canonical: `/webinars/${w.slug}/register` },
  };
}

export default async function RegisterPage({ params }: PageProps<"/webinars/[slug]/register">) {
  const { slug } = await params;
  const w = getWebinar(slug);
  if (!w) notFound();
  const forest = w.theme === "forest";

  return (
    <section className="relative overflow-hidden bg-limestone">
      <InView className="absolute -bottom-6 -left-10 w-64 text-ink/[0.2] lg:w-[24rem]">
        <CalendarPages className="h-auto w-full" />
      </InView>
      <div className="frame relative grid gap-10 py-10 sm:py-14 lg:grid-cols-12 lg:gap-14 lg:py-20">
        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Link href={`/webinars/${w.slug}`} className="label inline-flex min-h-11 items-center text-ink-soft hover:text-ink">
              ← Back to webinar details
            </Link>
            <div className={`mt-6 grid grid-cols-[6.5rem_1fr] gap-5 p-5 text-bone sm:grid-cols-[8rem_1fr] sm:p-6 ${forest ? "bg-forest" : "bg-copper-deep"}`}>
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image src={w.portrait} alt={w.portraitAlt} fill sizes="8rem" className="object-cover object-top" />
              </div>
              <div className="flex flex-col">
                <span className="label text-bone/75">Webinar {w.number}</span>
                <h1 className="serif mt-3 text-[clamp(1.8rem,3.6vw,2.8rem)] leading-[0.95]">{w.title}</h1>
                <span className="mt-auto pt-4 text-sm text-bone/80">With {site.name}</span>
              </div>
            </div>
            <div className="mt-8">
              <ScheduleList schedule={w.schedule} />
            </div>
            <p className="mt-6 text-xs leading-relaxed text-ink-soft">{w.disclaimer}</p>
          </div>
        </aside>
        <div className="lg:col-span-7">
          <RegistrationForm defaultWebinar={w.slug} businessStages={(await getFormOptions()).businessStages} />
        </div>
      </div>
    </section>
  );
}
