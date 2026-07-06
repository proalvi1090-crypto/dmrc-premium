import Link from 'next/link';
import Image from 'next/image';
import { AnimatedCard, AnimatedSection } from '@/components/animated-section';
import { SearchBar } from '@/components/search-bar';
import { getDownloads, getGalleryImages, getNotices, getStats, getHomeRecord } from '@/lib/site';
import { ArrowUpRight, Award, BookOpenText, Camera, Compass, GraduationCap, Megaphone, Sparkles } from 'lucide-react';

export default function HomePage() {
  const stats = getStats();
  const notices = getNotices().slice(0, 8);
  const downloads = getDownloads().slice(0, 6);
  const gallery = getGalleryImages().slice(0, 6);
  const home = getHomeRecord();
  const heroImage = home?.images?.[0];
  const highlights = [
    { label: 'Academic leadership', value: 'Focused guidance' },
    { label: 'Admissions', value: 'A clear path in' },
    { label: 'Notices', value: 'Live bulletin' },
    { label: 'Gallery', value: 'Campus stories' }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <AnimatedSection className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-amber-300/18 via-white/[0.05] to-cyan-300/10 p-8 shadow-[0_30px_120px_rgba(0,0,0,0.28)] backdrop-blur-2xl lg:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.16),transparent_26%),radial-gradient(circle_at_100%_0%,rgba(56,189,248,0.14),transparent_28%)]" />
          <div className="relative flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-white/64">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-white/72"><Sparkles className="h-3.5 w-3.5 text-amber-100/80" /> Official website rebuild</span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-white/55">DMRC</span>
          </div>
          <h1 className="relative mt-5 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Dr. Mahbubur Rahman Mollah College
          </h1>
          <p className="relative mt-5 max-w-3xl text-base leading-8 text-white/72 sm:text-lg">
            {home?.description || 'Content-preserving redesign based on the live DMRC website sitemap and page inventory.'}
          </p>
          <div className="relative mt-7 max-w-2xl">
            <SearchBar />
          </div>
          <div className="relative mt-7 flex flex-wrap gap-3">
            <Link href="/admission" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-300 to-orange-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5">
              Admission <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link href="/notice" className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.1]">
              <Megaphone className="h-4 w-4 text-amber-100/80" /> Notice Board
            </Link>
            <Link href="/gallery" className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.1]">
              <Camera className="h-4 w-4 text-amber-100/80" /> Gallery
            </Link>
          </div>
        </div>

        <AnimatedCard className="rounded-[2.5rem] border border-white/10 bg-white/[0.05] p-4 shadow-[0_28px_100px_rgba(0,0,0,0.24)] backdrop-blur-2xl">
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/55">
            {heroImage ? (
              <Image src={heroImage} alt="DMRC hero" width={1200} height={900} className="h-[32rem] w-full object-cover" priority />
            ) : (
              <div className="flex h-[32rem] items-center justify-center text-white/50">Hero image unavailable in crawl snapshot</div>
            )}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ['Pages', stats.pages],
              ['Notices', stats.notices],
              ['Downloads', stats.downloads],
              ['Images', stats.images]
            ].map(([label, value]) => (
              <div key={label as string} className="rounded-[1.3rem] border border-white/10 bg-slate-950/40 px-4 py-4 text-center">
                <div className="text-2xl font-semibold text-white">{value as number}</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.24em] text-white/42">{label}</div>
              </div>
            ))}
          </div>
        </AnimatedCard>
      </AnimatedSection>

      <AnimatedSection className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {highlights.map((item, index) => {
          const icons = [GraduationCap, BookOpenText, Megaphone, Award];
          const Icon = icons[index];
          return (
            <div key={item.label} className="rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-5 shadow-[0_18px_60px_rgba(0,0,0,0.18)] backdrop-blur-2xl">
              <div className="inline-flex rounded-2xl border border-white/10 bg-white/[0.05] p-3 text-amber-100/80"><Icon className="h-5 w-5" /></div>
              <div className="mt-4 text-[11px] uppercase tracking-[0.28em] text-white/42">{item.label}</div>
              <div className="mt-2 text-base font-medium text-white">{item.value}</div>
            </div>
          );
        })}
      </AnimatedSection>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <AnimatedCard className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-2xl font-semibold text-white">Latest Notices</h2>
            <Link href="/notice" className="inline-flex items-center gap-2 text-sm text-amber-100/80">View all <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-5 grid gap-4">
            {notices.map((notice, index) => (
              <Link key={notice.href} href={notice.href} className={`group rounded-[1.4rem] border border-white/10 bg-slate-950/40 p-4 transition duration-200 hover:-translate-y-0.5 hover:bg-white/[0.08] ${index === 0 ? 'md:p-5' : ''}`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-white">{notice.title}</p>
                    <p className="mt-2 text-xs leading-6 text-white/60">{notice.excerpt}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-amber-100/70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </AnimatedCard>

        <AnimatedCard className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-2xl font-semibold text-white">Downloads</h2>
            <Link href="/download/list" className="inline-flex items-center gap-2 text-sm text-amber-100/80">Open list <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-5 grid gap-4">
            {downloads.map((file) => (
              <Link key={file.url} href={file.url} className="group rounded-[1.4rem] border border-white/10 bg-slate-950/40 p-4 transition duration-200 hover:-translate-y-0.5 hover:bg-white/[0.08]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-white">{file.title || file.url.split('/').pop()}</p>
                    <p className="mt-2 break-all text-xs text-white/55">{file.url}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-amber-100/70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </AnimatedCard>
      </div>

      <AnimatedSection className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-2xl font-semibold text-white">Gallery</h2>
          <Link href="/photo-gallery" className="inline-flex items-center gap-2 text-sm text-amber-100/80">Browse gallery <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {gallery.map((image, index) => (
            <div key={image} className={`group overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/40 ${index === 0 ? 'sm:col-span-2 xl:col-span-2' : ''}`}>
              <Image src={image} alt="DMRC gallery image" width={900} height={700} className={`w-full object-cover transition duration-700 group-hover:scale-[1.04] ${index === 0 ? 'h-72' : 'h-60'}`} />
            </div>
          ))}
        </div>
      </AnimatedSection>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <AnimatedCard className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-amber-300/18 via-white/[0.04] to-orange-400/10 p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-3"><Compass className="h-5 w-5 text-amber-100/80" /></div>
            <div>
              <h2 className="text-3xl font-semibold text-white">Student Portal Android App</h2>
              <p className="mt-1 text-sm text-white/62">Portal access and app documentation remain linked exactly as before.</p>
            </div>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70">
            The original site links the student portal and the Android app manual. These live links remain intact in the rebuilt experience.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="https://portal.dmrc.edu.bd" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5">
              Student Portal <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href="https://dmrc.edu.bd/admin/uploads/dmrc/website/DMRC_Android_App_User_Manual.pdf" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.1]">
              App Manual PDF <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </AnimatedCard>

        <AnimatedCard className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
          <h2 className="text-2xl font-semibold text-white">What was crawled</h2>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-white/70">
            <li>75 sitemap URLs mapped from the live DMRC site.</li>
            <li>60 HTML pages and 14 PDF assets captured.</li>
            <li>One admission page timed out during the live crawl and is flagged in the migration report.</li>
            <li>Homepage, notices, gallery assets, and portal links remain represented in the rebuilt content model.</li>
          </ul>
        </AnimatedCard>
      </div>
    </div>
  );
}
