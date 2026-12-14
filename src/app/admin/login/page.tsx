import type { Metadata } from "next";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="grid min-h-dvh place-items-center bg-forest px-5 py-12">
      <div className="pointer-events-none fixed inset-0 opacity-[0.07]" aria-hidden>
        <svg className="size-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 300">
          <defs>
            <pattern id="lattice" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M20 0 40 20 20 40 0 20Z" fill="none" stroke="#f7f5ef" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#lattice)" />
        </svg>
      </div>
      <div className="relative w-full max-w-md rounded-[1.75rem] bg-bone p-7 shadow-2xl sm:p-10">
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 64 64" className="size-11" aria-hidden>
            <rect width="64" height="64" rx="16" fill="#172d29" />
            <path d="M18 50V30a14 14 0 0 1 28 0v20" fill="none" stroke="#cf9677" strokeWidth="4" />
            <path d="M32 10v8M24 40h16" stroke="#f7f5ef" strokeWidth="4" strokeLinecap="round" />
          </svg>
          <div>
            <p className="serif text-2xl leading-none">The Brokers Club</p>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-ink-soft">Admin panel</p>
          </div>
        </div>
        <h1 className="serif mt-8 text-4xl leading-tight">Sign in</h1>
        <p className="mt-2 text-sm text-ink-soft">Manage members, companies, opportunities and site content.</p>
        <LoginForm />
      </div>
    </div>
  );
}
