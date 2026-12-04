"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { submitForm } from "@/lib/submitForm";
import { readEmployerRequest, validateEmployerRequest, type FieldErrors } from "@/lib/validation";
import { Field, Honeypot, failureCopy, useFieldStyles } from "./fields";

type Status = "idle" | "loading" | "sent" | "not_configured" | "failed";

/** Brokerages tell us which brokers they need. Success only when /api/forms confirms it was stored. */
export function EmployerForm({ hiringSizes }: { hiringSizes: string[] }) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const { control, aria } = useFieldStyles(errors, "light", "emp-");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form));
    const data = readEmployerRequest(raw);
    const found = validateEmployerRequest(data, hiringSizes);
    setErrors(found);
    if (Object.keys(found).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }
    setStatus("loading");
    const result = await submitForm("broker_hiring", data, String(raw.website ?? ""));
    if (result.ok) setStatus("sent");
    else if (result.code === "invalid") {
      setErrors(result.errors);
      setStatus("idle");
    } else setStatus(result.code === "not_configured" ? "not_configured" : "failed");
  };

  if (status === "sent") {
    return (
      <div role="status" className="bg-forest p-8 text-bone sm:p-12">
        <span className="grid size-14 place-items-center rounded-full bg-copper">
          <Check aria-hidden className="size-6" />
        </span>
        <p className="serif mt-6 text-4xl leading-tight">Request received.</p>
        <p className="mt-3 max-w-md leading-relaxed text-bone/85">
          Thank you. Your hiring request has been saved and you&apos;ll be contacted to talk through the roles.
        </p>
      </div>
    );
  }

  const id = (n: string) => `emp-${n}`;
  return (
    <form noValidate onSubmit={onSubmit} className="relative bg-bone p-6 ring-1 ring-ink/12 sm:p-10" aria-labelledby="employer-form-title">
      <p id="employer-form-title" className="serif text-3xl leading-tight text-ink sm:text-4xl">
        Tell us who you need
      </p>
      <p className="mt-2 text-sm text-ink-soft">All fields are required unless marked optional.</p>
      <Honeypot />
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field id={id("company")} label="Brokerage name" error={errors.company}>
          <input id={id("company")} name="company" autoComplete="organization" className={control("company")} {...aria("company")} />
        </Field>
        <Field id={id("orn")} label="RERA ORN (optional)" error={errors.orn}>
          <input id={id("orn")} name="orn" inputMode="numeric" className={control("orn")} {...aria("orn")} />
        </Field>
        <Field id={id("contactName")} label="Your name" error={errors.contactName}>
          <input id={id("contactName")} name="contactName" autoComplete="name" className={control("contactName")} {...aria("contactName")} />
        </Field>
        <Field id={id("email")} label="Work email" error={errors.email}>
          <input id={id("email")} name="email" type="email" inputMode="email" autoComplete="email" className={control("email")} {...aria("email")} />
        </Field>
        <Field id={id("phone")} label="Phone" error={errors.phone}>
          <input id={id("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+971 …" className={control("phone")} {...aria("phone")} />
        </Field>
        <Field id={id("size")} label="How many brokers?" error={errors.size}>
          <select id={id("size")} name="size" defaultValue="" className={`${control("size")} appearance-none`} {...aria("size")}>
            <option value="" disabled>
              Choose one
            </option>
            {hiringSizes.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </Field>
        <Field id={id("roles")} label="Roles you're hiring for" error={errors.roles} className="sm:col-span-2">
          <input id={id("roles")} name="roles" placeholder="e.g. off-plan brokers, leasing consultants" className={control("roles")} {...aria("roles")} />
        </Field>
        <Field id={id("message")} label="Details (optional)" error={errors.message} className="sm:col-span-2">
          <textarea id={id("message")} name="message" rows={3} placeholder="Communities, languages, start date…" className={`${control("message")} resize-y`} {...aria("message")} />
        </Field>
      </div>
      <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink">
        <input type="checkbox" name="consent" className="mt-0.5 size-5 shrink-0 accent-forest" {...aria("consent")} />
        <span>I agree to be contacted about this hiring request.</span>
      </label>
      {errors.consent && (
        <p id="emp-consent-error" role="alert" className="mt-2 text-sm text-[#a33a2b]">
          {errors.consent}
        </p>
      )}
      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-7 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-forest px-8 text-sm font-medium text-bone transition-colors hover:bg-copper-deep disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {status === "loading" ? (
          <>
            <Loader2 aria-hidden className="size-4 animate-spin" /> Sending…
          </>
        ) : (
          "Send hiring request"
        )}
      </button>
      <div aria-live="polite">
        {(status === "not_configured" || status === "failed") && (
          <div role="alert" className="mt-6 border-l-2 border-copper bg-limestone p-4 text-sm">
            <p className="font-medium text-ink">{failureCopy[status].title}</p>
            <p className="mt-1 text-ink-soft">{failureCopy[status].body}</p>
          </div>
        )}
      </div>
    </form>
  );
}
