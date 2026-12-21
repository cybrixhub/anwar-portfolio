"use client";

import { createContext, useContext, useId, useState } from "react";
import { Check as CheckIcon, Copy, Eye, EyeOff } from "lucide-react";
import { AdminField, FormMessage, SubmitButton, inputCls, useAdminForm } from "@/components/admin/ui";
import type { ActionState } from "@/lib/club/types";

const Errors = createContext<Record<string, string>>({});

/** A form wired to a server action: keeps what was typed, shows field errors beside fields and the result below. */
export function ActionForm({
  action,
  submit,
  pendingText,
  children,
  className = "",
  tone = "primary",
  hideAfterOk = false,
}: {
  action: (s: ActionState, fd: FormData) => Promise<ActionState>;
  submit: string;
  pendingText?: string;
  children?: React.ReactNode;
  className?: string;
  tone?: "primary" | "quiet" | "danger";
  /** Replaces the form with its success message */
  hideAfterOk?: boolean;
}) {
  const { state, onSubmit, pending } = useAdminForm(action);
  if (hideAfterOk && state?.ok) return <FormMessage state={state} />;
  const look = {
    primary: "",
    quiet: "!min-h-11 !bg-transparent !px-5 !text-ink ring-1 ring-ink/20 hover:!bg-ink/5",
    danger: "!min-h-11 !bg-transparent !px-5 !text-[#a33a2b] ring-1 ring-[#a33a2b]/35 hover:!bg-[#a33a2b]/10",
  }[tone];
  return (
    <Errors.Provider value={state?.errors ?? {}}>
      <form method="post" onSubmit={onSubmit} noValidate className={className}>
        {children}
        <div className={children ? "mt-5" : ""}>
          <SubmitButton pending={pending} pendingText={pendingText ?? "Please wait…"} className={look}>
            {submit}
          </SubmitButton>
        </div>
        <FormMessage state={state} />
      </form>
    </Errors.Provider>
  );
}

type FieldProps = {
  name: string;
  label: string;
  hint?: string;
  className?: string;
  defaultValue?: string | number | null;
  options?: readonly (string | { value: string; label: string })[];
  /** First, empty choice of a select */
  choose?: string;
  rows?: number;
} & Omit<React.ComponentProps<"input">, "name" | "className" | "defaultValue">;

/** Password input with a button that shows what was typed or filled in by the browser. */
function PasswordInput(props: React.ComponentProps<"input">) {
  const [show, setShow] = useState(false);
  const Icon = show ? EyeOff : Eye;
  return (
    <div className="relative">
      <input {...props} type={show ? "text" : "password"} className={`${inputCls} pr-12`} />
      <button
        type="button"
        onClick={() => setShow((v) => !v)}
        aria-label={show ? "Hide password" : "Show password"}
        className="absolute inset-y-0 right-0 grid w-12 place-items-center text-ink-soft hover:text-ink"
      >
        <Icon aria-hidden className="size-5" />
      </button>
    </div>
  );
}

/** Labelled input, textarea (`rows`) or select (`options`) that shows its own error. */
export function F({ name, label, hint, className, defaultValue, options, choose, rows, ...rest }: FieldProps) {
  const error = useContext(Errors)[name];
  // Lists repeat the same form, so ids have to be unique per field
  const key = useId() + name;
  const common = { id: `f-${key}`, name, defaultValue: defaultValue ?? "", "aria-invalid": error ? true : undefined } as const;
  return (
    <AdminField name={key} label={label} hint={hint} error={error} className={className}>
      {options ? (
        <select {...common} className={inputCls} disabled={rest.disabled}>
          {choose !== undefined && <option value="">{choose}</option>}
          {options.map((o) => {
            const v = typeof o === "string" ? { value: o, label: o } : o;
            return (
              <option key={v.value} value={v.value}>
                {v.label}
              </option>
            );
          })}
        </select>
      ) : rows ? (
        <textarea {...common} rows={rows} placeholder={rest.placeholder} maxLength={rest.maxLength} className={`${inputCls} resize-y`} />
      ) : rest.type === "password" ? (
        <PasswordInput {...common} {...rest} />
      ) : (
        <input {...common} {...rest} className={`${inputCls} read-only:bg-ink/5 read-only:text-ink-soft`} />
      )}
    </AdminField>
  );
}

