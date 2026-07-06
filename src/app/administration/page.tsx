import type { Metadata } from 'next';
import { TopicPage } from '@/components/topic-page';
import { buildRouteDescription, buildRouteTitle, getTopicPageData } from '@/lib/topic-pages';

export const metadata: Metadata = {
  title: buildRouteTitle('administration'),
  description: buildRouteDescription('administration')
};

export default function AdministrationPage() {
  return <TopicPage data={getTopicPageData('administration')} />;
}
