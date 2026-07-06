import type { Metadata } from 'next';
import { TopicPage } from '@/components/topic-page';
import { buildRouteDescription, buildRouteTitle, getTopicPageData } from '@/lib/topic-pages';

export const metadata: Metadata = {
  title: buildRouteTitle('chairman'),
  description: buildRouteDescription('chairman')
};

export default function ChairmanPage() {
  return <TopicPage data={getTopicPageData('chairman')} />;
}
