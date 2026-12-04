"use client";

import { useId, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { submitForm } from "@/lib/submitForm";
import { readJobApplication, validateJobApplication, type FieldErrors } from "@/lib/validation";
import { Field, Honeypot, failureCopy, useFieldStyles, type Tone } from "./fields";

type Status = "idle" | "loading" | "sent" | "not_configured" | "failed";

/**
 * Broker application. Used inside a role's detail drawer (role fixed) and as the talent-pool form.
 * Success is shown only when /api/forms confirms the submission was stored.
 */
export type ApplyOptions = { roles: { id: string; title: string }[]; experienceLevels: string[]; brnStatuses: string[]; visaStatuses: string[] };

export function ApplyForm({
  role = "talent-pool",
  tone = "light",
  onDone,
  options,
}: {
  role?: string;
  tone?: Tone;
  onDone?: () => void;
  options: ApplyOptions;
}) {
  const { roles, experienceLevels, brnStatuses, visaStatuses } = options;
  const uid = useId().replace(/:/g, "");
  const p = `apply-${uid}-`;
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const { control, aria } = useFieldStyles(errors, tone, p);
  const dark = tone === "dark";
  const job = roles.find((j) => j.id === role);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form));
    const data = readJobApplication(raw);
    const found = validateJobApplication(data, { jobIds: roles.map((r) => r.id), experienceLevels, brnStatuses, visaStatuses });
    setErrors(found);
    if (Object.keys(found).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }
    setStatus("loading");
    const result = await submitForm("job_application", data, String(raw.website ?? ""));
    if (result.ok) setStatus("sent");
    else if (result.code === "invalid") {
      setErrors(result.errors);
      setStatus("idle");
    } else setStatus(result.code === "not_configured" ? "not_configured" : "failed");
  };

  if (status === "sent") {
    return (
      <div role="status" className={`p-8 sm:p-10 ${dark ? "bg-bone text-ink" : "bg-forest text-bone"}`}>
        <span className="grid size-14 place-items-center rounded-full bg-copper text-bone">
          <Check aria-hidden className="size-6" />
        </span>
        <p className="serif mt-6 text-4xl leading-tight">Application received.</p>
        <p className={`mt-3 max-w-md leading-relaxed ${dark ? "text-ink-soft" : "text-bone/85"}`}>
          Thank you. Your details{job ? ` for ${job.title}` : ""} have been saved. If there&apos;s a fit, you&apos;ll be contacted
          about an introduction to a brokerage.
        </p>
        {onDone && (
          <button type="button" onClick={onDone} className="mt-6 inline-flex min-h-12 items-center rounded-full bg-copper px-6 text-sm text-bone hover:bg-copper-deep">
            Back to roles
          </button>
        )}
      </div>
    );
  }

  const select = (name: string) => `${control(name)} appearance-none`;

  return (
    <form noValidate onSubmit={onSubmit} className="relative">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${p}role`} label="Role" error={errors.role} tone={tone} className="sm:col-span-2">
          <select id={`${p}role`} name="role" defaultValue={role} className={select("role")} {...aria("role")}>
            <option value="talent-pool">Any suitable role (talent pool)</option>
            {roles.map((j) => (
              <option key={j.id} value={j.id}>
                {j.title}
              </option>
            ))}
          </select>
        </Field>
        <Field id={`${p}fullName`} label="Full name" error={errors.fullName} tone={tone} className="sm:col-span-2">
          <input id={`${p}fullName`} name="fullName" autoComplete="name" className={control("fullName")} {...aria("fullName")} />
        </Field>
        <Field id={`${p}email`} label="Email" error={errors.email} tone={tone}>
          <input id={`${p}email`} name="email" type="email" inputMode="email" autoComplete="email" className={control("email")} {...aria("email")} />
        </Field>
        <Field id={`${p}phone`} label="Phone / WhatsApp" error={errors.phone} tone={tone}>
          <input id={`${p}phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+971 …" className={control("phone")} {...aria("phone")} />
        </Field>
        <Field id={`${p}experience`} label="Real estate experience" error={errors.experience} tone={tone}>
          <select id={`${p}experience`} name="experience" defaultValue="" className={select("experience")} {...aria("experience")}>
            <option value="" disabled>
              Choose one
            </option>
            {experienceLevels.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </Field>
        <Field id={`${p}brn`} label="RERA BRN status" error={errors.brn} tone={tone}>
          <select id={`${p}brn`} name="brn" defaultValue="" className={select("brn")} {...aria("brn")}>
            <option value="" disabled>
              Choose one
            </option>
            {brnStatuses.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </Field>
        <Field id={`${p}visa`} label="Visa status" error={errors.visa} tone={tone}>
          <select id={`${p}visa`} name="visa" defaultValue="" className={select("visa")} {...aria("visa")}>
            <option value="" disabled>
              Choose one
            </option>
            {visaStatuses.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </Field>
        <Field id={`${p}languages`} label="Languages (optional)" error={errors.languages} tone={tone}>
          <input id={`${p}languages`} name="languages" placeholder="English, Arabic …" className={control("languages")} {...aria("languages")} />
        </Field>
        <Field id={`${p}areas`} label="Communities you know best (optional)" error={errors.areas} tone={tone} className="sm:col-span-2">
          <input id={`${p}areas`} name="areas" placeholder="Dubai Marina, JVC …" className={control("areas")} {...aria("areas")} />
        </Field>
        <Field
          id={`${p}profileUrl`}
          label="LinkedIn or CV link (optional)"
          hint="A LinkedIn profile or a shared Google Drive / Dropbox link to your CV."
          error={errors.profileUrl}
          tone={tone}
          className="sm:col-span-2"
        >
          <input id={`${p}profileUrl`} name="profileUrl" type="url" inputMode="url" placeholder="https://" className={control("profileUrl")} {...aria("profileUrl")} />
        </Field>
        <Field id={`${p}message`} label="Anything else? (optional)" error={errors.message} tone={tone} className="sm:col-span-2">
          <textarea id={`${p}message`} name="message" rows={3} className={`${control("message")} resize-y`} {...aria("message")} />
        </Field>
      </div>

      <label className={`mt-6 flex cursor-pointer items-start gap-3 text-sm leading-relaxed ${dark ? "text-bone/85" : "text-ink"}`}>
        <input type="checkbox" name="consent" className="mt-0.5 size-5 shrink-0 accent-copper" {...aria("consent")} />
        <span>I agree to be contacted about broker roles and to my details being shared with brokerages for this purpose.</span>
      </label>
      {errors.consent && (
        <p id={`${p}consent-error`} role="alert" className={`mt-2 text-sm ${dark ? "text-[#f2a593]" : "text-[#a33a2b]"}`}>
          {errors.consent}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-7 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-copper px-8 text-sm font-medium text-bone transition-colors hover:bg-copper-deep disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {status === "loading" ? (
          <>
            <Loader2 aria-hidden className="size-4 animate-spin" /> Sending your application…
          </>
        ) : (
          "Submit application"
        )}
      </button>

      <div aria-live="polite">
        {(status === "not_configured" || status === "failed") && (
          <div role="alert" className={`mt-6 border-l-2 border-copper p-4 text-sm ${dark ? "bg-forest-deep/70" : "bg-limestone"}`}>
            <p className={`font-medium ${dark ? "text-bone" : "text-ink"}`}>{failureCopy[status].title}</p>
            <p className={`mt-1 ${dark ? "text-bone/75" : "text-ink-soft"}`}>{failureCopy[status].body}</p>
          </div>
        )}
      </div>
    </form>
  );
}
