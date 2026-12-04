"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { login } from "../actions";
import { AdminField, FormMessage, SubmitButton, inputCls, useAdminForm } from "@/components/admin/ui";

export function LoginForm() {
  const { state, onSubmit, pending } = useAdminForm(login);
  const [show, setShow] = useState(false);
  return (
    <form method="post" onSubmit={onSubmit} className="mt-8 space-y-5">
      <AdminField name="email" label="Email">
        <input id="f-email" name="email" type="email" autoComplete="username" required className={inputCls} />
      </AdminField>
      <AdminField name="password" label="Password">
        <div className="relative">
          <input id="f-password" name="password" type={show ? "text" : "password"} autoComplete="current-password" required className={`${inputCls} pr-12`} />
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 grid w-12 place-items-center text-ink-soft hover:text-ink"
          >
            {show ? <EyeOff aria-hidden className="size-5" /> : <Eye aria-hidden className="size-5" />}
          </button>
        </div>
      </AdminField>
      <SubmitButton pending={pending} pendingText="Signing in…" className="w-full">
        Sign in
      </SubmitButton>
      <FormMessage state={state} />
    </form>
  );
}
