import type { Metadata } from 'next';
import { TopicPage } from '@/components/topic-page';
import { buildRouteDescription, buildRouteTitle, getTopicPageData } from '@/lib/topic-pages';

export const metadata: Metadata = {
  title: buildRouteTitle('events'),
  description: buildRouteDescription('events')
};

export default function EventsPage() {
  return <TopicPage data={getTopicPageData('events')} />;
}
