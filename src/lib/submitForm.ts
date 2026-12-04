import type { FieldErrors } from "./validation";

export type SubmitResult =
  | { ok: true }
  | { ok: false; code: "invalid"; errors: FieldErrors }
  | { ok: false; code: "not_configured" | "delivery_failed" | "bad_request" | "network" };

/** Client helper for /api/forms. Never reports success unless the server confirmed the submission was stored. */
export async function submitForm(type: "webinar_registration" | "consultation" | "job_application" | "broker_hiring", data: object, website = ""): Promise<SubmitResult> {
  try {
    const res = await fetch("/api/forms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, data, website }),
    });
    const payload = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string; errors?: FieldErrors };
    if (res.ok && payload.ok) return { ok: true };
    if (payload.code === "invalid") return { ok: false, code: "invalid", errors: payload.errors ?? {} };
    if (payload.code === "not_configured" || payload.code === "delivery_failed" || payload.code === "bad_request") {
      return { ok: false, code: payload.code };
    }
    return { ok: false, code: "delivery_failed" };
  } catch {
    return { ok: false, code: "network" };
  }
}
