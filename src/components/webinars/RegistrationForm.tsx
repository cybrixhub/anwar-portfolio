"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Loader2 } from "lucide-react";
import { webinarOptions } from "@/data/webinarOptions";
import { submitForm } from "@/lib/submitForm";
import { readWebinarRegistration, validateWebinarRegistration, type FieldErrors } from "@/lib/validation";

type Status = "idle" | "loading" | "success" | "not_configured" | "failed";

const failures: Record<"not_configured" | "failed", { title: string; body: string }> = {
  not_configured: {
    title: "Online registration isn't connected yet.",
    body: "Nothing was saved. Registration opens once session details are confirmed — please check back soon or book a consultation instead.",
  },
  failed: {
    title: "We couldn't save your registration.",
    body: "Nothing was saved. Please check your connection and try again in a moment.",
  },
};

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
      </label>
      {hint && <p className="mt-1 text-xs text-ink-soft">{hint}</p>}
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-[#a33a2b]">
          {error}
        </p>
      )}
    </div>
  );
}

export function RegistrationForm({ defaultWebinar, businessStages }: { defaultWebinar: string; businessStages: string[] }) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [registered, setRegistered] = useState<{ email: string; title: string } | null>(null);

  const input = (name: string) =>
    `w-full rounded-none border bg-bone px-4 py-3.5 text-base text-ink placeholder:text-ink/40 transition-colors focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20 ${
      errors[name] ? "border-[#a33a2b]" : "border-ink/25"
    }`;
  const aria = (name: string) => (errors[name] ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : {});

  const validateField = (form: HTMLFormElement, name: string) => {
    const all = validateWebinarRegistration(readWebinarRegistration(Object.fromEntries(new FormData(form))), businessStages);
    setErrors((prev) => {
      const next = { ...prev };
      if (all[name]) next[name] = all[name];
      else delete next[name];
      return next;
    });
  };

  const onBlur = (e: React.FocusEvent<HTMLFormElement>) => {
    const field = e.target as unknown as HTMLInputElement;
    if (field.name && field.name !== "website" && (errors[field.name] || field.value)) validateField(e.currentTarget, field.name);
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form));
    const data = readWebinarRegistration(raw);
    const found = validateWebinarRegistration(data, businessStages);
    setErrors(found);
    if (Object.keys(found).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }
    setStatus("loading");
    const result = await submitForm("webinar_registration", data, String(raw.website ?? ""));
    if (result.ok) {
      setRegistered({ email: data.email, title: webinarOptions.find((w) => w.slug === data.webinar)?.title ?? "" });
      setStatus("success");
    } else if (result.code === "invalid") {
      setErrors(result.errors);
      setStatus("idle");
    } else {
      setStatus(result.code === "not_configured" ? "not_configured" : "failed");
    }
  };

  if (status === "success" && registered) {
    return (
      <div role="status" className="bg-forest p-8 text-bone sm:p-12">
        <span className="grid size-14 place-items-center rounded-full bg-copper">
          <Check aria-hidden className="size-6" />
        </span>
        <h2 className="serif mt-8 text-4xl leading-tight sm:text-5xl">You&apos;re registered.</h2>
        <p className="mt-4 max-w-md leading-relaxed text-bone/85">
          Your registration for <strong className="font-medium text-bone">{registered.title}</strong> has been received.
          Session details will be sent to <strong className="font-medium text-bone">{registered.email}</strong> once they
          are confirmed.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/webinars" className="inline-flex min-h-12 items-center rounded-full border border-bone/30 px-6 text-sm hover:border-bone">
            All webinars
          </Link>
          <Link href="/contact" className="inline-flex min-h-12 items-center rounded-full bg-copper px-6 text-sm hover:bg-copper-deep">
            Book a consultation
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} onBlur={onBlur} className="relative bg-bone p-6 ring-1 ring-ink/12 sm:p-10" aria-labelledby="register-title">
      <h2 id="register-title" className="serif text-3xl leading-tight text-ink sm:text-4xl">
        Reserve your place
      </h2>
      <p className="mt-2 text-sm text-ink-soft">All fields are required unless marked optional.</p>

      {/* Honeypot for bots — hidden from people and assistive technology */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field id="fullName" label="Full name" error={errors.fullName}>
            <input id="fullName" name="fullName" autoComplete="name" className={input("fullName")} {...aria("fullName")} />
          </Field>
        </div>
        <Field id="email" label="Email address" error={errors.email}>
          <input id="email" name="email" type="email" inputMode="email" autoComplete="email" className={input("email")} {...aria("email")} />
        </Field>
        <Field id="phone" label="Phone number" error={errors.phone}>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+971 …" className={input("phone")} {...aria("phone")} />
        </Field>
        <Field id="company" label="Company name (optional)" error={errors.company}>
          <input id="company" name="company" autoComplete="organization" className={input("company")} {...aria("company")} />
        </Field>
        <Field id="country" label="Country" error={errors.country}>
          <input id="country" name="country" autoComplete="country-name" className={input("country")} {...aria("country")} />
        </Field>
        <Field id="stage" label="Current business stage" error={errors.stage}>
          <select id="stage" name="stage" defaultValue="" className={`${input("stage")} appearance-none`} {...aria("stage")}>
            <option value="" disabled>
              Choose one
            </option>
            {businessStages.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
        <Field id="webinar" label="Webinar" error={errors.webinar}>
          <select id="webinar" name="webinar" defaultValue={defaultWebinar} className={`${input("webinar")} appearance-none`} {...aria("webinar")}>
            {webinarOptions.map((w) => (
              <option key={w.slug} value={w.slug}>
                {w.title}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-8">
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink">
          <input
            type="checkbox"
            name="consent"
            className="mt-0.5 size-5 shrink-0 accent-forest"
            {...(errors.consent ? { "aria-invalid": true, "aria-describedby": "consent-error" } : {})}
          />
          <span>
            I agree to be contacted by email or phone about this webinar. My details will only be used for this
            registration.
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" role="alert" className="mt-2 text-sm text-[#a33a2b]">
            {errors.consent}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-forest px-8 text-sm font-medium text-bone transition-colors hover:bg-copper-deep disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {status === "loading" ? (
          <>
            <Loader2 aria-hidden className="size-4 animate-spin" /> Saving your registration…
          </>
        ) : (
          "Register for the webinar"
        )}
      </button>

      <div aria-live="polite">
        {(status === "not_configured" || status === "failed") && (
          <div role="alert" className="mt-6 border-l-2 border-copper bg-limestone p-4 text-sm">
            <p className="font-medium text-ink">{failures[status].title}</p>
            <p className="mt-1 text-ink-soft">{failures[status].body}</p>
          </div>
        )}
      </div>
    </form>
  );
}
