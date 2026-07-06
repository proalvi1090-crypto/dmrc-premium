import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ContentView } from '@/components/content-view';
import { getAllRecords, pathnameFromHref } from '@/lib/site';
import { AnimatedCard, AnimatedSection } from '@/components/animated-section';
import { ArrowUpRight, FileText, Link2 } from 'lucide-react';

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ id?: string }> }): Promise<Metadata> {
  const { id } = await searchParams;
  const record = getAllRecords().find((item) => item.url.includes(`id=${id}`));
  return {
    title: record?.title || 'Notice details',
    description: record?.description || 'Notice detail page'
  };
}

export default async function NoticeDetailPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { id } = await searchParams;
  const record = getAllRecords().find((item) => item.url.includes(`id=${id}`));

  if (!record) {
    notFound();
  }

  const downloads = (record.links ?? []).filter((link) => link.endsWith('.pdf'));
  const internal = (record.links ?? []).filter((link) => link.includes('dmrc.edu.bd') && !link.endsWith('.pdf'));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <AnimatedSection className="rounded-[2.2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
        <nav className="flex items-center gap-2 text-sm text-white/55">
          <Link href="/notice" className="transition hover:text-white">Notice Board</Link>
          <span>/</span>
          <span className="text-white/80">{record.title}</span>
        </nav>
      </AnimatedSection>
      <div className="mt-8 grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
        <ContentView record={record} />
        <aside className="space-y-6">
          <AnimatedCard className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-3"><FileText className="h-5 w-5 text-amber-100/80" /></div>
              <div>
                <h2 className="text-2xl font-semibold text-white">Attachment</h2>
                <p className="mt-1 text-sm text-white/60">Documents linked in the original notice.</p>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              {downloads.length ? downloads.map((link) => (
                <a key={link} href={link} className="group flex items-center justify-between gap-3 rounded-[1.25rem] border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white/80 transition duration-200 hover:bg-white/[0.08]">
                  <span className="break-all">{link.split('/').pop()}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-amber-100/70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )) : <p className="text-sm text-white/55">No PDF attachment detected for this notice.</p>}
            </div>
          </AnimatedCard>
          <AnimatedCard className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-3"><Link2 className="h-5 w-5 text-amber-100/80" /></div>
              <div>
                <h2 className="text-2xl font-semibold text-white">Related pages</h2>
                <p className="mt-1 text-sm text-white/60">Internal pages linked from the notice.</p>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              {internal.map((link) => (
                <Link key={link} href={pathnameFromHref(link)} className="group block rounded-[1.25rem] border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white/80 transition duration-200 hover:bg-white/[0.08]">
                  <span className="flex items-center justify-between gap-3">
                    <span className="break-all">{link}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-amber-100/70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </AnimatedCard>
        </aside>
      </div>
    </div>
  );
}
