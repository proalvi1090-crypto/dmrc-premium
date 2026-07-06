import Link from 'next/link';
import { getStats, getNotices, getDownloads } from '@/lib/site';
import { AnimatedCard, AnimatedSection } from '@/components/animated-section';
import { ArrowUpRight, Database, LayoutDashboard, Newspaper, Sparkles } from 'lucide-react';

export default function AdminPage() {
  const stats = getStats();
  const notices = getNotices().slice(0, 5);
  const downloads = getDownloads().slice(0, 5);
  const shortcuts = [
    ['Pages', '/admin/pages'],
    ['Menus', '/admin/menus'],
    ['Notices', '/admin/notices'],
    ['Gallery', '/admin/gallery'],
    ['Faculty', '/admin/faculty'],
    ['Departments', '/admin/departments'],
    ['Downloads', '/admin/downloads'],
    ['Users', '/admin/users'],
    ['Roles', '/admin/roles'],
    ['Media', '/admin/media'],
    ['SEO', '/admin/seo'],
    ['Settings', '/admin/settings']
  ] as const;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <AnimatedSection className="relative overflow-hidden rounded-[2.4rem] border border-white/10 bg-gradient-to-br from-amber-300/18 via-white/5 to-cyan-300/10 p-8 shadow-[0_30px_120px_rgba(0,0,0,0.28)] backdrop-blur-2xl lg:p-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(56,189,248,0.14),transparent_24%)]" />
        <div className="relative flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-white/65">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-white/70"><LayoutDashboard className="h-3.5 w-3.5 text-amber-100/80" /> Admin overview</span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-white/55">Content management</span>
        </div>
        <div className="relative mt-5 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">CMS overview</h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-white/72 sm:text-lg">
              This admin shell is prepared for pages, menus, notices, faculty, departments, media, SEO, users, roles, analytics, and downloadable assets.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-2">
            {[
              ['Pages', stats.pages],
              ['Notices', stats.notices],
              ['Downloads', stats.downloads],
              ['Images', stats.images]
            ].map(([label, value]) => (
              <div key={label as string} className="rounded-[1.3rem] border border-white/10 bg-slate-950/30 px-4 py-4 backdrop-blur-xl">
                <div className="text-[11px] uppercase tracking-[0.26em] text-white/45">{label}</div>
                <div className="mt-2 text-2xl font-semibold text-white">{value as number}</div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <div className="mt-8 grid gap-8 xl:grid-cols-2">
        <AnimatedCard className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-3"><Database className="h-5 w-5 text-amber-100/80" /></div>
            <div>
              <h2 className="text-2xl font-semibold text-white">CMS shortcuts</h2>
              <p className="mt-1 text-sm text-white/60">Direct access to the production-ready admin modules.</p>
            </div>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {shortcuts.map(([label, href]) => (
              <Link key={href} href={href} className="group rounded-[1.25rem] border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white/78 transition duration-200 hover:-translate-y-0.5 hover:bg-white/[0.08]">
                <span className="flex items-center justify-between gap-3">
                  {label}
                  <ArrowUpRight className="h-4 w-4 text-amber-100/70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </AnimatedCard>

        <div className="space-y-8">
          <AnimatedCard className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-3"><Newspaper className="h-5 w-5 text-amber-100/80" /></div>
              <div>
                <h2 className="text-2xl font-semibold text-white">Latest notices</h2>
                <p className="mt-1 text-sm text-white/60">Recent content surfaced from the migrated crawl.</p>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              {notices.map((notice) => (
                <Link key={notice.href} href={notice.href} className="block rounded-[1.25rem] border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white/80 transition duration-200 hover:bg-white/[0.08]">
                  {notice.title}
                </Link>
              ))}
            </div>
          </AnimatedCard>

          <AnimatedCard className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-3"><Sparkles className="h-5 w-5 text-amber-100/80" /></div>
              <div>
                <h2 className="text-2xl font-semibold text-white">Recent downloads</h2>
                <p className="mt-1 text-sm text-white/60">PDF assets stay linked without altering the underlying behavior.</p>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              {downloads.map((download) => (
                <a key={download.url} href={download.url} className="block rounded-[1.25rem] border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white/80 transition duration-200 hover:bg-white/[0.08]">
                  {download.title || download.url.split('/').pop()}
                </a>
              ))}
            </div>
          </AnimatedCard>
        </div>
      </div>
    </div>
  );
}
