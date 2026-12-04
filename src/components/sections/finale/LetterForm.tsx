"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { site } from "@/lib/site";
import { submitForm } from "@/lib/submitForm";
import { readConsultation, validateConsultation, type FieldErrors } from "@/lib/validation";

const defaultStages = ["planning to start", "recently launched", "operating and ready to grow", "exploring Dubai from abroad"];

type Status = "idle" | "loading" | "sent" | "handoff" | "unconfigured" | "failed";

/**
 * The consultation request reads as a short letter.
 * It is saved through /api/forms when FORMS_WEBHOOK_URL is configured. If not, it hands over to the visitor's
 * email or WhatsApp when those are set in src/lib/site.ts — and otherwise says plainly that nothing was sent.
 */
export function LetterForm({ areas, stages = defaultStages }: { areas: string[]; stages?: string[] }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = readConsultation({ ...Object.fromEntries(fd), areas: areas.filter((a) => fd.get(`area:${a}`)) });
    const found = validateConsultation(data);
    setErrors(found);
    if (Object.keys(found).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }

    setStatus("loading");
    const result = await submitForm("consultation", data, String(fd.get("website") ?? ""));
    if (result.ok) return setStatus("sent");
    if (result.code === "invalid") {
      setErrors(result.errors);
      return setStatus("idle");
    }
    if (result.code !== "not_configured") return setStatus("failed");

    // No storage configured: hand over to the visitor's own email or WhatsApp if those channels exist
    const letter = [
      `Hello ${site.name.split(" ")[0]},`,
      "",
      `My name is ${data.name}${data.company ? `, from ${data.company}` : ""}. My business is ${data.stage}.`,
      data.areas.length ? `I'd like support with: ${data.areas.join(", ")}.` : "",
      "",
      `The biggest challenge right now: ${data.message}`,
    ]
      .filter((l, i, all) => l !== "" || all[i - 1] !== "")
      .join("\n");
    const { email, whatsapp } = site.contact;
    if (email) {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Consultation request — ${data.name}`)}&body=${encodeURIComponent(letter)}`;
      setStatus("handoff");
    } else if (whatsapp) {
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(letter)}`, "_blank", "noopener");
      setStatus("handoff");
    } else {
      setStatus("unconfigured");
    }
  };

  const blank =
    "mx-1 inline-block min-w-0 border-0 border-b bg-transparent px-1 pb-0.5 font-serif italic text-copper-deep placeholder:text-ink/40 focus:border-copper focus:outline-none";
  const line = (name: string) => `${blank} ${errors[name] ? "border-[#a33a2b]" : "border-ink/35"}`;

  if (status === "sent") {
    return (
      <div role="status" className="border-l-2 border-copper pl-6">
        <p className="serif text-4xl text-ink sm:text-5xl">Thank you — your letter has been received.</p>
        <p className="mt-4 max-w-lg text-ink-soft">Abdullah will be in touch to arrange a conversation about your business.</p>
      </div>
    );
  }

  return (
    <form id="enquiry" noValidate onSubmit={onSubmit} className="serif relative text-[clamp(1.5rem,3.2vw,2.6rem)] leading-[1.55] text-ink">
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <p>
        Hello Abdullah, my name is{" "}
        <label className="sr-only" htmlFor="lf-name">
          Your name
        </label>
        <input id="lf-name" name="name" autoComplete="name" placeholder="your name" aria-invalid={!!errors.name} className={`${line("name")} w-[9ch]`} />{" "}
        from{" "}
        <label className="sr-only" htmlFor="lf-company">
          Company (optional)
        </label>
        <input id="lf-company" name="company" autoComplete="organization" placeholder="your company" className={`${line("company")} w-[13ch]`} />.
      </p>
      <p>
        My business is{" "}
        <label className="sr-only" htmlFor="lf-stage">
          Business stage
        </label>
        <select id="lf-stage" name="stage" defaultValue="" aria-invalid={!!errors.stage} className={`${line("stage")} max-w-full cursor-pointer appearance-none`}>
          <option value="" disabled>
            choose a stage
          </option>
          {stages.map((s) => (
            <option key={s} value={s} className="font-sans text-base not-italic text-ink">
              {s}
            </option>
          ))}
        </select>
        , and I&apos;d like support with
      </p>

      <fieldset className="my-5 font-sans">
        <legend className="sr-only">Areas of support</legend>
        <div className="flex flex-wrap gap-2">
          {areas.map((a) => (
            <label key={a} className="cursor-pointer">
              <input type="checkbox" name={`area:${a}`} className="peer sr-only" />
              <span className="inline-flex min-h-11 items-center border border-ink/25 px-4 text-sm text-ink transition-colors hover:border-copper peer-checked:border-forest peer-checked:bg-forest peer-checked:text-bone peer-focus-visible:outline-2 peer-focus-visible:outline-copper">
                {a}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <p>
        <label htmlFor="lf-message">The biggest challenge right now is</label>
      </p>
      <textarea
        id="lf-message"
        name="message"
        rows={3}
        aria-invalid={!!errors.message}
        placeholder="where you feel stuck, and what you want to achieve…"
        className={`mt-2 w-full resize-y border-0 border-b bg-transparent pb-2 font-serif italic text-copper-deep placeholder:text-ink/40 focus:border-copper focus:outline-none ${
          errors.message ? "border-[#a33a2b]" : "border-ink/35"
        }`}
      />

      {Object.keys(errors).length > 0 && (
        <ul role="alert" className="mt-4 space-y-1 font-sans text-sm text-[#a33a2b]">
          {Object.values(errors).map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      )}

      <div className="mt-10 flex flex-col gap-5 font-sans sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-forest px-8 text-sm font-medium tracking-wide text-bone transition-colors hover:bg-copper-deep disabled:opacity-70"
        >
          {status === "loading" ? (
            <>
              <Loader2 aria-hidden className="size-4 animate-spin" /> Sending…
            </>
          ) : (
            "Let's Discuss Your Business"
          )}
        </button>
        <p className="max-w-xs text-xs leading-relaxed text-ink-soft">Your details are only used to arrange your consultation.</p>
      </div>

      <div aria-live="polite" className="mt-6 font-sans text-sm">
        {status === "handoff" && <p className="text-copper-deep">Your letter is ready in your email or messaging app. Press send to deliver it.</p>}
        {status === "failed" && (
          <p className="max-w-lg border-l-2 border-copper pl-4 text-ink-soft">
            <span className="text-ink">We couldn&apos;t send your letter.</span> Nothing was saved — please try again in a moment.
          </p>
        )}
        {status === "unconfigured" && (
          <p className="max-w-lg border-l-2 border-copper pl-4 text-ink-soft">
            <span className="text-ink">Online enquiries aren&apos;t connected yet.</span> Your letter has not been sent or
            stored. Please check back soon.
          </p>
        )}
      </div>
    </form>
  );
}
