import type { Metadata } from 'next';
import { TopicPage } from '@/components/topic-page';
import { buildRouteDescription, buildRouteTitle, getTopicPageData } from '@/lib/topic-pages';

export const metadata: Metadata = {
  title: buildRouteTitle('academic'),
  description: buildRouteDescription('academic')
};

export default function AcademicInformationPage() {
  return <TopicPage data={getTopicPageData('academic')} />;
}
