'use client';

import { useEffect, useMemo, useState } from 'react';
import type { AdminSectionKey } from '@/lib/admin-config';
import type { TopicPageData } from '@/lib/topic-pages';
import { CheckCircle2, PencilLine, Trash2 } from 'lucide-react';

const pretty = (value: unknown) => JSON.stringify(value, null, 2);

export function AdminCrudPage({ section, label, description, template, mode }: { section: AdminSectionKey; label: string; description: string; template?: Record<string, unknown>; mode: 'crud' | 'static'; }) {
  const [records, setRecords] = useState<Array<Record<string, unknown>>>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [draft, setDraft] = useState(pretty(template ?? {}));
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const selected = useMemo(() => (selectedIndex === null ? null : records[selectedIndex] ?? null), [records, selectedIndex]);

  async function load() {
    setLoading(true);
    const response = await fetch(`/api/admin/${section}`);
    const json = await response.json();
    setRecords(Array.isArray(json.items) ? json.items : []);
    setLoading(false);
  }

  useEffect(() => {
    void load();
  }, [section]);

  useEffect(() => {
    if (selected) {
      setDraft(pretty(selected));
    } else {
      setDraft(pretty(template ?? {}));
    }
  }, [selected, template]);

  async function submit() {
    setStatus(null);
    try {
      const parsed = JSON.parse(draft) as Record<string, unknown>;
      const method = selected?.id ? 'PATCH' : 'POST';
      const response = await fetch(`/api/admin/${section}${selected?.id ? `?id=${selected.id}` : ''}`, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed)
      });
      if (!response.ok) {
        const error = await response.text();
        throw new Error(error || 'Request failed');
      }
      setStatus('Saved successfully');
      setSelectedIndex(null);
      await load();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Unable to save record');
    }
  }

  async function removeRecord(id?: string) {
    if (!id) return;
    const response = await fetch(`/api/admin/${section}?id=${id}`, { method: 'DELETE' });
    if (!response.ok) {
      setStatus('Delete failed');
      return;
    }
    setStatus('Deleted successfully');
    setSelectedIndex(null);
    await load();
  }

  if (mode === 'static') {
    return (
      <section className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
        <h2 className="text-2xl font-semibold text-white">{label}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-white/70">{description}</p>
      </section>
    );
  }

  return (
    <section className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
        <h2 className="text-2xl font-semibold text-white">{label}</h2>
        <p className="mt-3 text-sm leading-7 text-white/70">{description}</p>
        <div className="mt-5 space-y-3">
          <button type="button" onClick={() => setSelectedIndex(null)} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-300 to-orange-300 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"><PencilLine className="h-4 w-4" />New record</button>
          <div className="max-h-[36rem] space-y-2 overflow-auto pr-1">
            {loading ? <p className="text-sm text-white/55">Loading...</p> : null}
            {records.map((record, index) => (
              <button
                type="button"
                key={String(record.id ?? index)}
                onClick={() => setSelectedIndex(index)}
                className={`block w-full rounded-[1.25rem] border px-4 py-3 text-left text-sm transition duration-200 ${selectedIndex === index ? 'border-amber-300/70 bg-amber-200/15 text-white' : 'border-white/10 bg-slate-950/40 text-white/75 hover:bg-white/[0.08]'}`}
              >
                <div className="font-medium text-white">{String(record.title ?? record.name ?? record.key ?? record.slug ?? record.url ?? `Record ${index + 1}`)}</div>
                <div className="mt-1 text-xs text-white/50">{String(record.id ?? '')}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-2xl font-semibold text-white">Editor</h3>
          {status ? <span className="inline-flex items-center gap-2 text-sm text-amber-100/80"><CheckCircle2 className="h-4 w-4" />{status}</span> : null}
        </div>
        <textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          rows={26}
          className="mt-4 w-full rounded-[1.5rem] border border-white/10 bg-slate-950/45 px-4 py-4 font-mono text-sm text-white outline-none transition focus:border-amber-300/60 focus:bg-slate-950/60"
        />
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" onClick={submit} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-300 to-orange-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"><CheckCircle2 className="h-4 w-4" />Save</button>
          <button type="button" onClick={() => setDraft(pretty(selected ?? template ?? {}))} className="rounded-full border border-white/10 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.08]">Reset</button>
          <button type="button" onClick={() => selected?.id && removeRecord(String(selected.id))} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.08] disabled:opacity-50" disabled={!selected?.id}><Trash2 className="h-4 w-4" />Delete</button>
        </div>
      </div>
    </section>
  );
}
