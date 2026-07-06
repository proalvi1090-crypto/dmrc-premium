import Link from 'next/link';
import Image from 'next/image';
import type { TopicPageData } from '@/lib/topic-pages';
import { ContentView } from '@/components/content-view';
import { SearchBar } from '@/components/search-bar';
import { getGalleryImages, getDownloads, getNoticeRecords, pathnameFromHref } from '@/lib/site';
import { AnimatedCard, AnimatedSection } from '@/components/animated-section';
import { ArrowRight, BookOpenText, CalendarDays, Camera, FileText, GraduationCap, LibraryBig, Search, Sparkles } from 'lucide-react';

const layoutTone: Record<TopicPageData['key'], { accent: string; kicker: string; icon: typeof Sparkles }> = {
  about: { accent: 'from-amber-300/20 via-white/5 to-cyan-300/10', kicker: 'Campus overview', icon: GraduationCap },
  administration: { accent: 'from-sky-300/18 via-white/5 to-emerald-300/10', kicker: 'Operations and leadership', icon: BookOpenText },
  chairman: { accent: 'from-rose-300/20 via-white/5 to-amber-300/10', kicker: 'Message and leadership', icon: Sparkles },
  principal: { accent: 'from-cyan-300/20 via-white/5 to-amber-300/10', kicker: 'Academic leadership', icon: GraduationCap },
  faculty: { accent: 'from-violet-300/20 via-white/5 to-cyan-300/10', kicker: 'People and profiles', icon: BookOpenText },
  departments: { accent: 'from-emerald-300/20 via-white/5 to-sky-300/10', kicker: 'Academic pathways', icon: LibraryBig },
  academic: { accent: 'from-amber-300/20 via-white/5 to-violet-300/10', kicker: 'Academic information', icon: CalendarDays },
  admission: { accent: 'from-orange-300/20 via-white/5 to-amber-300/10', kicker: 'Admission journey', icon: FileText },
  notice: { accent: 'from-amber-300/20 via-white/5 to-rose-300/10', kicker: 'Notice board', icon: Sparkles },
  events: { accent: 'from-fuchsia-300/20 via-white/5 to-amber-300/10', kicker: 'Events and stories', icon: CalendarDays },
  gallery: { accent: 'from-cyan-300/20 via-white/5 to-emerald-300/10', kicker: 'Visual archive', icon: Camera },
  downloads: { accent: 'from-emerald-300/20 via-white/5 to-cyan-300/10', kicker: 'Documents and PDFs', icon: FileText },
  contact: { accent: 'from-sky-300/20 via-white/5 to-amber-300/10', kicker: 'Contact and access', icon: Search },
  search: { accent: 'from-slate-300/20 via-white/5 to-amber-300/10', kicker: 'Search the archive', icon: Search },
  faq: { accent: 'from-white/10 via-white/5 to-amber-300/10', kicker: 'Help and support', icon: Sparkles },
  privacy: { accent: 'from-white/10 via-white/5 to-cyan-300/10', kicker: 'Policy and privacy', icon: BookOpenText },
  terms: { accent: 'from-white/10 via-white/5 to-rose-300/10', kicker: 'Terms and use', icon: BookOpenText }
};

