import type { Metadata } from 'next';
import { TopicPage } from '@/components/topic-page';
import { buildRouteDescription, buildRouteTitle, getTopicPageData } from '@/lib/topic-pages';

export const metadata: Metadata = {
  title: buildRouteTitle('faq'),
  description: buildRouteDescription('faq')
};

export default function FaqPage() {
  return <TopicPage data={getTopicPageData('faq')} />;
}
