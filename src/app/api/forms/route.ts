import {
  readConsultation,
  readEmployerRequest,
  readJobApplication,
  readWebinarRegistration,
  validateConsultation,
  validateEmployerRequest,
  validateJobApplication,
  validateWebinarRegistration,
  type FieldErrors,
} from "@/lib/validation";
import { addSubmission, readFormOptions, readJobs, type SubmissionType } from "@/lib/server/data";

/**
 * Submission layer for every form on the site (webinar registration, consultation, broker applications,
 * brokerage hiring requests).
 *
 * Each valid submission is saved to the site's own store (see src/lib/server/store.ts) and appears in the
 * admin panel at /admin. The visitor only sees success once it has been written.
 *
 * Optional forwarding (server environment variables):
 *   FORMS_WEBHOOK_URL     an HTTPS endpoint that also receives each saved submission (Google Sheet, Zapier, CRM …)
 *   FORMS_WEBHOOK_SECRET  sent as "Authorization: Bearer <secret>"
 */

type Body = { type?: unknown; data?: unknown; website?: unknown };

const json = (status: number, payload: object) => Response.json(payload, { status });

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return json(400, { ok: false, code: "bad_request" });
  }

  // Honeypot: real visitors never fill the hidden "website" field
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return json(400, { ok: false, code: "bad_request" });
  }

  const input = (body.data && typeof body.data === "object" ? body.data : {}) as Record<string, unknown>;
  let data: Record<string, unknown>;
  let errors: FieldErrors;
  const type = body.type as SubmissionType;

  try {
    const options = await readFormOptions();
    if (type === "webinar_registration") {
      const d = readWebinarRegistration(input);
      errors = validateWebinarRegistration(d, options.businessStages);
      data = d;
    } else if (type === "consultation") {
      const d = readConsultation(input);
      errors = validateConsultation(d);
      data = d;
    } else if (type === "job_application") {
      const d = readJobApplication(input);
      const jobs = await readJobs();
      errors = validateJobApplication(d, {
        jobIds: jobs.filter((j) => j.status === "open").map((j) => j.id),
        experienceLevels: options.experienceLevels,
        brnStatuses: options.brnStatuses,
        visaStatuses: options.visaStatuses,
      });
      data = { ...d, roleTitle: d.role === "talent-pool" ? "Talent pool" : (jobs.find((j) => j.id === d.role)?.title ?? d.role) };
    } else if (type === "broker_hiring") {
      const d = readEmployerRequest(input);
      errors = validateEmployerRequest(d, options.hiringSizes);
      data = d;
    } else {
      return json(400, { ok: false, code: "bad_request" });
    }
  } catch {
    return json(502, { ok: false, code: "delivery_failed" });
  }

  if (Object.keys(errors).length) return json(422, { ok: false, code: "invalid", errors });

  let saved;
  try {
    saved = await addSubmission(type, data);
  } catch {
    return json(502, { ok: false, code: "delivery_failed" });
  }

  // Best-effort copy to an external tool; the submission is already stored either way
  const url = process.env.FORMS_WEBHOOK_URL;
  if (url) {
    try {
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.FORMS_WEBHOOK_SECRET ? { Authorization: `Bearer ${process.env.FORMS_WEBHOOK_SECRET}` } : {}),
        },
        body: JSON.stringify({ id: saved.id, type, submittedAt: saved.createdAt, data }),
        signal: AbortSignal.timeout(10_000),
      });
    } catch {
      /* stored locally; forwarding can be retried from the admin export */
    }
  }

  return json(200, { ok: true });
}
