'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl items-center px-4 py-16 text-center sm:px-6 lg:px-8">
      <div className="w-full rounded-[2.2rem] border border-white/10 bg-white/[0.05] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.24)] backdrop-blur-2xl">
        <div className="mx-auto inline-flex rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-amber-100/80"><AlertTriangle className="h-6 w-6" /></div>
        <p className="mt-5 text-xs uppercase tracking-[0.32em] text-amber-100/70">Unexpected error</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Something went wrong</h1>
        <p className="mt-4 text-sm leading-7 text-white/70">The page failed to render. Retry the current route or return home.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button onClick={reset} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-300 to-orange-300 px-6 py-3 text-sm font-semibold text-slate-950"><RotateCcw className="h-4 w-4" /> Try again</button>
          <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-white"><Home className="h-4 w-4" /> Home</Link>
        </div>
      </div>
    </div>
  );
}
