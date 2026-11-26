"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const stages = ["planning to start", "recently launched", "operating and ready to grow"];

type Status = "idle" | "email" | "whatsapp" | "unconfigured";

/**
 * The enquiry reads as a short letter. Submitting opens the visitor's own email or WhatsApp
 * (channels set in src/lib/site.ts) with the letter pre-filled. Nothing is stored by the website.
 */
export function LetterForm({ areas }: { areas: string[] }) {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const picked = areas.filter((a) => data.get(`area:${a}`));
    const company = String(data.get("company") || "").trim();
    const letter = [
      `Hello ${site.name.split(" ")[0]},`,
      "",
      `My name is ${data.get("name")}${company ? `, from ${company}` : ""}. My business is ${data.get("stage")}.`,
      picked.length ? `I'd like support with: ${picked.join(", ")}.` : "",
      "",
      `The biggest challenge right now: ${data.get("message")}`,
    ]
      .filter((l, i, all) => l !== "" || all[i - 1] !== "")
      .join("\n");
    const subject = `Let's discuss my business — ${data.get("name")}`;
    const { email, whatsapp } = site.contact;

    if (email) {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(letter)}`;
      setStatus("email");
    } else if (whatsapp) {
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(letter)}`, "_blank", "noopener");
      setStatus("whatsapp");
    } else {
      setStatus("unconfigured");
    }
  };

  const blank =
    "mx-1 inline-block min-w-0 border-0 border-b border-ink/30 bg-transparent px-1 pb-0.5 font-serif text-copper-deep italic placeholder:text-ink/35 focus:border-copper focus:outline-none";

  return (
    <form id="enquiry" onSubmit={onSubmit} className="serif text-[clamp(1.6rem,3.2vw,2.8rem)] leading-[1.5] text-ink">
      <p>
        Hello Abdullah, my name is{" "}
        <label className="sr-only" htmlFor="lf-name">Your name</label>
        <input id="lf-name" name="name" required autoComplete="name" placeholder="your name" className={`${blank} w-[9ch]`} />
        {" "}from{" "}
        <label className="sr-only" htmlFor="lf-company">Company (optional)</label>
        <input id="lf-company" name="company" autoComplete="organization" placeholder="your company" className={`${blank} w-[11ch]`} />.
      </p>
      <p>
        My business is{" "}
        <label className="sr-only" htmlFor="lf-stage">Business stage</label>
        <select id="lf-stage" name="stage" required defaultValue="" className={`${blank} max-w-full cursor-pointer appearance-none`}>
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
              <span className="inline-flex min-h-10 items-center border border-ink/20 px-4 text-sm text-ink transition-colors peer-checked:border-copper peer-checked:bg-copper peer-checked:text-bone peer-focus-visible:outline-2 peer-focus-visible:outline-copper hover:border-copper">
                {a}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <p>
        The biggest challenge right now is{" "}
        <label className="sr-only" htmlFor="lf-message">Your biggest challenge</label>
      </p>
      <textarea
        id="lf-message"
        name="message"
        required
        rows={2}
        placeholder="where you feel stuck, and what you want to achieve…"
        className="mt-2 w-full resize-none border-0 border-b border-ink/30 bg-transparent pb-2 font-serif italic text-copper-deep placeholder:text-ink/35 focus:border-copper focus:outline-none"
      />

      <div className="mt-10 flex flex-wrap items-center gap-6 font-sans">
        <button
          type="submit"
          className="group inline-flex min-h-14 items-center gap-4 rounded-full bg-forest px-8 text-sm font-medium tracking-wide text-bone transition-colors hover:bg-copper"
        >
          Let&apos;s Discuss Your Business
          <span aria-hidden className="h-px w-6 bg-bone transition-all duration-500 group-hover:w-10" />
        </button>
        <p className="max-w-xs text-xs leading-relaxed text-ink-soft">
          Opens your own email or messaging app with this letter. The website does not store your details.
        </p>
      </div>

      <div aria-live="polite" className="mt-6 font-sans text-sm">
        {(status === "email" || status === "whatsapp") && (
          <p className="text-copper-deep">Your letter is ready in {status === "email" ? "your email app" : "WhatsApp"}. Press send to deliver it.</p>
        )}
        {status === "unconfigured" && (
          <p className="max-w-lg border-l-2 border-copper pl-4 text-ink-soft">
            <span className="text-ink">Direct contact details are being finalised.</span> Online enquiries will open
            shortly. Your letter has not been sent or stored.
          </p>
        )}
      </div>
    </form>
  );
}
