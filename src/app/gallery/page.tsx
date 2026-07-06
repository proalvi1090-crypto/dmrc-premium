import type { Metadata } from 'next';
import { TopicPage } from '@/components/topic-page';
import { buildRouteDescription, buildRouteTitle, getGalleryTopicData } from '@/lib/topic-pages';

export const metadata: Metadata = {
  title: buildRouteTitle('gallery'),
  description: buildRouteDescription('gallery')
};

export default function GalleryPage() {
  return <TopicPage data={getGalleryTopicData()} />;
}
