/** The editorial header row that opens each section: index + label, on a hairline. */
export function SectionTag({ index, label, note, tone = "light" }: { index: string; label: string; note?: string; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <div className={`grid gap-3 border-t pt-5 sm:gap-6 lg:grid-cols-12 ${dark ? "border-bone/20" : "border-ink/15"}`}>
      <p className={`label ${note ? "lg:col-span-3" : "lg:col-span-12"} ${dark ? "text-copper-light" : "text-copper-deep"}`}>
        ({index}) — {label}
      </p>
      {note && <p className={`label lg:col-span-6 ${dark ? "text-bone/70" : "text-ink-soft"}`}>{note}</p>}
    </div>
  );
}
