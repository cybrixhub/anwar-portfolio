import {
  readConsultation,
  readEmployerRequest,
  readJobApplication,
  validateEmployerRequest,
  validateJobApplication,
  readWebinarRegistration,
  validateConsultation,
  validateWebinarRegistration,
  type FieldErrors,
} from "@/lib/validation";

/**
 * Integration-ready submission layer for the webinar registration, consultation and broker careers forms.
 *
 * CONFIGURATION (server environment variables):
 *   FORMS_WEBHOOK_URL     required — an HTTPS endpoint that stores submissions, e.g. a Google Apps Script
 *                         web app writing to a Sheet, a Make/Zapier webhook, or your CRM's intake URL.
 *   FORMS_WEBHOOK_SECRET  optional — sent as "Authorization: Bearer <secret>" so the receiver can reject others.
 *
 * The visitor only sees success when the webhook answers with a 2xx status, i.e. the data was accepted.
 * Without FORMS_WEBHOOK_URL every submission returns 503 "not_configured" and nothing is claimed as saved.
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
  let data: object;
  let errors: FieldErrors;

  if (body.type === "webinar_registration") {
    const d = readWebinarRegistration(input);
    errors = validateWebinarRegistration(d);
    data = d;
  } else if (body.type === "consultation") {
    const d = readConsultation(input);
    errors = validateConsultation(d);
    data = d;
  } else if (body.type === "job_application") {
    const d = readJobApplication(input);
    errors = validateJobApplication(d);
    data = d;
  } else if (body.type === "broker_hiring") {
    const d = readEmployerRequest(input);
    errors = validateEmployerRequest(d);
    data = d;
  } else {
    return json(400, { ok: false, code: "bad_request" });
  }

  if (Object.keys(errors).length) return json(422, { ok: false, code: "invalid", errors });

  const url = process.env.FORMS_WEBHOOK_URL;
  if (!url) return json(503, { ok: false, code: "not_configured" });

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.FORMS_WEBHOOK_SECRET ? { Authorization: `Bearer ${process.env.FORMS_WEBHOOK_SECRET}` } : {}),
      },
      body: JSON.stringify({ type: body.type, submittedAt: new Date().toISOString(), data }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) return json(502, { ok: false, code: "delivery_failed" });
  } catch {
    return json(502, { ok: false, code: "delivery_failed" });
  }

  return json(200, { ok: true });
}
