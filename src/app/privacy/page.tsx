import type { Metadata } from 'next';
import { TopicPage } from '@/components/topic-page';
import { buildRouteDescription, buildRouteTitle, getTopicPageData } from '@/lib/topic-pages';

export const metadata: Metadata = {
  title: buildRouteTitle('privacy'),
  description: buildRouteDescription('privacy')
};

export default function PrivacyPage() {
  return <TopicPage data={getTopicPageData('privacy')} />;
}
