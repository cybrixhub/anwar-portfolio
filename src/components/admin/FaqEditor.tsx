"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { saveFaqs } from "@/app/admin/actions";
import type { Faq } from "@/lib/server/data";
import { SaveBar } from "./ContentForm";
import { inputCls, useAdminForm } from "./ui";

type Row = Faq & { key: number };
let seq = 0;
const withKeys = (list: Faq[]): Row[] => list.map((f) => ({ ...f, key: ++seq }));

function FaqList({ title, description, rows, setRows }: { title: string; description: string; rows: Row[]; setRows: (r: Row[]) => void }) {
  const update = (i: number, patch: Partial<Faq>) => setRows(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  const move = (i: number, d: -1 | 1) => {
    const next = [...rows];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    setRows(next);
  };
  return (
    <section className="rounded-3xl bg-bone p-5 ring-1 ring-ink/10 sm:p-8">
      <h2 className="serif text-2xl">{title}</h2>
      <p className="mt-1 text-sm text-ink-soft">{description}</p>
      <ol className="mt-6 space-y-4">
        {rows.map((r, i) => (
          <li key={r.key} className="rounded-2xl bg-limestone p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-[0.16em] text-ink-soft">Question {i + 1}</span>
              <div className="flex gap-1">
                <button type="button" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move up" className="grid size-9 place-items-center rounded-full hover:bg-bone disabled:opacity-30">
                  <ArrowUp aria-hidden className="size-4" />
                </button>
                <button type="button" disabled={i === rows.length - 1} onClick={() => move(i, 1)} aria-label="Move down" className="grid size-9 place-items-center rounded-full hover:bg-bone disabled:opacity-30">
                  <ArrowDown aria-hidden className="size-4" />
                </button>
                <button type="button" onClick={() => setRows(rows.filter((_, j) => j !== i))} aria-label="Remove question" className="grid size-9 place-items-center rounded-full text-[#a33a2b] hover:bg-[#a33a2b]/10">
                  <Trash2 aria-hidden className="size-4" />
                </button>
              </div>
            </div>
            <input value={r.q} onChange={(e) => update(i, { q: e.target.value })} aria-label={`Question ${i + 1}`} placeholder="Question" className={`${inputCls} mt-3 font-medium`} />
            <textarea value={r.a} onChange={(e) => update(i, { a: e.target.value })} aria-label={`Answer ${i + 1}`} placeholder="Answer" rows={3} className={`${inputCls} mt-2 resize-y`} />
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={() => setRows([...rows, { q: "", a: "", key: ++seq }])}
        className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm ring-1 ring-ink/15 hover:ring-copper"
      >
        <Plus aria-hidden className="size-4" /> Add question
      </button>
    </section>
  );
}

export function FaqEditor({ clubFaqs, faqs, careerFaqs }: { clubFaqs: Faq[]; faqs: Faq[]; careerFaqs: Faq[] }) {
  const { state, onSubmit, pending } = useAdminForm(saveFaqs);
  const [club, setClub] = useState(() => withKeys(clubFaqs));
  const [site, setSite] = useState(() => withKeys(faqs));
  const [careers, setCareers] = useState(() => withKeys(careerFaqs));
  const strip = (rows: Row[]) => JSON.stringify(rows.map(({ q, a }) => ({ q, a })));
  return (
    <form method="post" onSubmit={onSubmit} className="mt-8 space-y-6">
      <input type="hidden" name="clubFaqs" value={strip(club)} />
      <input type="hidden" name="faqs" value={strip(site)} />
      <input type="hidden" name="careerFaqs" value={strip(careers)} />
      <FaqList title="Club FAQ" description="Shown on the membership page and first on the FAQ page." rows={club} setRows={setClub} />
      <FaqList title="Consulting FAQ" description="Shown on the FAQ page." rows={site} setRows={setSite} />
      <FaqList title="Opportunities FAQ" description="Shown at the bottom of the opportunities page." rows={careers} setRows={setCareers} />
      <SaveBar pending={pending} state={state} label="Save FAQs" />
    </form>
  );
}
