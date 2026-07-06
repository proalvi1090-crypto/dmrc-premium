import type { Metadata } from 'next';
import Link from 'next/link';
import { AdminCrudPage } from '@/components/admin-crud-page';
import { getAdminConfig } from '@/lib/admin-config';
import type { AdminSectionKey } from '@/lib/admin-config';
import { AnimatedSection } from '@/components/animated-section';
import { ChevronRight, Search, Sparkles } from 'lucide-react';

const sections = {
  pages: 'Pages',
  menus: 'Menus',
  notices: 'Notices',
  gallery: 'Gallery',
  faculty: 'Faculty',
  departments: 'Departments',
  admission: 'Admission',
  downloads: 'Downloads',
  events: 'Events',
  users: 'Users',
  roles: 'Roles',
  media: 'Media',
  seo: 'SEO',
  settings: 'Settings',
  analytics: 'Analytics'
} as const;

export function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  return params.then(({ section }) => ({
    title: `${sections[section as keyof typeof sections] ?? 'Admin'} | DMRC Admin`
  }));
}

export default async function AdminSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const label = sections[section as keyof typeof sections] ?? section;
  const config = getAdminConfig(section);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <AnimatedSection className="rounded-[2.2rem] border border-white/10 bg-white/[0.05] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.24)] backdrop-blur-2xl">
        <nav className="flex items-center gap-2 text-sm text-white/55">
          <Link href="/admin" className="transition hover:text-white">Admin</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-white/80">{label}</span>
        </nav>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-amber-100/72">CMS module</p>
            <h1 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">{label}</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/70">
              {config?.description ?? 'This section is scaffolded for production CMS operations. The Prisma schema already includes the relational models needed for the live data layer.'}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-3">
            <Link href="/admin" className="inline-flex items-center justify-between gap-3 rounded-[1.25rem] border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white/80 transition hover:bg-white/[0.08]">
              Back to dashboard <ChevronRight className="h-4 w-4 text-amber-100/70" />
            </Link>
            <Link href="/api/search?q=notice" className="inline-flex items-center justify-between gap-3 rounded-[1.25rem] border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white/80 transition hover:bg-white/[0.08]">
              Search records <Search className="h-4 w-4 text-amber-100/70" />
            </Link>
            <Link href="/migration-report" className="inline-flex items-center justify-between gap-3 rounded-[1.25rem] border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white/80 transition hover:bg-white/[0.08]">
              Migration report <Sparkles className="h-4 w-4 text-amber-100/70" />
            </Link>
          </div>
        </div>
      </AnimatedSection>

      {config ? (
        <div className="mt-8">
          <AdminCrudPage section={section as AdminSectionKey} label={label} description={config.description} template={config.template} mode={config.mode} />
        </div>
      ) : null}
    </div>
  );
}
