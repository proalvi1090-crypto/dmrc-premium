'use client';

import { useEffect, useMemo, useState, useTransition } from 'react';
import Link from 'next/link';
import { Search, Sparkles } from 'lucide-react';
import type { SearchResult } from '@/types/site';

export function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isPending, startTransition] = useTransition();

  const normalized = useMemo(() => query.trim(), [query]);

  useEffect(() => {
    if (!normalized) {
      setResults([]);
      return;
    }

    const timer = window.setTimeout(() => {
      startTransition(() => {
        void (async () => {
          const response = await fetch(`/api/search?q=${encodeURIComponent(normalized)}`);
          const json = (await response.json()) as { results: SearchResult[] };
          setResults(json.results);
        })();
      });
    }, 180);

    return () => window.clearTimeout(timer);
  }, [normalized, startTransition]);

  return (
    <div className="relative w-full max-w-2xl">
      <label className="sr-only" htmlFor="site-search">
        Search everything
      </label>
      <div className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-white/45">
        <Search className="h-4 w-4" />
      </div>
      <input
        id="site-search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search notices, pages, downloads, galleries..."
        className="w-full rounded-[1.25rem] border border-white/10 bg-white/[0.06] py-4 pl-11 pr-5 text-sm text-white outline-none backdrop-blur-2xl placeholder:text-white/40 transition focus:border-amber-300/70 focus:bg-white/[0.09]"
      />
      {(normalized || isPending) && results.length > 0 ? (
        <div className="absolute left-0 right-0 top-[calc(100%+0.75rem)] z-20 max-h-[22rem] overflow-auto rounded-[1.75rem] border border-white/10 bg-slate-950/96 p-2 shadow-[0_32px_120px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
          <div className="flex items-center justify-between px-3 pb-2 pt-1 text-[11px] uppercase tracking-[0.26em] text-white/38">
            <span>Live results</span>
            <span className="inline-flex items-center gap-1 text-amber-100/70"><Sparkles className="h-3.5 w-3.5" /> Premium search</span>
          </div>
          {results.map((result) => (
            <Link
              key={`${result.kind}-${result.href}`}
              href={result.href}
              className="block rounded-[1.25rem] px-4 py-3 transition duration-200 hover:bg-white/8"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-white">{result.title}</p>
                <span className="rounded-full border border-white/10 px-2 py-1 text-[10px] uppercase tracking-[0.24em] text-amber-100/70">
                  {result.kind}
                </span>
              </div>
              <p className="mt-1 text-xs leading-5 text-white/60">{result.excerpt}</p>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
