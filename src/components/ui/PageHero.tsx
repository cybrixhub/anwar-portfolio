import { DubaiSkyline } from "@/components/visuals/RealEstateVisuals";
import { InView } from "@/components/visuals/InView";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  tone?: "light" | "dark";
  aside?: React.ReactNode;
  children?: React.ReactNode;
  /** Decorative visual for this page; defaults to the Dubai skyline band */
  visual?: React.ReactNode;
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** Opening for inner pages: oversized title with a masked entrance, intro and an optional aside. */
export function PageHero({ eyebrow, title, intro, tone = "light", aside, children, visual }: Props) {
  const dark = tone === "dark";
  return (
    <section className={`relative overflow-hidden ${dark ? "bg-forest text-bone" : "bg-limestone text-ink"}`}>
      <div aria-hidden className={`absolute inset-0 ${dark ? "facade" : "facade-dark"}`} />
      {visual ?? (
        <InView className={`absolute inset-x-0 bottom-0 h-28 sm:h-40 ${dark ? "text-bone/[0.2]" : "text-ink/[0.22]"}`}>
          <DubaiSkyline className="h-full w-full" />
        </InView>
      )}
      <div className="frame relative grid gap-10 pb-12 pt-10 sm:pb-14 sm:pt-12 lg:grid-cols-12 lg:items-end lg:pb-16 lg:pt-16">
        <div className={aside ? "lg:col-span-8" : "lg:col-span-11"}>
          <p className={`label fade-up flex items-center gap-3 ${dark ? "text-sage" : "text-copper-deep"}`} style={d(50)}>
            <span aria-hidden className={`h-px w-8 ${dark ? "bg-sage" : "bg-copper-deep"}`} />
            {eyebrow}
          </p>
          <h1 className="serif mt-6 text-[clamp(2.7rem,9vw,8.2rem)] leading-[0.9]">
            <span className="line-mask">
              <span style={d(120)}>{title}</span>
            </span>
          </h1>
          {intro && (
            <div className={`fade-up mt-8 max-w-2xl text-base leading-relaxed sm:text-lg ${dark ? "text-bone/85" : "text-ink-soft"}`} style={d(400)}>
              {intro}
            </div>
          )}
          {children}
        </div>
        {aside && (
          <div className="fade-up lg:col-span-4" style={d(550)}>
            {aside}
          </div>
        )}
      </div>
    </section>
  );
}
