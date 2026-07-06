import crawl from '@/data/dmrc-crawl.json';
import type { NavItem, SearchResult, SiteCrawl, SiteRecord } from '@/types/site';

const inventory = crawl as SiteCrawl;
const records = inventory.records;
const baseUrl = 'https://dmrc.edu.bd';

function toUrl(input: string) {
  return input.startsWith('http') ? new URL(input) : new URL(input, baseUrl);
}

export function hrefFromUrl(input: string) {
  const url = toUrl(input);
  return `${url.pathname}${url.search}${url.hash}`.replace(/\/+$/, '') || '/';
}

export function pathnameFromHref(href: string) {
  const url = toUrl(href);
  const path = url.pathname.replace(/\/+$/, '');
  return path || '/';
}

export function isPdf(record: SiteRecord) {
  return record.url.endsWith('.pdf') || record.content_type?.includes('pdf') || false;
}

export function isNotice(record: SiteRecord) {
  const path = pathnameFromHref(record.final_url ?? record.url);
  return path.includes('/notice_details');
}

export function isGalleryImage(href: string) {
  return /\.(png|jpg|jpeg|webp|gif|svg)$/i.test(href);
}

export function getInventory() {
  return inventory;
}

export function getHomeRecord() {
  return records.find((record) => pathnameFromHref(record.url) === '/') ?? records[0];
}

export function getAllRecords() {
  return records;
}

export function getRecordsByPaths(paths: string[]) {
  const wanted = new Set(paths);
  return records.filter((record) => wanted.has(pathnameFromHref(record.final_url ?? record.url)));
}

export function getNoticeRecords() {
  return records.filter((record) => isNotice(record));
}

export function getRecordByPath(pathname: string) {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  return records.find((record) => pathnameFromHref(record.final_url ?? record.url) === normalized);
}

export function getPageRecords() {
  return records.filter((record) => !isPdf(record) && pathnameFromHref(record.url) !== '/');
}

export function getNotices() {
  return records
    .filter((record) => isNotice(record))
    .map((record) => ({
      href: hrefFromUrl(record.final_url ?? record.url),
      title: record.title || 'Notice',
      excerpt: record.text?.slice(0, 180) || record.description || ''
    }));
}

export function getDownloads() {
  return records.filter((record) => isPdf(record));
}

export function getGalleryImages() {
  const images = new Set<string>();
  for (const record of records) {
    for (const image of record.images ?? []) {
      images.add(image);
    }
  }
  return [...images].filter(isGalleryImage);
}

export function getExternalLinks() {
  const links = new Set<string>();
  for (const record of records) {
    for (const link of record.links ?? []) {
      const url = toUrl(link);
      if (url.hostname && !url.hostname.includes('dmrc.edu.bd')) {
        links.add(url.toString());
      }
    }
  }
  return [...links];
}

export function getInternalLinks() {
  const links = new Set<string>();
  for (const record of records) {
    for (const link of record.links ?? []) {
      const url = toUrl(link);
      if (!url.hostname || url.hostname.includes('dmrc.edu.bd')) {
        links.add(pathnameFromHref(url.toString()));
      }
    }
  }
  return [...links];
}

export function getStats() {
  return {
    pages: records.filter((record) => !isPdf(record)).length,
    notices: getNotices().length,
    downloads: getDownloads().length,
    images: getGalleryImages().length,
    links: getInternalLinks().length,
    externalLinks: getExternalLinks().length,
    crawlFailures: inventory.failures.length
  };
}

const navigationOrder = [
  { title: 'Home', href: '/' },
  { title: 'About', href: '/about' },
  { title: 'Administration', href: '/administration' },
  { title: 'Chairman', href: '/chairman' },
  { title: 'Principal', href: '/principal' },
  { title: 'Faculty', href: '/faculty' },
  { title: 'Departments', href: '/departments' },
  { title: 'Academic', href: '/academic-information' },
  { title: 'Admission', href: '/admission' },
  { title: 'Notice', href: '/notice' },
  { title: 'Events', href: '/events' },
  { title: 'Gallery', href: '/gallery' },
  { title: 'Downloads', href: '/downloads' },
  { title: 'Contact', href: '/contact' },
  { title: 'Search', href: '/search' }
];

export function getNavigation(): NavItem[] {
  return navigationOrder.map((item) => ({
    ...item,
    children: getChildNavigation(item.href)
  }));
}

function getChildNavigation(href: string) {
  const top = href === '/' ? '/' : href.replace(/\/+$/, '');
  const items = getPageRecords()
    .filter((record) => {
      const path = pathnameFromHref(record.final_url ?? record.url);
      if (top === '/') return false;
      return path !== top && (path.startsWith(top) || path.includes(top.replace('/', '')));
    })
    .slice(0, 8)
    .map((record) => ({
      title: record.title || pathnameFromHref(record.url).split('/').pop() || 'Page',
      href: pathnameFromHref(record.final_url ?? record.url)
    }));
  return items.length ? items : undefined;
}

export function searchInventory(query: string): SearchResult[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];

  return records
    .flatMap((record) => {
      const href = pathnameFromHref(record.final_url ?? record.url);
      const title = record.title || href;
      const haystack = [title, record.description, record.text, ...(record.h1 ?? []), ...(record.links ?? []), ...(record.images ?? [])]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalized)) return [];
      const kind: SearchResult['kind'] = isPdf(record) ? 'download' : isNotice(record) ? 'notice' : href === '/gallery' || href.includes('gallery') ? 'gallery' : 'page';
      return [{ href: kind === 'notice' ? hrefFromUrl(record.final_url ?? record.url) : href, title, excerpt: (record.text || record.description || title).slice(0, 220), kind }];
    })
    .slice(0, 20);
}

export function breadcrumbForPath(pathname: string) {
  const clean = pathname === '/' ? [] : pathname.replace(/^\//, '').split('/').filter(Boolean);
  const crumbs = [{ label: 'Home', href: '/' }];
  let current = '';
  for (const segment of clean) {
    current += `/${segment}`;
    const record = getRecordByPath(current);
    crumbs.push({
      label: record?.title || segment.replace(/-/g, ' '),
      href: current
    });
  }
  return crumbs;
}

export function pageByPath(pathname: string) {
  return getRecordByPath(pathname);
}
