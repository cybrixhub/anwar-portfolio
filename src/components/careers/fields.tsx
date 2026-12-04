import type { FieldErrors } from "@/lib/validation";

export type Tone = "light" | "dark";

/** Label, optional hint, control and inline error — shared by the careers forms. */
export function Field({
  id,
  label,
  error,
  hint,
  tone = "light",
  className = "",
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <div className={className}>
      <label htmlFor={id} className={`block text-sm font-medium ${dark ? "text-bone" : "text-ink"}`}>
        {label}
      </label>
      {hint && <p className={`mt-1 text-xs ${dark ? "text-bone/65" : "text-ink-soft"}`}>{hint}</p>}
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} role="alert" className={`mt-2 text-sm ${dark ? "text-[#f2a593]" : "text-[#a33a2b]"}`}>
          {error}
        </p>
      )}
    </div>
  );
}

export function useFieldStyles(errors: FieldErrors, tone: Tone = "light", prefix = "") {
  const dark = tone === "dark";
  const control = (name: string) =>
    `w-full rounded-none border px-4 py-3.5 text-base transition-colors focus:outline-none focus:ring-2 ${
      dark
        ? "bg-forest-deep/60 text-bone placeholder:text-bone/40 focus:border-copper-light focus:ring-copper-light/25"
        : "bg-bone text-ink placeholder:text-ink/40 focus:border-forest focus:ring-forest/20"
    } ${errors[name] ? (dark ? "border-[#f2a593]" : "border-[#a33a2b]") : dark ? "border-bone/25" : "border-ink/25"}`;
  const aria = (name: string) => (errors[name] ? { "aria-invalid": true, "aria-describedby": `${prefix}${name}-error` } : {});
  return { control, aria };
}

/** Hidden honeypot field; bots fill it, people never see it. */
export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export const failureCopy = {
  not_configured: {
    title: "Online applications aren't connected yet.",
    body: "Nothing was sent. Please try again soon, or book a consultation and mention the role.",
  },
  failed: {
    title: "We couldn't send this.",
    body: "Nothing was sent. Please check your connection and try again in a moment.",
  },
} as const;
