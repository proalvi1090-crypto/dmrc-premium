import type { Metadata } from 'next';
import { TopicPage } from '@/components/topic-page';
import { buildRouteDescription, buildRouteTitle, getTopicPageData } from '@/lib/topic-pages';

export const metadata: Metadata = {
  title: buildRouteTitle('departments'),
  description: buildRouteDescription('departments')
};

export default function DepartmentsPage() {
  return <TopicPage data={getTopicPageData('departments')} />;
}
