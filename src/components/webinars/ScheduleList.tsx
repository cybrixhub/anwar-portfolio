import type { WebinarSchedule } from "@/data/webinars";

const rows: [keyof WebinarSchedule, string][] = [
  ["date", "Date"],
  ["time", "Time"],
  ["duration", "Duration"],
  ["format", "Format"],
  ["price", "Fee"],
  ["seats", "Seats"],
  ["deadline", "Register by"],
];

/** Logistics table. Unconfirmed values read "To be announced" rather than an invented detail. */
export function ScheduleList({ schedule, tone = "light" }: { schedule: WebinarSchedule; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  const shown = rows.filter(([k]) => k !== "deadline" || schedule.deadline);
  return (
    <dl className={`divide-y text-sm ${dark ? "divide-bone/15" : "divide-ink/12"}`}>
      {shown.map(([key, label]) => (
        <div key={key} className="grid grid-cols-[6.5rem_1fr] gap-3 py-3">
          <dt className={`label self-center ${dark ? "text-bone/65" : "text-ink-soft"}`}>{label}</dt>
          <dd className={schedule[key] ? (dark ? "text-bone" : "text-ink") : dark ? "italic text-bone/60" : "italic text-ink-soft"}>
            {schedule[key] ?? "To be announced"}
          </dd>
        </div>
      ))}
    </dl>
  );
}