export function Check({ name, children, defaultChecked, hint }: { name: string; children: React.ReactNode; defaultChecked?: boolean; hint?: string }) {
  const error = useContext(Errors)[name];
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
        <input type="checkbox" name={name} defaultChecked={defaultChecked} aria-invalid={error ? true : undefined} className="mt-0.5 size-5 shrink-0 accent-forest" />
        <span>
          {children}
          {hint && <span className="mt-0.5 block text-xs text-ink-soft">{hint}</span>}
        </span>
      </label>
      {error && (
        <p role="alert" className="mt-1.5 text-sm text-[#a33a2b]">
          {error}
        </p>
      )}
    </div>
  );
}

/** Pick-many list shown as chips. */
export function Chips({ name, label, hint, options, selected }: { name: string; label: string; hint?: string; options: readonly (string | { value: string; label: string })[]; selected: readonly string[] }) {
  const error = useContext(Errors)[name];
  return (
    <fieldset>
      <legend className="text-sm font-medium text-ink">{label}</legend>
      {hint && <p className="mt-1 text-xs leading-relaxed text-ink-soft">{hint}</p>}
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => {
          const v = typeof o === "string" ? { value: o, label: o } : o;
          return (
            <label key={v.value} className="relative cursor-pointer">
              <input type="checkbox" name={name} value={v.value} defaultChecked={selected.includes(v.value)} className="peer sr-only" />
              <span className="inline-flex min-h-10 items-center rounded-full bg-white px-4 text-sm ring-1 ring-ink/15 transition peer-checked:bg-forest peer-checked:text-bone peer-focus-visible:ring-2 peer-focus-visible:ring-copper">
                {v.label}
              </span>
            </label>
          );
        })}
      </div>
      {error && (
        <p role="alert" className="mt-1.5 text-sm text-[#a33a2b]">
          {error}
        </p>
      )}
    </fieldset>
  );
}

/** One choice out of a few, each explained. */
export function Choice({ name, options, selected }: { name: string; options: { value: string; label: string; body: string }[]; selected: string }) {
  return (
    <div className="grid gap-3">
      {options.map((o) => (
        <label key={o.value} className="relative flex cursor-pointer items-start gap-4 rounded-2xl bg-white p-5 ring-1 ring-ink/12 transition has-checked:ring-2 has-checked:ring-forest">
          <input type="radio" name={name} value={o.value} defaultChecked={o.value === selected} className="mt-1 size-4 shrink-0 accent-forest" />
          <span>
            <span className="block font-medium text-ink">{o.label}</span>
            <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{o.body}</span>
          </span>
        </label>
      ))}
    </div>
  );
}

/** Off-screen field that people never see and bots fill in. */
export function Trap() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <input name="url" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

/** Creates a one-time password link and lets the admin copy it. */
export function ResetLink({ action, id }: { action: (s: ActionState, fd: FormData) => Promise<ActionState>; id: string }) {
  const { state, onSubmit, pending } = useAdminForm(action);
  const [copied, setCopied] = useState<"yes" | "failed" | null>(null);
  const path = state?.ok ? state.message : "";
  return (
    <form method="post" onSubmit={onSubmit}>
      <input type="hidden" name="id" value={id} />
      {path ? (
        <button
          type="button"
          onClick={async () => {
            setCopied(await navigator.clipboard.writeText(location.origin + path).then(() => "yes" as const, () => "failed" as const));
          }}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-sage/30 px-5 text-sm text-forest"
        >
          {copied === "yes" ? <CheckIcon aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
          {copied === "yes" ? "Copied. It works once, for 24 hours." : "Copy the one-time link"}
        </button>
      ) : (
        <SubmitButton pending={pending} pendingText="Creating…" className="!min-h-11 !bg-transparent !px-5 !text-ink ring-1 ring-ink/20 hover:!bg-ink/5">
          Create password link
        </SubmitButton>
      )}
      {copied === "failed" && (
        <p role="status" className="mt-3 break-all text-sm text-ink-soft">
          Your browser blocked copying. Copy this link yourself: {location.origin + path}
        </p>
      )}
      {state && !state.ok && <FormMessage state={state} />}
    </form>
  );
}
