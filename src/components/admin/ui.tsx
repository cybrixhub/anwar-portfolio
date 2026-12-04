"use client";

import { startTransition, useActionState } from "react";
import { useFormStatus } from "react-dom";
import { CheckCircle2, Loader2, TriangleAlert } from "lucide-react";
import type { ActionState } from "@/app/admin/actions";

export const inputCls =
  "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-[15px] text-ink outline-none transition focus:border-copper focus:ring-2 focus:ring-copper/25 aria-[invalid=true]:border-[#a33a2b]";

export function AdminField({
  name,
  label,
  hint,
  error,
  className = "",
  children,
}: {
  name: string;
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={`f-${name}`} className="block text-sm font-medium text-ink">
        {label}
      </label>
      {hint && <p className="mt-1 text-xs leading-relaxed text-ink-soft">{hint}</p>}
      <div className="mt-2">{children}</div>
      {error && (
        <p role="alert" className="mt-1.5 text-sm text-[#a33a2b]">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * useActionState without React's automatic form reset, so typed values stay put when validation fails.
 * Spread the returned `onSubmit` on the <form>.
 */
export function useAdminForm(fn: (s: ActionState, fd: FormData) => Promise<ActionState>, initial?: ActionState) {
  const [state, action, pending] = useActionState(fn, initial);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(() => action(fd));
  };
  return { state, onSubmit, pending };
}

export function SubmitButton({
  children,
  pendingText = "Saving…",
  className = "",
  pending: forced,
}: {
  children: React.ReactNode;
  pendingText?: string;
  className?: string;
  pending?: boolean;
}) {
  const status = useFormStatus();
  const pending = forced ?? status.pending;
  return (
    <button
      type="submit"
      disabled={pending}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-forest px-7 text-sm font-medium text-bone transition-colors hover:bg-copper-deep disabled:cursor-wait disabled:opacity-70 ${className}`}
    >
      {pending && <Loader2 aria-hidden className="size-4 animate-spin" />}
      {pending ? pendingText : children}
    </button>
  );
}

export function FormMessage({ state }: { state: ActionState }) {
  return (
    <div aria-live="polite">
      {state?.message && (
        <p
          role={state.ok ? "status" : "alert"}
          className={`mt-4 flex items-start gap-2 rounded-xl px-4 py-3 text-sm ${state.ok ? "bg-sage/25 text-forest" : "bg-[#a33a2b]/10 text-[#7d2a1f]"}`}
        >
          {state.ok ? <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0" /> : <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />}
          {state.message}
        </p>
      )}
    </div>
  );
}

/** A submit button that asks before running a destructive server action. */
export function ConfirmButton({ children, message, className = "" }: { children: React.ReactNode; message: string; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
      className={className}
    >
      {children}
    </button>
  );
}
