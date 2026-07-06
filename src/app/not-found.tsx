import Link from 'next/link';
import { ArrowLeft, Compass, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl items-center px-4 py-16 text-center sm:px-6 lg:px-8">
      <div className="w-full rounded-[2.2rem] border border-white/10 bg-white/[0.05] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.24)] backdrop-blur-2xl">
        <div className="mx-auto inline-flex rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-amber-100/80"><Compass className="h-6 w-6" /></div>
        <p className="mt-5 text-xs uppercase tracking-[0.32em] text-amber-100/70">404</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Page not found</h1>
        <p className="mt-4 text-sm leading-7 text-white/70">
          The requested page was not found in the migrated sitemap snapshot.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-300 to-orange-300 px-6 py-3 text-sm font-semibold text-slate-950">
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
          <Link href="/search" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-white">
            <Search className="h-4 w-4" /> Search site
          </Link>
        </div>
      </div>
    </div>
  );
}
