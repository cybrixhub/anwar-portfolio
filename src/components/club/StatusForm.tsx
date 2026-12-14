import { ActionForm } from "./form";
import { inputCls } from "@/components/admin/ui";
import type { ActionState } from "@/lib/club/types";

/** One-row status change: a select and a save button. */
export function StatusForm({
  action,
  id,
  value,
  options,
  label,
}: {
  action: (s: ActionState, fd: FormData) => Promise<ActionState>;
  id: string;
  value: string;
  options: { value: string; label: string }[];
  label: string;
}) {
  return (
    <ActionForm action={action} submit="Update status" tone="quiet">
      <input type="hidden" name="id" value={id} />
      <select name="status" aria-label={label} defaultValue={options.some((o) => o.value === value) ? value : ""} className={inputCls}>
        {!options.some((o) => o.value === value) && <option value="">Choose a status</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </ActionForm>
  );
}
