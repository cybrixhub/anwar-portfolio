"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import {
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  Briefcase,
  Building2,
  ClipboardList,
  Gem,
  GraduationCap,
  KeyRound,
  Link2,
  MapPin,
  Megaphone,
  Search,
  Store,
  Users,
  X,
} from "lucide-react";
import { jobCategories } from "@/data/brokerJobs";
import type { Opportunity } from "@/lib/club/db";
import { ApplyForm, type ApplyOptions } from "./ApplyForm";

type BrokerJob = Opportunity;

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  offplan: Building2,
  secondary: KeyRound,
  leasing: ClipboardList,
  commercial: Store,
  luxury: Gem,
  management: Briefcase,
  leadership: Users,
  support: Megaphone,
  entry: GraduationCap,
};
const catLabel = (id: string) => jobCategories.find((c) => c.id === id)?.label ?? id;
const SAVED_KEY = "broker-saved-roles";
const ease = [0.16, 1, 0.3, 1] as const;

function readSaved(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(SAVED_KEY) ?? "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

/** Searchable, filterable board of broker roles with a detail drawer and an application form per role. */
export function JobBoard({ jobs: brokerJobs, areas, options }: { jobs: Opportunity[]; areas: string[]; options: ApplyOptions }) {
  const { experienceLevels } = options;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [area, setArea] = useState("");
  const [experience, setExperience] = useState("");
  const [brn, setBrn] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);

  // Saved roles and a shared #role-… link are restored after hydration
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only state, read once on mount
    setSaved(readSaved());
    const fromHash = () => {
      const id = location.hash.match(/^#role-(.+)$/)?.[1];
      if (id && brokerJobs.some((j) => j.id === id)) setOpenId(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- read once on mount
  }, []);

  const toggleSave = (id: string) =>
    setSaved((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(SAVED_KEY, JSON.stringify(next));
      } catch {
        /* storage unavailable: keep it for this visit only */
      }
      return next;
    });

  const counts = useMemo(() => Object.fromEntries(jobCategories.map((c) => [c.id, brokerJobs.filter((j) => j.category === c.id).length])), [brokerJobs]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return brokerJobs.filter((j) => {
      if (category && j.category !== category) return false;
      if (area && !j.areas.includes(area) && !j.areas.includes("Dubai-wide")) return false;
      if (experience && j.experience !== experience) return false;
      if (brn === "no-brn" && j.brn === "BRN required") return false;
      if (savedOnly && !saved.includes(j.id)) return false;
      if (!q) return true;
      return [j.title, j.companyName, j.summary, catLabel(j.category), ...j.areas, ...j.languages].join(" ").toLowerCase().includes(q);
    });
  }, [brokerJobs, query, category, area, experience, brn, savedOnly, saved]);

  const filtered = Boolean(query || category || area || experience || brn || savedOnly);
  const reset = () => {
    setQuery("");
    setCategory("");
    setArea("");
    setExperience("");
    setBrn("");
    setSavedOnly(false);
  };

  const open = useCallback((id: string) => {
    setOpenId(id);
    history.replaceState(null, "", `#role-${id}`);
  }, []);
  const close = useCallback(() => {
    setOpenId(null);
    history.replaceState(null, "", location.pathname + location.search);
  }, []);

  const selectCls =
    "h-12 w-full appearance-none rounded-full border border-ink/20 bg-bone px-5 pr-9 text-sm text-ink transition-colors hover:border-ink/40 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20";

  return (
    <div>
      {/* Specialities */}
      <ul className="grid grid-cols-2 gap-px overflow-hidden border border-ink/12 bg-ink/12 sm:grid-cols-3 lg:grid-cols-9">
        {jobCategories.map((c, i) => {
          const Icon = icons[c.id] ?? Briefcase;
          const active = category === c.id;
          return (
            <m.li
              key={c.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: i * 0.05, ease }}
              className="last:col-span-2 sm:last:col-span-1"
            >
              <button
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(active ? "" : c.id)}
                className={`group flex h-full w-full flex-col items-start gap-6 p-4 text-left transition-colors duration-500 sm:p-5 ${
                  active ? "bg-forest text-bone" : "bg-bone text-ink hover:bg-limestone"
                }`}
              >
                <span className={`grid size-10 place-items-center rounded-full border transition-colors ${active ? "border-copper-light text-copper-light" : "border-ink/20 text-copper-deep group-hover:border-copper"}`}>
                  <Icon className="size-4" />
                </span>
                <span>
                  <span className="block text-sm font-medium leading-snug">{c.label}</span>
                  <span className={`label mt-1 block ${active ? "text-bone/70" : "text-ink-soft"}`}>
                    {counts[c.id]} {counts[c.id] === 1 ? "role" : "roles"}
                  </span>
                </span>
              </button>
            </m.li>
          );
        })}
      </ul>

      {/* Toolbar */}
      <div className="sticky top-16 z-20 -mx-5 mt-10 border-y border-ink/10 bg-bone/90 px-5 py-4 backdrop-blur-md md:-mx-12 md:px-12 lg:top-20">
        <div className="grid gap-3 md:grid-cols-[1fr_auto] lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))_auto]">
          <label className="relative md:col-span-2 lg:col-span-1">
            <span className="sr-only">Search roles</span>
            <Search aria-hidden className="pointer-events-none absolute left-5 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search role, community or language"
              className="h-12 w-full rounded-full border border-ink/20 bg-bone pl-12 pr-5 text-sm text-ink placeholder:text-ink/45 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
            />
          </label>
          <div className="grid grid-cols-2 gap-3 md:col-span-2 lg:contents">
            <label>
              <span className="sr-only">Community</span>
              <select value={area} onChange={(e) => setArea(e.target.value)} className={selectCls}>
                <option value="">All communities</option>
                {areas.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
            </label>
            <label>
              <span className="sr-only">Experience</span>
              <select value={experience} onChange={(e) => setExperience(e.target.value)} className={selectCls}>
                <option value="">Any experience</option>
                {experienceLevels.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <label className="col-span-2 lg:col-span-1">
              <span className="sr-only">BRN</span>
              <select value={brn} onChange={(e) => setBrn(e.target.value)} className={selectCls}>
                <option value="">BRN: any</option>
                <option value="no-brn">No BRN yet — open to me</option>
              </select>
            </label>
          </div>
          <button
            type="button"
            aria-pressed={savedOnly}
            onClick={() => setSavedOnly((s) => !s)}
            className={`inline-flex h-12 items-center justify-center gap-2 rounded-full border px-5 text-sm transition-colors md:col-span-2 lg:col-span-1 ${
              savedOnly ? "border-forest bg-forest text-bone" : "border-ink/20 text-ink hover:border-ink/40"
            }`}
          >
            <Bookmark aria-hidden className="size-4" /> Saved ({saved.length})
          </button>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-baseline justify-between gap-3">
        <p aria-live="polite" className="label text-ink-soft">
          {results.length} {results.length === 1 ? "role" : "roles"}
          {category && <> · {catLabel(category)}</>}
          {area && <> · {area}</>}
        </p>
        {filtered && (
          <button type="button" onClick={reset} className="label border-b border-copper-deep text-copper-deep">
            Clear filters
          </button>
        )}
      </div>

      {/* Results */}
      <ul className="mt-6 grid gap-4 lg:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {results.map((j, i) => (
            <m.li
              key={j.id}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
              transition={{ duration: 0.6, delay: Math.min(i, 6) * 0.05, ease }}
            >
              <JobCard job={j} saved={saved.includes(j.id)} onSave={() => toggleSave(j.id)} onOpen={() => open(j.id)} />
            </m.li>
          ))}
        </AnimatePresence>
      </ul>
      {results.length === 0 && (
        <div className="mt-6 border border-dashed border-ink/25 p-10 text-center">
          <p className="serif text-3xl text-ink">No roles match these filters.</p>
          <p className="mt-2 text-sm text-ink-soft">Try clearing a filter, or join the talent pool and be considered for new roles.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={reset} className="inline-flex min-h-12 items-center rounded-full border border-ink/25 px-6 text-sm hover:border-ink">
              Clear filters
            </button>
            <a href="#talent-pool" className="inline-flex min-h-12 items-center rounded-full bg-forest px-6 text-sm text-bone hover:bg-copper-deep">
              Join the talent pool
            </a>
          </div>
        </div>
      )}

      <JobDrawer options={options} job={brokerJobs.find((j) => j.id === openId) ?? null} saved={openId ? saved.includes(openId) : false} onSave={() => openId && toggleSave(openId)} onClose={close} />
    </div>
  );
}

