import { getAllRecords, getNoticeRecords, getRecordsByPaths, getDownloads, getGalleryImages, getHomeRecord, pathnameFromHref } from '@/lib/site';
import type { SiteRecord } from '@/types/site';

export type TopicKey =
  | 'about'
  | 'administration'
  | 'chairman'
  | 'principal'
  | 'faculty'
  | 'departments'
  | 'academic'
  | 'admission'
  | 'notice'
  | 'events'
  | 'gallery'
  | 'downloads'
  | 'contact'
  | 'search'
  | 'faq'
  | 'privacy'
  | 'terms';

export type TopicPageData = {
  key: TopicKey;
  title: string;
  description: string;
  records: SiteRecord[];
  missingSource?: boolean;
  note?: string;
};

const topicSources: Record<Exclude<TopicKey, 'search' | 'faq' | 'privacy' | 'terms'>, string[]> = {
  about: ['/about-college', '/why-study-at-dmrc', '/at-a-glance', '/campus-tour'],
  administration: ['/administration', '/governing-body', '/administrative-information', '/officers-and-staff'],
  chairman: ['/about-chairman', '/chairman-message25', '/cochairman-message'],
  principal: ['/principal-message', '/vice-principal-message-morning-shift', '/vice-principal-message-day-shift'],
  faculty: ['/teacher-information'],
  departments: ['/academic49', '/course', '/exam'],
  academic: ['/academic49', '/exam', '/rules-and-regulation17', '/academic-calendar', '/student-uniform', '/rover-scout', '/dmrc-club', '/online-class'],
  admission: ['/admission', '/course', '/transper-procedure', '/prospectus-english-version', '/prospectus-bangla-version', '/fee-payment-procedure'],
  notice: ['/notice'],
  events: ['/blog/list'],
  gallery: ['/gallery', '/photo-gallery', '/video-gallery'],
  downloads: ['/download/list'],
  contact: ['/contact-us']
};

const topicMeta: Record<TopicKey, { title: string; description: string; note?: string; missingSource?: boolean }> = {
  about: { title: 'About DMRC', description: 'College identity, overview, at-a-glance facts, and campus tour content from the live site.' },
  administration: { title: 'Administration', description: 'Administrative hierarchy, governing body, office information, and support staff from the migrated source.' },
  chairman: { title: 'Chairman', description: 'Chairman and co-chairman messages preserved from the source website.' },
  principal: { title: 'Principal', description: 'Principal and vice-principal messages for both shifts.' },
  faculty: { title: 'Faculty', description: 'Teacher information and staff profiles from the migrated source.' },
  departments: { title: 'Departments', description: 'Department-style academic landing pages surfaced from the source inventory.' },
  academic: { title: 'Academic Information', description: 'Academic notices, rules, calendar, uniform, scout, club, and online class pages.' },
  admission: { title: 'Admission', description: 'Admission flow, transfer procedure, prospectuses, and fee payment guidance.' },
  notice: { title: 'Notice Board', description: 'Live notices and downloadable notice PDFs from the source site.' },
  events: { title: 'Events', description: 'Magazine/posts area from the source inventory, used as the closest live content feed.', note: 'The crawl did not expose a dedicated events feed; the migrated magazine/posts page is preserved here as the closest source-backed content.' },
  gallery: { title: 'Gallery', description: 'Photo and video gallery assets preserved from the source site.' },
  downloads: { title: 'Downloads', description: 'Prospectus and downloadable file inventory from the migrated source.' },
  contact: { title: 'Contact', description: 'Published contact details and portal links from the source website.' },
  search: { title: 'Search', description: 'Search the migrated content inventory.' },
  faq: { title: 'FAQ', description: 'Source-backed help page shell.', missingSource: true, note: 'The crawl did not include a dedicated FAQ page. This route keeps navigation and search available without inventing answers.' },
  privacy: { title: 'Privacy Policy', description: 'Source-backed policy shell.', missingSource: true, note: 'No privacy policy page was present in the live sitemap crawl.' },
  terms: { title: 'Terms of Use', description: 'Source-backed terms shell.', missingSource: true, note: 'No terms page was present in the live sitemap crawl.' }
};

export function getTopicPageData(topic: TopicKey): TopicPageData {
  const meta = topicMeta[topic];
  if (topic === 'search' || topic === 'faq' || topic === 'privacy' || topic === 'terms') {
    return {
      key: topic,
      title: meta.title,
      description: meta.description,
      records: [],
      missingSource: meta.missingSource,
      note: meta.note
    };
  }

  const records = getRecordsByPaths(topicSources[topic]);
  if (topic === 'admission' && records.every((record) => !(record.text || record.description || record.title))) {
    return {
      key: topic,
      title: meta.title,
      description: meta.description,
      records,
      note: 'The live admission page timed out during crawl, so the route is preserved but the original body content was not captured in the snapshot.'
    };
  }
  return {
    key: topic,
    title: meta.title,
    description: meta.description,
    records,
    note: meta.note
  };
}

export function getNoticeTopicData() {
  const records = getNoticeRecords();
  return {
    key: 'notice' as const,
    title: topicMeta.notice.title,
    description: topicMeta.notice.description,
    records,
    note: 'Notice detail pages are preserved separately by their `id` query parameter and linked here from the board.'
  };
}

export function getGalleryTopicData() {
  return {
    key: 'gallery' as const,
    title: topicMeta.gallery.title,
    description: topicMeta.gallery.description,
    records: getRecordsByPaths(['/gallery', '/photo-gallery', '/video-gallery']).map((record) => ({
      ...record,
      images: (record.images ?? []).slice(0, 12)
    })),
    note: 'Gallery records are rendered with the live media URLs from the source site.'
  };
}

export function getDownloadsTopicData() {
  return {
    key: 'downloads' as const,
    title: topicMeta.downloads.title,
    description: topicMeta.downloads.description,
    records: [
      ...getRecordsByPaths(['/download/list']),
      ...getDownloads()
    ],
    note: 'Direct PDF assets from the crawl are listed below alongside the site download page.'
  };
}

export function getHomeTopicData() {
  const home = getHomeRecord();
  return {
    key: 'about' as const,
    title: home?.title || 'Dr. Mahbubur Rahman Mollah College',
    description: home?.description || 'Homepage content from the migrated source.',
    records: home ? [home] : []
  };
}

export function buildRouteTitle(topic: TopicKey) {
  return topicMeta[topic].title;
}

export function buildRouteDescription(topic: TopicKey) {
  return topicMeta[topic].description;
}

export function buildCanonicalPath(topic: TopicKey) {
  const map: Record<TopicKey, string> = {
    about: '/about',
    administration: '/administration',
    chairman: '/chairman',
    principal: '/principal',
    faculty: '/faculty',
    departments: '/departments',
    academic: '/academic-information',
    admission: '/admission',
    notice: '/notice',
    events: '/events',
    gallery: '/gallery',
    downloads: '/downloads',
    contact: '/contact',
    search: '/search',
    faq: '/faq',
    privacy: '/privacy',
    terms: '/terms'
  };
  return map[topic];
}

export function getMenuPreview() {
  return getAllRecords()
    .slice(0, 10)
    .map((record) => ({
      title: record.title || pathnameFromHref(record.final_url ?? record.url),
      href: pathnameFromHref(record.final_url ?? record.url)
    }));
}
