import type { Metadata } from 'next';
import { TopicPage } from '@/components/topic-page';
import { buildRouteDescription, buildRouteTitle, getTopicPageData } from '@/lib/topic-pages';

export const metadata: Metadata = {
  title: buildRouteTitle('faculty'),
  description: buildRouteDescription('faculty')
};

export default function FacultyPage() {
  return <TopicPage data={getTopicPageData('faculty')} />;
}
