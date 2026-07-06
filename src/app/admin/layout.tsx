import type { ReactNode } from 'react';
import Link from 'next/link';
import { ShieldCheck, Sparkles } from 'lucide-react';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen text-white">
      <div className="border-b border-white/10 bg-slate-950/55 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/admin" className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm text-white/78 transition hover:bg-white/[0.08]">
            <ShieldCheck className="h-4 w-4 text-amber-100/75" /> DMRC Admin Dashboard
          </Link>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-[11px] uppercase tracking-[0.3em] text-white/55">
            <Sparkles className="h-3.5 w-3.5 text-amber-100/75" /> CMS operations
          </span>
        </div>
      </div>
      {children}
    </div>
  );
}