function Chip({ children, accent = false }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs ${accent ? "bg-copper/12 text-copper-deep" : "bg-limestone text-ink-soft"}`}>{children}</span>
  );
}

function JobCard({ job, saved, onSave, onOpen }: { job: BrokerJob; saved: boolean; onSave: () => void; onOpen: () => void }) {
  const Icon = icons[job.category] ?? Briefcase;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden bg-bone p-6 ring-1 ring-ink/12 transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgb(23_45_41/0.45)] sm:p-8">
      <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-copper transition-transform duration-700 group-hover:scale-x-100" />
      <div className="flex items-start justify-between gap-4">
        <p className="label flex items-center gap-2 text-copper-deep">
          <Icon className="size-3.5" /> {catLabel(job.category)}
        </p>
        <button
          type="button"
          onClick={onSave}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${job.title} from saved roles` : `Save ${job.title}`}
          className={`relative z-10 grid size-11 shrink-0 place-items-center rounded-full border transition-colors ${saved ? "border-copper bg-copper text-bone" : "border-ink/20 text-ink hover:border-copper"}`}
        >
          {saved ? <BookmarkCheck aria-hidden className="size-4" /> : <Bookmark aria-hidden className="size-4" />}
        </button>
      </div>
      <h3 className="serif mt-4 text-[clamp(1.8rem,3vw,2.4rem)] leading-[1.02] text-ink">
        <button type="button" onClick={onOpen} className="text-left after:absolute after:inset-0">
          {job.title}
        </button>
      </h3>
      {job.companyName && <p className="mt-2 text-sm text-ink">{job.companyName}</p>}
      <p className="mt-3 flex items-start gap-2 text-sm text-ink-soft">
        <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-deep" /> {job.areas.join(" · ")}
      </p>
      <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-ink-soft">{job.summary}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {job.featured && <Chip accent>Featured</Chip>}
        {job.openings ? <Chip accent>{job.openings === 1 ? "1 opening" : `${job.openings} openings`}</Chip> : null}
        <Chip>{job.experience}</Chip>
        <Chip>{job.package}</Chip>
        <Chip accent>{job.brn}</Chip>
        <Chip>{job.type}</Chip>
      </div>
      <span className="mt-auto flex items-center gap-2 pt-7 text-sm font-medium text-forest">
        View role &amp; apply
        <ArrowUpRight aria-hidden className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </article>
  );
}

