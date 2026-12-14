"use client";

import { saveSiteContent } from "@/app/admin/actions";
import type { SiteContent } from "@/lib/server/data";
import { AdminField, FormMessage, SubmitButton, inputCls, useAdminForm } from "./ui";

export function ContentForm({ content }: { content: SiteContent }) {
  const { state, onSubmit, pending } = useAdminForm(saveSiteContent);
  const e = state?.errors ?? {};
  const inv = (k: string) => ({ "aria-invalid": e[k] ? true : undefined });
  return (
    <form method="post" onSubmit={onSubmit} noValidate className="mt-8 space-y-6">
      <section className="rounded-3xl bg-bone p-5 ring-1 ring-ink/10 sm:p-8">
        <h2 className="serif text-2xl">Home page</h2>
        <p className="mt-1 text-sm text-ink-soft">The first thing visitors read about The Brokers Club.</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <AdminField name="clubLine1" label="Title, line 1" error={e.clubLine1}>
            <input id="f-clubLine1" name="clubLine1" defaultValue={content.club.line1} className={inputCls} {...inv("clubLine1")} />
          </AdminField>
          <AdminField name="clubLine2" label="Title, line 2 (italic)">
            <input id="f-clubLine2" name="clubLine2" defaultValue={content.club.line2} className={inputCls} />
          </AdminField>
          <AdminField name="clubIntro" label="Intro paragraph" className="sm:col-span-2">
            <textarea id="f-clubIntro" name="clubIntro" rows={3} defaultValue={content.club.intro} className={`${inputCls} resize-y`} />
          </AdminField>
        </div>
      </section>

      <section className="rounded-3xl bg-bone p-5 ring-1 ring-ink/10 sm:p-8">
        <h2 className="serif text-2xl">Consulting page</h2>
        <p className="mt-1 text-sm text-ink-soft">The opening of the consulting page.</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <AdminField name="eyebrow" label="Small line above the title" className="sm:col-span-2">
            <input id="f-eyebrow" name="eyebrow" defaultValue={content.hero.eyebrow} className={inputCls} />
          </AdminField>
          <AdminField name="line1" label="Title — line 1" error={e.line1}>
            <input id="f-line1" name="line1" defaultValue={content.hero.line1} className={inputCls} {...inv("line1")} />
          </AdminField>
          <AdminField name="line2" label="Title — line 2 (italic)">
            <input id="f-line2" name="line2" defaultValue={content.hero.line2} className={inputCls} />
          </AdminField>
          <AdminField name="intro" label="Intro paragraph" className="sm:col-span-2">
            <textarea id="f-intro" name="intro" rows={3} defaultValue={content.hero.intro} className={`${inputCls} resize-y`} />
          </AdminField>
        </div>
      </section>

      <section className="rounded-3xl bg-bone p-5 ring-1 ring-ink/10 sm:p-8">
        <h2 className="serif text-2xl">Tagline and opportunities</h2>
        <div className="mt-6 grid gap-5">
          <AdminField name="tagline" label="Tagline" hint="Describes Abdullah in the footer." error={e.tagline}>
            <input id="f-tagline" name="tagline" defaultValue={content.tagline} className={inputCls} {...inv("tagline")} />
          </AdminField>
          <AdminField name="careersIntro" label="Opportunities page intro">
            <textarea id="f-careersIntro" name="careersIntro" rows={3} defaultValue={content.careersIntro} className={`${inputCls} resize-y`} />
          </AdminField>
        </div>
      </section>

      <section className="rounded-3xl bg-bone p-5 ring-1 ring-ink/10 sm:p-8">
        <h2 className="serif text-2xl">Contact details</h2>
        <p className="mt-1 text-sm text-ink-soft">Shown in the footer and on the contact page. Leave a field empty to hide it.</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <AdminField name="email" label="Email" error={e.email}>
            <input id="f-email" name="email" type="email" defaultValue={content.contact.email} className={inputCls} {...inv("email")} />
          </AdminField>
          <AdminField name="phone" label="Phone" hint="As it should be shown, e.g. +971 50 123 4567">
            <input id="f-phone" name="phone" type="tel" defaultValue={content.contact.phone} className={inputCls} />
          </AdminField>
          <AdminField name="whatsapp" label="WhatsApp number" hint="Digits with country code, e.g. 971501234567">
            <input id="f-whatsapp" name="whatsapp" inputMode="numeric" defaultValue={content.contact.whatsapp} className={inputCls} />
          </AdminField>
          <AdminField name="bookingUrl" label="Booking link" hint="Calendly or similar. Empty = the “Book a call” buttons open the contact page." error={e.bookingUrl}>
            <input id="f-bookingUrl" name="bookingUrl" type="url" placeholder="https://" defaultValue={content.contact.bookingUrl} className={inputCls} {...inv("bookingUrl")} />
          </AdminField>
        </div>
      </section>

      <SaveBar pending={pending} state={state} />
    </form>
  );
}

export function SaveBar({ pending, state, label = "Save changes" }: { pending: boolean; state: Parameters<typeof FormMessage>[0]["state"]; label?: string }) {
  return (
    <div className="sticky bottom-4 z-10 flex flex-col gap-3 rounded-3xl bg-bone p-4 shadow-xl ring-1 ring-ink/10 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex-1 [&_p]:!mt-0">
        <FormMessage state={state} />
        {!state?.message && <p className="px-2 text-sm text-ink-soft">Changes go live on the website as soon as you save.</p>}
      </div>
      <SubmitButton pending={pending} className="!bg-copper hover:!bg-copper-deep">
        {label}
      </SubmitButton>
    </div>
  );
}
