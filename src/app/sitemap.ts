import type { MetadataRoute } from 'next';
import { getAllRecords } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return getAllRecords().map((record) => ({
    url: record.final_url ?? record.url,
    lastModified: new Date('2026-02-15T10:23:06.000Z')
  }));
}
