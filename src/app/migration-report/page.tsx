import { getInventory } from '@/lib/site';
import { AnimatedCard, AnimatedSection } from '@/components/animated-section';
import { AlertTriangle, Database, FileText, Image as ImageIcon, ScrollText } from 'lucide-react';

export default function MigrationReportPage() {
  const inventory = getInventory();
  const pdfs = inventory.records.filter((record) => record.url.endsWith('.pdf') || record.content_type?.includes('pdf'));
  const htmlPages = inventory.records.filter((record) => record.content_type?.includes('html'));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <AnimatedSection className="relative overflow-hidden rounded-[2.4rem] border border-white/10 bg-gradient-to-br from-slate-200/10 via-white/[0.05] to-amber-300/10 p-8 shadow-[0_30px_120px_rgba(0,0,0,0.24)] backdrop-blur-2xl lg:p-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(255,255,255,0.16),transparent_28%),radial-gradient(circle_at_100%_20%,rgba(251,191,36,0.14),transparent_28%)]" />
        <div className="relative flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-white/65">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-white/70"><Database className="h-3.5 w-3.5 text-amber-100/80" /> Migration report</span>
        </div>
        <h1 className="relative mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">DMRC crawl inventory</h1>
        <p className="relative mt-4 max-w-3xl text-sm leading-7 text-white/70">
          This report is generated from the live sitemap crawl saved in `src/data/dmrc-crawl.json`.
        </p>
        <div className="relative mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'URLs', value: inventory.count, icon: ScrollText },
            { label: 'HTML pages', value: htmlPages.length, icon: FileText },
            { label: 'PDF assets', value: pdfs.length, icon: FileText },
            { label: 'Crawl failures', value: inventory.failures.length, icon: AlertTriangle }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-[1.5rem] border border-white/10 bg-slate-950/35 p-5 backdrop-blur-xl">
                <div className="inline-flex rounded-2xl border border-white/10 bg-white/[0.05] p-3 text-amber-100/80"><Icon className="h-4 w-4" /></div>
                <div className="mt-4 text-[11px] uppercase tracking-[0.26em] text-white/45">{item.label}</div>
                <div className="mt-2 text-3xl font-semibold text-white">{item.value}</div>
              </div>
            );
          })}
        </div>
      </AnimatedSection>

      <div className="mt-8 grid gap-8 xl:grid-cols-2">
        <AnimatedCard className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
          <h2 className="text-2xl font-semibold text-white">Failures</h2>
          <div className="mt-4 space-y-3 text-sm text-white/75">
            {inventory.failures.length ? inventory.failures.map((failure) => (
              <div key={failure.url} className="rounded-[1.25rem] border border-white/10 bg-slate-950/40 p-4">
                <div className="break-all text-amber-100/80">{failure.url}</div>
                <div className="mt-2 text-white/55">{failure.error}</div>
              </div>
            )) : <p>No crawl failures were recorded.</p>}
          </div>
        </AnimatedCard>

        <AnimatedCard className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
          <h2 className="text-2xl font-semibold text-white">Route inventory</h2>
          <div className="mt-4 max-h-[42rem] space-y-2 overflow-auto pr-2 text-sm text-white/70">
            {inventory.records.map((record) => (
              <div key={record.url} className="rounded-[1.25rem] border border-white/10 bg-slate-950/40 px-4 py-3">
                <div className="break-all text-white">{record.url}</div>
                <div className="mt-1 text-xs uppercase tracking-[0.22em] text-white/45">{record.title || record.content_type || 'Asset'}</div>
              </div>
            ))}
          </div>
        </AnimatedCard>
      </div>
    </div>
  );
}
