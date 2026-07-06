import type { Metadata } from 'next';
import { TopicPage } from '@/components/topic-page';
import { buildRouteDescription, buildRouteTitle, getTopicPageData } from '@/lib/topic-pages';

export const metadata: Metadata = {
  title: buildRouteTitle('principal'),
  description: buildRouteDescription('principal')
};

export default function PrincipalPage() {
  return <TopicPage data={getTopicPageData('principal')} />;
}
