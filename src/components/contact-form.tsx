'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MessageSquareText, User } from 'lucide-react';

const initialState = { name: '', email: '', subject: '', message: '' };

export function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setStatus(null);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const json = await response.json();
      setStatus(json.message || 'Message submitted successfully.');
      setForm(initialState);
    } catch {
      setStatus('Unable to submit the form right now.');
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="rounded-[2.2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.24)] backdrop-blur-2xl">
      <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <p className="text-[11px] uppercase tracking-[0.3em] text-amber-100/72">Contact desk</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Send a message</h2>
        </div>
        {status ? (
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm text-white/70">
            <CheckCircle2 className="h-4 w-4 text-amber-100/80" />
            {status}
          </div>
        ) : null}
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm text-white/70">
          <span className="inline-flex items-center gap-2"><User className="h-4 w-4 text-amber-100/70" />Name</span>
          <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required className="w-full rounded-[1.25rem] border border-white/10 bg-slate-950/40 px-4 py-3 text-white outline-none transition focus:border-amber-300/60 focus:bg-slate-950/55" />
        </label>
        <label className="space-y-2 text-sm text-white/70">
          <span className="inline-flex items-center gap-2"><Mail className="h-4 w-4 text-amber-100/70" />Email</span>
          <input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required className="w-full rounded-[1.25rem] border border-white/10 bg-slate-950/40 px-4 py-3 text-white outline-none transition focus:border-amber-300/60 focus:bg-slate-950/55" />
        </label>
      </div>
      <label className="mt-4 block space-y-2 text-sm text-white/70">
        <span className="inline-flex items-center gap-2"><MessageSquareText className="h-4 w-4 text-amber-100/70" />Subject</span>
        <input value={form.subject} onChange={(event) => setForm({ ...form, subject: event.target.value })} required className="w-full rounded-[1.25rem] border border-white/10 bg-slate-950/40 px-4 py-3 text-white outline-none transition focus:border-amber-300/60 focus:bg-slate-950/55" />
      </label>
      <label className="mt-4 block space-y-2 text-sm text-white/70">
        <span>Message</span>
        <textarea value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} required rows={7} className="w-full rounded-[1.5rem] border border-white/10 bg-slate-950/40 px-4 py-3 text-white outline-none transition focus:border-amber-300/60 focus:bg-slate-950/55" />
      </label>
      <div className="mt-5 flex items-center gap-4">
        <button disabled={pending} className="rounded-full bg-gradient-to-r from-amber-300 to-orange-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-60">{pending ? 'Sending...' : 'Send Message'}</button>
        <p className="text-sm text-white/60">Your message is sent directly through the existing contact API.</p>
      </div>
    </form>
  );
}
