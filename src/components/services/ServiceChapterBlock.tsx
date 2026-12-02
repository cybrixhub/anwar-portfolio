import { ContractSign, OfficeWindows, GrowthChart, SoldSign, FountainJets } from "@/components/visuals/DubaiScenes";
import { InView } from "@/components/visuals/InView";
import type { ServiceChapter } from "@/data/services";
import { ServiceArt } from "@/components/sections/services/ServiceArt";

type Variant = "index" | "split" | "feature" | "rows" | "trio";

function ChapterVisual({ v }: { v: Variant }) {
  switch (v) {
    case "index":
      return (
        <InView className="-z-10 absolute -left-20 bottom-0 w-56 text-ink/[0.18] lg:-left-12 lg:w-[20rem]">
          <ContractSign className="h-auto w-full" />
        </InView>
      );
    case "split":
      return (
        <InView className="-z-10 absolute -right-4 top-4 h-56 w-32 text-bone/[0.2] lg:right-[3%] lg:h-[20rem] lg:w-44">
          <OfficeWindows className="h-full w-full" />
        </InView>
      );
    case "feature":
      return (
        <InView className="-z-10 absolute -right-16 top-6 w-56 text-ink/[0.2] lg:right-[3%] lg:w-[22rem]">
          <GrowthChart className="h-auto w-full" />
        </InView>
      );
    case "rows":
      return (
        <InView className="-z-10 absolute -right-6 top-6 h-56 w-40 text-bone/[0.2] lg:right-[3%] lg:h-[20rem] lg:w-56">
          <SoldSign className="h-full w-full" />
        </InView>
      );
    case "trio":
      return (
        <InView className="-z-10 absolute inset-x-0 bottom-0 h-28 text-ink/[0.2] sm:h-40">
          <FountainJets className="h-full w-full" />
        </InView>
      );
  }
}

const surfaces: Record<Variant, { section: string; muted: string; rule: string; accent: string; dark: boolean }> = {
  index: { section: "bg-bone text-ink", muted: "text-ink-soft", rule: "border-ink/15", accent: "text-copper-deep", dark: false },
  split: { section: "bg-forest text-bone", muted: "text-bone/75", rule: "border-bone/20", accent: "text-copper-light", dark: true },
  feature: { section: "bg-limestone text-ink", muted: "text-ink-soft", rule: "border-ink/15", accent: "text-copper-deep", dark: false },
  rows: { section: "bg-ink text-bone", muted: "text-bone/75", rule: "border-bone/20", accent: "text-copper-light", dark: true },
  trio: { section: "bg-limestone-deep text-ink", muted: "text-ink-soft", rule: "border-ink/20", accent: "text-copper-deep", dark: false },
};

function Roles({ chapter, dark }: { chapter: ServiceChapter; dark: boolean }) {
  return (
    <dl className={`grid gap-px sm:grid-cols-2 ${dark ? "bg-bone/15" : "bg-ink/15"}`}>
      <div className={`p-5 ${dark ? "bg-forest-deep" : "bg-bone"}`}>
        <dt className={`label ${dark ? "text-copper-light" : "text-copper-deep"}`}>Abdullah&apos;s role</dt>
        <dd className={`mt-2 text-sm leading-relaxed ${dark ? "text-bone/85" : "text-ink"}`}>{chapter.advise}</dd>
      </div>
      <div className={`p-5 ${dark ? "bg-forest-deep" : "bg-bone"}`}>
        <dt className={`label ${dark ? "text-sage" : "text-ink-soft"}`}>Handled by specialists</dt>
        <dd className={`mt-2 text-sm leading-relaxed ${dark ? "text-bone/85" : "text-ink"}`}>{chapter.partners}</dd>
      </div>
    </dl>
  );
}

function Header({ chapter, v }: { chapter: ServiceChapter; v: Variant }) {
  const s = surfaces[v];
  return (
    <header className={`grid gap-6 border-t pt-6 lg:grid-cols-12 lg:items-end ${s.rule}`}>
      <span className={`serif outline-text text-[clamp(5rem,14vw,11rem)] leading-[0.75] lg:col-span-3 ${s.accent}`}>{chapter.index}</span>
      <div className="lg:col-span-6">
        <h2 className="serif text-[clamp(2.4rem,5.5vw,5rem)] leading-[0.95]">{chapter.title}</h2>
        <p className={`mt-4 max-w-xl text-lg leading-relaxed ${s.muted}`}>{chapter.summary}</p>
      </div>
      <p className={`label lg:col-span-3 lg:text-right ${s.muted}`}>{chapter.items.length} services</p>
    </header>
  );
}

