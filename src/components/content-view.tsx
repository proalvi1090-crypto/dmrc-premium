import Image from 'next/image';
import Link from 'next/link';
import type { SiteRecord } from '@/types/site';
import { pathnameFromHref } from '@/lib/site';
import { AnimatedCard, AnimatedSection } from '@/components/animated-section';
import { ArrowUpRight, Images, Link2, Newspaper, TextQuote } from 'lucide-react';

function chunkText(text: string) {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  const parts = cleaned.match(/.{1,320}(?:\s|$)/g) ?? [cleaned];
  return parts.map((part) => part.trim()).filter(Boolean);
}

export function ContentView({ record }: { record: SiteRecord }) {
  const title = record.title || pathnameFromHref(record.final_url ?? record.url);
  const bodyChunks = chunkText(record.text ?? record.description ?? '');
  const images = (record.images ?? []).slice(0, 6);
  const links = (record.links ?? []).slice(0, 12);
  const sourcePath = pathnameFromHref(record.final_url ?? record.url);

  return (
    <article className="space-y-8">
      <AnimatedSection className="relative overflow-hidden rounded-[2.2rem] border border-white/10 bg-white/[0.05] p-8 shadow-[0_28px_100px_rgba(0,0,0,0.28)] backdrop-blur-2xl lg:p-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(251,191,36,0.16),transparent_35%),radial-gradient(circle_at_top_right,rgba(56,189,248,0.14),transparent_32%)]" />
        <div className="relative flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-amber-100/72">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-[10px] tracking-[0.28em] text-white/65"><Newspaper className="h-3.5 w-3.5 text-amber-100/70" /> Page content</span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-white/60">Source</span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-white/60">{sourcePath}</span>
        </div>
        <div className="relative mt-5 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">{title}</h1>
            {record.description ? <p className="mt-5 max-w-3xl text-base leading-8 text-white/72 sm:text-lg">{record.description}</p> : null}
          </div>
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            <div className="rounded-[1.3rem] border border-white/10 bg-slate-950/50 px-4 py-4">
              <div className="text-[11px] uppercase tracking-[0.26em] text-white/42">Images</div>
              <div className="mt-2 text-2xl font-semibold text-white">{images.length}</div>
            </div>
            <div className="rounded-[1.3rem] border border-white/10 bg-slate-950/50 px-4 py-4">
              <div className="text-[11px] uppercase tracking-[0.26em] text-white/42">Links</div>
              <div className="mt-2 text-2xl font-semibold text-white">{links.length}</div>
            </div>
            <div className="rounded-[1.3rem] border border-white/10 bg-slate-950/50 px-4 py-4">
              <div className="text-[11px] uppercase tracking-[0.26em] text-white/42">Body</div>
              <div className="mt-2 text-2xl font-semibold text-white">{bodyChunks.length}</div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {bodyChunks.length ? (
        <section className="grid gap-4 lg:grid-cols-2">
          {bodyChunks.map((chunk, index) => (
            <AnimatedCard key={`${index}-${chunk}`} delay={index * 0.04} className="rounded-[1.6rem] border border-white/10 bg-white/[0.05] p-6 text-sm leading-7 text-white/78 shadow-[0_20px_70px_rgba(0,0,0,0.24)]">
              <div className="mb-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-white/38">
                <TextQuote className="h-3.5 w-3.5 text-amber-100/70" /> Passage {index + 1}
              </div>
              {chunk}
            </AnimatedCard>
          ))}
        </section>
      ) : null}

      {images.length ? (
        <AnimatedSection className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">Image Gallery</h2>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-[11px] uppercase tracking-[0.24em] text-white/50"><Images className="h-3.5 w-3.5 text-amber-100/70" /> {images.length} items</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {images.map((image, index) => (
              <AnimatedCard key={image} delay={index * 0.03} className={`group overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/40 shadow-[0_24px_80px_rgba(0,0,0,0.24)] ${index === 0 ? 'md:col-span-2 md:h-[28rem]' : 'h-full'}`}>
                <div className="relative h-64 w-full overflow-hidden md:h-full">
                  <Image src={image} alt={title} width={900} height={700} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent opacity-80" />
                </div>
              </AnimatedCard>
            ))}
          </div>
        </AnimatedSection>
      ) : null}

      {links.length ? (
        <AnimatedSection className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">Related Links</h2>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-[11px] uppercase tracking-[0.24em] text-white/50"><Link2 className="h-3.5 w-3.5 text-amber-100/70" /> Connections</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {links.map((link) => (
              <Link key={link} href={link} className="group rounded-[1.35rem] border border-white/10 bg-white/[0.05] px-4 py-4 text-sm text-white/80 transition duration-200 hover:-translate-y-0.5 hover:bg-white/[0.09]">
                <span className="flex items-center justify-between gap-3">
                  <span className="break-all">{link}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-amber-100/70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </AnimatedSection>
      ) : null}
    </article>
  );
}
