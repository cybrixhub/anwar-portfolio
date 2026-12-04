"use client";

import { saveJob } from "@/app/admin/actions";
import type { Job } from "@/lib/server/data";
import { AdminField, FormMessage, SubmitButton, inputCls, useAdminForm } from "./ui";

type Props = {
  job?: Job;
  categories: { id: string; label: string }[];
  experienceLevels: string[];
  areas: string[];
  types: readonly string[];
  brnOptions: readonly string[];
  justCreated?: boolean;
};

export function JobForm({ job, categories, experienceLevels, areas, types, brnOptions, justCreated }: Props) {
  const { state, onSubmit, pending } = useAdminForm(saveJob, justCreated ? { ok: true, message: "Job created. It is now live on the careers page." } : undefined);
  const e = state?.errors ?? {};
  const inv = (k: string) => ({ "aria-invalid": e[k] ? true : undefined });
  // Keep options that an older job uses even if they were removed from the lists later.
  const levels = job && !experienceLevels.includes(job.experience) ? [job.experience, ...experienceLevels] : experienceLevels;
  const allAreas = [...new Set([...areas, "Dubai-wide", ...(job?.areas ?? [])])];

  return (
    <form method="post" onSubmit={onSubmit} className="mt-8 space-y-6" noValidate>
      {job && <input type="hidden" name="id" value={job.id} />}

      <section className="rounded-3xl bg-bone p-5 ring-1 ring-ink/10 sm:p-8">
        <h2 className="serif text-2xl">The role</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <AdminField name="title" label="Job title" error={e.title} className="sm:col-span-2">
            <input id="f-title" name="title" defaultValue={job?.title} placeholder="e.g. Off-Plan Sales Broker" className={inputCls} {...inv("title")} />
          </AdminField>
          <AdminField name="category" label="Speciality" error={e.category}>
            <select id="f-category" name="category" defaultValue={job?.category ?? ""} className={inputCls} {...inv("category")}>
              <option value="" disabled>
                Choose one
              </option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </AdminField>
          <AdminField name="experience" label="Experience" error={e.experience}>
            <select id="f-experience" name="experience" defaultValue={job?.experience ?? ""} className={inputCls} {...inv("experience")}>
              <option value="" disabled>
                Choose one
              </option>
              {levels.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </AdminField>
          <AdminField name="openings" label="People needed" hint="How many brokers to hire for this role. Leave empty to hide the number." error={e.openings}>
            <input id="f-openings" name="openings" type="number" min={1} max={500} inputMode="numeric" defaultValue={job?.openings ?? ""} className={inputCls} {...inv("openings")} />
          </AdminField>
          <AdminField name="status" label="Status" hint="Closed roles are hidden from the careers page.">
            <select id="f-status" name="status" defaultValue={job?.status ?? "open"} className={inputCls}>
              <option value="open">Open — show on website</option>
              <option value="closed">Closed — hide from website</option>
            </select>
          </AdminField>
          <AdminField name="type" label="Employment type">
            <select id="f-type" name="type" defaultValue={job?.type ?? types[0]} className={inputCls}>
              {types.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </AdminField>
          <AdminField name="brn" label="RERA BRN">
            <select id="f-brn" name="brn" defaultValue={job?.brn ?? brnOptions[1]} className={inputCls}>
              {brnOptions.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </AdminField>
          <AdminField name="package" label="Package" hint="Structure only, e.g. “Commission-based” or “Basic + commission”.">
            <input id="f-package" name="package" defaultValue={job?.package ?? "Commission-based"} className={inputCls} />
          </AdminField>
          <AdminField name="languages" label="Languages" hint="Separate with commas.">
            <input id="f-languages" name="languages" defaultValue={job?.languages.join(", ")} placeholder="English, Arabic" className={inputCls} />
          </AdminField>
        </div>
        <fieldset className="mt-6">
          <legend className="text-sm font-medium text-ink">Communities</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {allAreas.map((a) => (
              <label key={a} className="cursor-pointer">
                <input type="checkbox" name="areas" value={a} defaultChecked={job?.areas.includes(a)} className="peer sr-only" />
                <span className="inline-flex min-h-10 items-center rounded-full bg-limestone px-4 text-sm ring-1 ring-ink/10 transition peer-checked:bg-forest peer-checked:text-bone peer-focus-visible:ring-2 peer-focus-visible:ring-copper">
                  {a}
                </span>
              </label>
            ))}
          </div>
          {e.areas && (
            <p role="alert" className="mt-1.5 text-sm text-[#a33a2b]">
              {e.areas}
            </p>
          )}
        </fieldset>
      </section>

      <section className="rounded-3xl bg-bone p-5 ring-1 ring-ink/10 sm:p-8">
        <h2 className="serif text-2xl">Description & requirements</h2>
        <div className="mt-6 grid gap-5">
          <AdminField name="summary" label="Summary" error={e.summary}>
            <textarea id="f-summary" name="summary" rows={3} defaultValue={job?.summary} className={`${inputCls} resize-y`} {...inv("summary")} />
          </AdminField>
          <AdminField name="responsibilities" label="Responsibilities" hint="One per line.">
            <textarea id="f-responsibilities" name="responsibilities" rows={6} defaultValue={job?.responsibilities.join("\n")} className={`${inputCls} resize-y`} />
          </AdminField>
          <AdminField name="requirements" label="Requirements" hint="One per line.">
            <textarea id="f-requirements" name="requirements" rows={6} defaultValue={job?.requirements.join("\n")} className={`${inputCls} resize-y`} />
          </AdminField>
        </div>
      </section>

      <div className="sticky bottom-4 z-10 flex flex-col gap-3 rounded-3xl bg-bone p-4 shadow-xl ring-1 ring-ink/10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1 [&_p]:!mt-0">
          <FormMessage state={state} />
          {!state?.message && <p className="px-2 text-sm text-ink-soft">Changes go live on the careers page as soon as you save.</p>}
        </div>
        <SubmitButton pending={pending} className="!bg-copper hover:!bg-copper-deep">{job ? "Save changes" : "Publish job"}</SubmitButton>
      </div>
    </form>
  );
}