/** One department of the catalogue. Each variant has its own composition so chapters never repeat. */
export function ServiceChapterBlock({ chapter, variant }: { chapter: ServiceChapter; variant: Variant }) {
  const s = surfaces[variant];
  const art = <ServiceArt id={chapter.id} className="h-auto w-full" />;

  let body: React.ReactNode;
  if (variant === "index") {
    body = (
      <div className="grid gap-12 lg:grid-cols-12">
        <ol className="lg:col-span-8">
          {chapter.items.map((it, i) => (
            <li key={it.title} className={`group grid grid-cols-[2.5rem_1fr] gap-4 border-b py-6 sm:grid-cols-[3.5rem_1fr_1fr] sm:gap-6 ${s.rule}`}>
              <span className={`label pt-2 ${s.accent}`}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="serif text-2xl leading-tight transition-transform duration-500 group-hover:translate-x-1 sm:text-3xl">{it.title}</h3>
              <p className={`col-start-2 leading-relaxed sm:col-start-3 ${s.muted}`}>{it.description}</p>
            </li>
          ))}
        </ol>
        <div className="flex flex-col gap-8 lg:col-span-4">
          <div className="border border-ink/12 p-6 text-copper-deep">{art}</div>
          <Roles chapter={chapter} dark={false} />
        </div>
      </div>
    );
  } else if (variant === "split") {
    body = (
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-4">
          <div className="bg-forest-deep p-8 text-copper-light">{art}</div>
          <Roles chapter={chapter} dark />
        </div>
        <ul className="grid gap-px self-start bg-bone/15 sm:grid-cols-2 lg:col-span-8">
          {chapter.items.map((it) => (
            <li key={it.title} className="group bg-forest p-6 transition-colors duration-500 hover:bg-forest-soft sm:p-8">
              <h3 className="serif text-2xl leading-tight sm:text-3xl">{it.title}</h3>
              <p className="mt-3 leading-relaxed text-bone/75">{it.description}</p>
            </li>
          ))}
        </ul>
      </div>
    );
  } else if (variant === "feature") {
    const [first, ...rest] = chapter.items;
    body = (
      <div className="grid gap-10 lg:grid-cols-12">
        <article className="bg-bone p-7 ring-1 ring-ink/10 sm:p-10 lg:col-span-7">
          <p className="label text-copper-deep">Featured</p>
          <h3 className="serif mt-4 text-[clamp(2rem,4vw,3.4rem)] leading-[1]">{first.title}</h3>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink-soft">{first.description}</p>
          <div className="mt-8 max-w-sm text-copper-deep">{art}</div>
        </article>
        <div className="flex flex-col gap-8 lg:col-span-5">
          <ul className={`border-t ${s.rule}`}>
            {rest.map((it) => (
              <li key={it.title} className={`border-b py-5 ${s.rule}`}>
                <h3 className="serif text-2xl leading-tight">{it.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{it.description}</p>
              </li>
            ))}
          </ul>
          <Roles chapter={chapter} dark={false} />
        </div>
      </div>
    );
  } else if (variant === "rows") {
    body = (
      <div className="flex flex-col gap-10">
        <ul className={`border-t ${s.rule}`}>
          {chapter.items.map((it, i) => (
            <li key={it.title} className={`group grid gap-3 border-b py-7 md:grid-cols-12 md:items-baseline md:gap-6 ${s.rule}`}>
              <span className={`label md:col-span-1 ${s.accent}`}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="serif text-[clamp(1.9rem,3.6vw,3rem)] leading-none transition-colors duration-500 group-hover:text-copper-light md:col-span-5">
                {it.title}
              </h3>
              <p className="leading-relaxed text-bone/75 md:col-span-6">{it.description}</p>
            </li>
          ))}
        </ul>
        <div className="grid gap-8 md:grid-cols-12 md:items-center">
          <div className="max-w-xs text-copper-light md:col-span-3">{art}</div>
          <div className="md:col-span-9">
            <Roles chapter={chapter} dark />
          </div>
        </div>
      </div>
    );
  } else {
    body = (
      <div className="flex flex-col gap-10">
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {chapter.items.map((it, i) => (
            <li key={it.title} className="flex flex-col bg-bone p-7 ring-1 ring-ink/10 transition-transform duration-500 hover:-translate-y-1">
              <span className="serif text-5xl text-copper-deep">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="serif mt-6 text-2xl leading-tight sm:text-3xl">{it.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{it.description}</p>
            </li>
          ))}
        </ul>
        <div className="grid gap-8 md:grid-cols-12 md:items-center">
          <div className="max-w-xs text-copper-deep md:col-span-3">{art}</div>
          <div className="md:col-span-9">
            <Roles chapter={chapter} dark={false} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <section id={chapter.id} aria-label={chapter.title} className={`relative isolate scroll-mt-32 overflow-hidden py-12 sm:py-16 ${s.section}`}>
      <ChapterVisual v={variant} />
      <div className="frame">
        <Header chapter={chapter} v={variant} />
        <div className="mt-12">{body}</div>
      </div>
    </section>
  );
}
