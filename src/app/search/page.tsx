import type { Metadata } from 'next';
import { TopicPage } from '@/components/topic-page';
import { buildRouteDescription, buildRouteTitle, getTopicPageData } from '@/lib/topic-pages';

export const metadata: Metadata = {
  title: buildRouteTitle('search'),
  description: buildRouteDescription('search')
};

export default function SearchPage() {
  return (
    <TopicPage data={getTopicPageData('search')} />
  );
}
