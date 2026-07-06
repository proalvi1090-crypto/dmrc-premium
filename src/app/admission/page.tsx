import type { Metadata } from 'next';
import { TopicPage } from '@/components/topic-page';
import { buildRouteDescription, buildRouteTitle, getTopicPageData } from '@/lib/topic-pages';

export const metadata: Metadata = {
  title: buildRouteTitle('admission'),
  description: buildRouteDescription('admission')
};

export default function AdmissionPage() {
  return <TopicPage data={getTopicPageData('admission')} />;
}