export function TopicPage({ data }: { data: TopicPageData }) {
  const notices = getNoticeRecords().slice(0, 8);
  const downloads = getDownloads().slice(0, 8);
  const gallery = getGalleryImages().slice(0, 9);
  const tone = layoutTone[data.key];
  const stats = [
    ['Records', data.records.length],
    ['Notices', notices.length],
    ['Downloads', downloads.length],
    ['Gallery', gallery.length]
  ];

  const recordGrid = data.key === 'notice' || data.key === 'downloads' || data.key === 'gallery'
    ? 'xl:grid-cols-[1fr_0.78fr]'
    : 'xl:grid-cols-[1.08fr_0.92fr]';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <AnimatedSection className={`relative overflow-hidden rounded-[2.4rem] border border-white/10 bg-gradient-to-br ${tone.accent} p-8 shadow-[0_30px_120px_rgba(0,0,0,0.26)] backdrop-blur-2xl lg:p-10`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.18),transparent_22%),radial-gradient(circle_at_100%_0%,rgba(255,255,255,0.12),transparent_26%)]" />
        <div className="relative flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-white/64">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-2 text-[10px] tracking-[0.28em] text-white/72"><tone.icon className="h-3.5 w-3.5 text-amber-100/80" /> {tone.kicker}</span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-white/55">DMRC migrated content</span>
        </div>
        <div className="relative mt-5 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">{data.title}</h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-white/72 sm:text-lg">{data.description}</p>
            {data.note ? <p className="mt-4 max-w-3xl text-sm leading-7 text-amber-50/85">{data.note}</p> : null}
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-2">
            {stats.map(([label, value]) => (
              <div key={label as string} className="rounded-[1.3rem] border border-white/10 bg-slate-950/30 px-4 py-4 backdrop-blur-xl">
                <div className="text-[11px] uppercase tracking-[0.26em] text-white/45">{label}</div>
                <div className="mt-2 text-2xl font-semibold text-white">{value as number}</div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {data.missingSource ? (
        <AnimatedSection className="mt-8 rounded-[2rem] border border-amber-200/20 bg-amber-200/10 p-6 text-sm leading-7 text-amber-50">
          This route is preserved for navigation completeness, but the live source crawl did not contain a dedicated page for it.
        </AnimatedSection>
      ) : null}

      <div className={`mt-10 grid gap-8 ${recordGrid}`}>
        <div className="space-y-8">
          {data.records.length ? data.records.map((record) => (
            <ContentView key={record.url} record={record} />
          )) : null}

          {data.title === 'Search' ? (
            <AnimatedSection className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
              <SearchBar />
            </AnimatedSection>
          ) : null}

          {data.key === 'notice' ? (
            <AnimatedSection className="grid gap-4 sm:grid-cols-2">
              {notices.slice(0, 4).map((notice, index) => (
                <Link key={notice.href} href={notice.href} className="group rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-5 transition duration-200 hover:-translate-y-0.5 hover:bg-white/[0.08]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] uppercase tracking-[0.26em] text-white/42">Notice {index + 1}</span>
                    <ArrowRight className="h-4 w-4 text-amber-100/70 transition group-hover:translate-x-0.5" />
                  </div>
                  <p className="mt-4 text-sm leading-7 text-white/82">{notice.title}</p>
                </Link>
              ))}
            </AnimatedSection>
          ) : null}
        </div>

        <aside className="space-y-6">
          <AnimatedSection className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
            <h2 className="text-2xl font-semibold text-white">Related links</h2>
            <div className="mt-4 grid gap-3">
              {(data.records.length ? data.records.flatMap((record) => (record.links ?? []).slice(0, 4)) : []).slice(0, 8).map((link) => (
                <a key={link} href={link} className="group rounded-[1.25rem] border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white/78 transition duration-200 hover:-translate-y-0.5 hover:bg-white/[0.08]">
                  {link}
                </a>
              ))}
              {!data.records.length ? (
                <div className="space-y-3 text-sm text-white/70">
                  <Link href="/" className="block rounded-[1.25rem] border border-white/10 bg-slate-950/40 px-4 py-3 transition duration-200 hover:bg-white/[0.08]">Home</Link>
                  <Link href="/notice" className="block rounded-[1.25rem] border border-white/10 bg-slate-950/40 px-4 py-3 transition duration-200 hover:bg-white/[0.08]">Notice Board</Link>
                  <Link href="/gallery" className="block rounded-[1.25rem] border border-white/10 bg-slate-950/40 px-4 py-3 transition duration-200 hover:bg-white/[0.08]">Gallery</Link>
                </div>
              ) : null}
            </div>
          </AnimatedSection>

          <AnimatedSection className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
            <h2 className="text-2xl font-semibold text-white">Downloads</h2>
            <div className="mt-4 space-y-3">
              {downloads.map((download) => (
                <a key={download.url} href={download.url} className="block rounded-[1.25rem] border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white/78 transition duration-200 hover:bg-white/[0.08]">
                  {download.title || download.url.split('/').pop()}
                </a>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
            <h2 className="text-2xl font-semibold text-white">Notices</h2>
            <div className="mt-4 space-y-3">
              {notices.map((notice) => (
                <Link key={notice.href} href={notice.href} className="block rounded-[1.25rem] border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white/78 transition duration-200 hover:bg-white/[0.08]">
                  {notice.title}
                </Link>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
            <h2 className="text-2xl font-semibold text-white">Gallery</h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {gallery.map((image) => (
                <div key={image} className="overflow-hidden rounded-[1.25rem] border border-white/10 bg-slate-950/40">
                  <Image src={image} alt="DMRC gallery image" width={500} height={380} className="h-32 w-full object-cover" />
                </div>
              ))}
            </div>
          </AnimatedSection>
        </aside>
      </div>
    </div>
  );
}
