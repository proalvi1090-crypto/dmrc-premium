import type { Metadata } from 'next';
import { TopicPage } from '@/components/topic-page';
import { buildRouteDescription, buildRouteTitle, getTopicPageData } from '@/lib/topic-pages';

export const metadata: Metadata = {
  title: buildRouteTitle('about'),
  description: buildRouteDescription('about')
};

export default function AboutPage() {
  return <TopicPage data={getTopicPageData('about')} />;
}