function JobDrawer({
  job,
  saved,
  onSave,
  onClose,
  options,
}: {
  job: BrokerJob | null;
  saved: boolean;
  onSave: () => void;
  onClose: () => void;
  options: ApplyOptions;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!job) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])');
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, [job, onClose]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <AnimatePresence>
      {job && (
        <m.div key="drawer" className="fixed inset-0 z-50" initial={{ opacity: 1 }} exit={{ opacity: 1 }}>
          <m.div
            className="absolute inset-0 bg-forest-deep/60 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          />
          <m.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
            className="absolute inset-y-0 right-0 flex w-full max-w-2xl flex-col bg-bone shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-center justify-between gap-3 border-b border-ink/10 px-5 py-4 sm:px-8">
              <p className="label text-copper-deep">{catLabel(job.category)}</p>
              <div className="flex items-center gap-2">
                <button type="button" onClick={copy} className="inline-flex h-11 items-center gap-2 rounded-full border border-ink/20 px-4 text-xs text-ink hover:border-ink/50">
                  <Link2 aria-hidden className="size-4" /> {copied ? "Link copied" : "Copy link"}
                </button>
                <button
                  type="button"
                  onClick={onSave}
                  aria-pressed={saved}
                  aria-label={saved ? "Remove from saved roles" : "Save role"}
                  className={`grid size-11 place-items-center rounded-full border ${saved ? "border-copper bg-copper text-bone" : "border-ink/20 text-ink hover:border-copper"}`}
                >
                  {saved ? <BookmarkCheck aria-hidden className="size-4" /> : <Bookmark aria-hidden className="size-4" />}
                </button>
                <button ref={closeRef} type="button" onClick={onClose} aria-label="Close role details" className="grid size-11 place-items-center rounded-full bg-forest text-bone hover:bg-copper-deep">
                  <X aria-hidden className="size-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-12 pt-8 sm:px-8">
              <m.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25, ease }}>
                <h2 id="drawer-title" className="serif text-[clamp(2.4rem,6vw,3.6rem)] leading-[0.98] text-ink">
                  {job.title}
                </h2>
                {job.companyName && <p className="mt-3 text-lg text-ink">{job.companyName}</p>}
                <p className="mt-4 flex items-start gap-2 text-sm text-ink-soft">
                  <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-deep" /> {job.areas.join(" · ")}
                </p>
                <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden bg-ink/10 ring-1 ring-ink/10 sm:grid-cols-4">
                  {[
                    ["Experience", job.experience],
                    ["Package", job.package],
                    ["Licence", job.brn],
                    ["Type", job.type],
                    ...(job.openings ? [["Openings", String(job.openings)]] : []),
                  ].map(([k, v]) => (
                    <div key={k} className="bg-bone p-4">
                      <dt className="label text-ink-soft">{k}</dt>
                      <dd className="mt-2 text-sm font-medium text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-8 text-lg leading-relaxed text-ink">{job.summary}</p>

                <div className="mt-10 grid gap-10 sm:grid-cols-2">
                  <div>
                    <h3 className="label text-copper-deep">What you&apos;ll do</h3>
                    <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft">
                      {job.responsibilities.map((r) => (
                        <li key={r} className="flex gap-3">
                          <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-copper" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="label text-copper-deep">What you&apos;ll need</h3>
                    <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft">
                      {job.requirements.map((r) => (
                        <li key={r} className="flex gap-3">
                          <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-forest" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <p className="mt-8 text-sm text-ink-soft">
                  <span className="font-medium text-ink">Languages:</span> {job.languages.join(" · ")}
                </p>
                <p className="mt-3 border-l-2 border-copper bg-limestone p-4 text-xs leading-relaxed text-ink-soft">
                  {job.companyId
                    ? "Posted by a company the club has approved. The company confirms the exact package, commission split and start date."
                    : "This is a role profile from brokerages in Abdullah's real estate network. The exact package, commission split and start date are confirmed by the hiring brokerage at interview."}
                </p>

                <div className="mt-12 border-t border-ink/12 pt-10">
                  {job.companyId ? (
                    <>
                      <h3 className="serif text-3xl text-ink sm:text-4xl">Apply as a member</h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
                        This company hires through the club. Approved members apply with their profile, and their details go only to this company.
                      </p>
                      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                        <a href="/join" className="inline-flex min-h-12 items-center justify-center rounded-full bg-forest px-7 text-sm font-medium text-bone hover:bg-copper-deep">
                          Become a member
                        </a>
                        <a
                          href={`/login?next=/club/opportunities/${job.id}`}
                          className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink/25 px-7 text-sm hover:border-ink"
                        >
                          Sign in and apply
                        </a>
                      </div>
                    </>
                  ) : (
                    <>
                      <h3 className="serif text-3xl text-ink sm:text-4xl">Apply for this role</h3>
                      <p className="mt-2 text-sm text-ink-soft">Takes about two minutes. All fields are required unless marked optional.</p>
                      <div className="mt-8">
                        <ApplyForm key={job.id} role={job.id} onDone={onClose} options={options} />
                      </div>
                    </>
                  )}
                </div>
              </m.div>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
