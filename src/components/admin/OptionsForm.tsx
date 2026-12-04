"use client";

import { saveOptions } from "@/app/admin/actions";
import type { FormOptions } from "@/lib/server/data";
import { SaveBar } from "./ContentForm";
import { AdminField, inputCls, useAdminForm } from "./ui";

const groups: { title: string; fields: { key: keyof FormOptions; label: string; hint: string }[] }[] = [
  {
    title: "Careers forms",
    fields: [
      { key: "experienceLevels", label: "Experience levels", hint: "Broker application form and job filters." },
      { key: "brnStatuses", label: "RERA BRN status", hint: "Broker application form." },
      { key: "visaStatuses", label: "Visa status", hint: "Broker application form." },
      { key: "hiringSizes", label: "How many brokers?", hint: "Brokerage hiring request form." },
      { key: "areas", label: "Dubai communities", hint: "Area filter on the careers page and community choices for jobs." },
    ],
  },
  {
    title: "Consultation & webinars",
    fields: [
      { key: "consultationStages", label: "Business stage — contact letter", hint: "The “stage” choices in the contact page letter." },
      { key: "businessStages", label: "Business stage — webinar sign-up", hint: "Webinar registration form." },
    ],
  },
];

export function OptionsForm({ options }: { options: FormOptions }) {
  const { state, onSubmit, pending } = useAdminForm(saveOptions);
  const e = state?.errors ?? {};
  return (
    <form method="post" onSubmit={onSubmit} noValidate className="mt-8 space-y-6">
      {groups.map((g) => (
        <section key={g.title} className="rounded-3xl bg-bone p-5 ring-1 ring-ink/10 sm:p-8">
          <h2 className="serif text-2xl">{g.title}</h2>
          <p className="mt-1 text-sm text-ink-soft">One option per line. The order here is the order in the dropdown.</p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {g.fields.map((f) => (
              <AdminField key={f.key} name={f.key} label={f.label} hint={f.hint} error={e[f.key]}>
                <textarea
                  id={`f-${f.key}`}
                  name={f.key}
                  rows={Math.max(4, options[f.key].length + 1)}
                  defaultValue={options[f.key].join("\n")}
                  aria-invalid={e[f.key] ? true : undefined}
                  className={`${inputCls} resize-y leading-7`}
                />
              </AdminField>
            ))}
          </div>
        </section>
      ))}
      <SaveBar pending={pending} state={state} label="Save options" />
    </form>
  );
}
