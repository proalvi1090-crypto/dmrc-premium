import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ContentView } from '@/components/content-view';
import { breadcrumbForPath, pageByPath, pathnameFromHref } from '@/lib/site';
import { AnimatedCard, AnimatedSection } from '@/components/animated-section';
import { ArrowUpRight, FileText, Link2, Sparkles } from 'lucide-react';

export async function generateMetadata({ params }: { params: Promise<{ slug?: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const pathname = `/${(slug ?? []).join('/')}`.replace(/\/+$/, '') || '/';
  const record = pageByPath(pathname);
  return {
    title: record?.title || 'DMRC',
    description: record?.description || 'DMRC page'
  };
}

export default async function CatchAllPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = await params;
  const pathname = `/${(slug ?? []).join('/')}`.replace(/\/+$/, '') || '/';
  const record = pageByPath(pathname);

  if (!record) {
    notFound();
  }

  const breadcrumbs = breadcrumbForPath(pathname);
  const related = (record.links ?? [])
    .filter((link) => link.includes('dmrc.edu.bd') && !link.endsWith('.pdf'))
    .slice(0, 6);
  const downloads = (record.links ?? []).filter((link) => link.endsWith('.pdf')).slice(0, 6);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <AnimatedSection className="rounded-[2.2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-white/55">
        {breadcrumbs.map((crumb, index) => (
          <span key={crumb.href} className="flex items-center gap-2">
            {index > 0 ? <span aria-hidden="true">/</span> : null}
            <Link href={crumb.href} className="transition hover:text-white">
              {crumb.label}
            </Link>
          </span>
        ))}
        </nav>
      </AnimatedSection>

      <div className="mt-8 grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
        <div>
          <ContentView record={record} />
        </div>
        <aside className="space-y-6">
          <AnimatedCard className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-3"><Link2 className="h-5 w-5 text-amber-100/80" /></div>
              <div>
                <h2 className="text-2xl font-semibold text-white">Related Links</h2>
                <p className="mt-1 text-sm text-white/60">Connected pages from the original crawl.</p>
              </div>
            </div>
            <div className="mt-4 grid gap-3">
              {related.map((link) => (
                <Link key={link} href={pathnameFromHref(link)} className="group rounded-[1.25rem] border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white/78 transition duration-200 hover:bg-white/[0.08]">
                  <span className="flex items-center justify-between gap-3">
                    <span className="break-all">{link}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-amber-100/70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </AnimatedCard>

          <AnimatedCard className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-3"><FileText className="h-5 w-5 text-amber-100/80" /></div>
              <div>
                <h2 className="text-2xl font-semibold text-white">Downloads</h2>
                <p className="mt-1 text-sm text-white/60">Files referenced by this page.</p>
              </div>
            </div>
            <div className="mt-4 grid gap-3">
              {downloads.length ? downloads.map((link) => (
                <a key={link} href={link} className="group rounded-[1.25rem] border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white/78 transition duration-200 hover:bg-white/[0.08]">
                  <span className="flex items-center justify-between gap-3">
                    <span>{link.split('/').pop()}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-amber-100/70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              )) : <p className="text-sm text-white/55">No downloadable file was attached to this page record.</p>}
            </div>
          </AnimatedCard>

          <AnimatedCard className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-amber-300/18 via-white/[0.04] to-orange-400/10 p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-3"><Sparkles className="h-5 w-5 text-amber-100/80" /></div>
              <div>
                <h2 className="text-2xl font-semibold text-white">Admission CTA</h2>
                <p className="mt-1 text-sm text-white/60">The original admission form remains linked from the live DMRC ecosystem.</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-white/72">The original admission form remains linked from the live DMRC ecosystem.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href="http://admission.dmrc.edu.bd/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950">Online Admission Form <ArrowUpRight className="h-4 w-4" /></a>
              <Link href="/contact-us" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white">Contact <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
          </AnimatedCard>
        </aside>
      </div>
    </div>
  );
}
