import type { Metadata } from 'next';
import { TopicPage } from '@/components/topic-page';
import { buildRouteDescription, buildRouteTitle, getNoticeTopicData } from '@/lib/topic-pages';

export const metadata: Metadata = {
  title: buildRouteTitle('notice'),
  description: buildRouteDescription('notice')
};

export default function NoticePage() {
  return <TopicPage data={getNoticeTopicData()} />;
}
