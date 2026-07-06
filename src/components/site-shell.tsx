import type { ReactNode } from 'react';
import Link from 'next/link';
import { BookOpenText, Compass, GraduationCap, Layers3, Menu, Search, ShieldCheck, Sparkles, Telescope } from 'lucide-react';
import { SearchBar } from '@/components/search-bar';
import { ThemeToggle } from '@/components/theme-toggle';
import { getNavigation } from '@/lib/site';

export function SiteShell({ children }: { children: ReactNode }) {
  const navigation = getNavigation();

  return (
    <div className="min-h-screen text-white">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-slate-900">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/55 backdrop-blur-2xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 py-4">
            <Link href="/" className="group flex items-center gap-4">
              <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-amber-200 via-amber-300 to-rose-300 text-slate-950 shadow-[0_18px_60px_rgba(251,191,36,0.2)]">
                <span className="text-sm font-extrabold tracking-[0.28em]">DMRC</span>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.8),transparent_40%)] opacity-70" />
              </div>
              <div className="hidden md:block">
                <p className="text-[11px] uppercase tracking-[0.34em] text-amber-100/68">Dr. Mahbubur Rahman Mollah College</p>
                <p className="mt-1 text-sm text-white/68 transition group-hover:text-white">An editorial, premium educational presence</p>
              </div>
            </Link>

            <div className="hidden flex-1 items-center justify-center xl:flex">
              <div className="w-full max-w-2xl">
                <SearchBar />
              </div>
            </div>

            <div className="ml-auto hidden items-center gap-3 xl:flex">
              <Link href="/notice" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/76 transition hover:-translate-y-0.5 hover:bg-white/[0.08]">
                <Sparkles className="h-4 w-4 text-amber-100/80" /> Notices
              </Link>
              <ThemeToggle />
            </div>

            <details className="group relative ml-auto xl:hidden">
              <summary className="list-none cursor-pointer rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-sm font-medium text-white backdrop-blur-xl transition hover:bg-white/[0.09]">
                <span className="inline-flex items-center gap-2"><Menu className="h-4 w-4" /> Menu</span>
              </summary>
              <div className="absolute right-0 top-[calc(100%+0.9rem)] z-50 w-[min(92vw,40rem)] rounded-[2rem] border border-white/10 bg-slate-950/96 p-5 shadow-[0_30px_120px_rgba(0,0,0,0.55)] backdrop-blur-2xl">
                <div className="grid gap-4 sm:grid-cols-2">
                  {navigation.map((item, index) => {
                    const icon = [Compass, GraduationCap, BookOpenText, Layers3, ShieldCheck, Telescope][index % 6];
                    const Icon = icon;
                    return (
                      <div key={item.href} className="rounded-[1.4rem] border border-white/10 bg-white/[0.04] p-4">
                        <Link href={item.href} className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-amber-100">
                          <Icon className="h-4 w-4 text-amber-100/70" />
                          {item.title}
                        </Link>
                        {item.children?.length ? (
                          <div className="mt-3 grid gap-2 text-sm text-white/66">
                            {item.children.slice(0, 5).map((child) => (
                              <Link key={child.href} href={child.href} className="transition hover:text-white">
                                {child.title}
                              </Link>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 flex items-center gap-3 border-t border-white/10 pt-4">
                  <ThemeToggle />
                  <Link href="/search" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/76 transition hover:bg-white/[0.08]">
                    <Search className="h-4 w-4" /> Search
                  </Link>
                </div>
              </div>
            </details>
          </div>

          <div className="pb-4 xl:hidden">
            <SearchBar />
          </div>
        </div>
      </header>
      <main id="content">{children}</main>
      <footer className="border-t border-white/10 bg-slate-950/70">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 shadow-[0_28px_100px_rgba(0,0,0,0.26)] backdrop-blur-2xl lg:grid-cols-[1.3fr_0.8fr_0.8fr]">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.34em] text-amber-100/72">Dr. Mahbubur Rahman Mollah College</p>
              <h2 className="max-w-xl text-2xl font-semibold text-white sm:text-3xl">An elevated digital campus for admissions, notices, academics, and the CMS that powers them.</h2>
              <p className="max-w-2xl text-sm leading-7 text-white/68">
                The website preserves the migrated content and routes while presenting them through a more editorial, luxurious, and highly navigable interface.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-100/72">Explore</h3>
              <ul className="mt-4 space-y-2 text-sm text-white/70">
                <li><Link href="/admission">Admission</Link></li>
                <li><Link href="/notice">Notice Board</Link></li>
                <li><Link href="/gallery">Gallery</Link></li>
                <li><Link href="/search">Search</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-100/72">Portal</h3>
              <ul className="mt-4 space-y-2 text-sm text-white/70">
                <li><a href="https://portal.dmrc.edu.bd" target="_blank" rel="noreferrer">Student Portal</a></li>
                <li><a href="http://admission.dmrc.edu.bd" target="_blank" rel="noreferrer">Online Admission Form</a></li>
                <li><a href="https://wittyems.com/" target="_blank" rel="noreferrer">Powered by Witty EMS</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
