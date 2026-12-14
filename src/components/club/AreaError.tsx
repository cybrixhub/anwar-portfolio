"use client";

/** Shown when a page could not be built, usually because the database did not answer. */
export default function AreaError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div role="alert" className="rounded-3xl bg-bone px-6 py-14 text-center text-ink ring-1 ring-ink/10">
      <p className="serif text-3xl leading-tight">This page didn&apos;t load.</p>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-soft">Nothing you saved is lost. Check your connection and try again.</p>
      <button type="button" onClick={reset} className="mt-6 min-h-12 rounded-full bg-forest px-7 text-sm text-bone hover:bg-copper-deep">
        Try again
      </button>
    </div>
  );
}
