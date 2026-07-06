import type { Metadata } from 'next';
import { TopicPage } from '@/components/topic-page';
import { buildRouteDescription, buildRouteTitle, getTopicPageData } from '@/lib/topic-pages';

export const metadata: Metadata = {
  title: buildRouteTitle('terms'),
  description: buildRouteDescription('terms')
};

export default function TermsPage() {
  return <TopicPage data={getTopicPageData('terms')} />;
}
