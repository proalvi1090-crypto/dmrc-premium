import type { Metadata } from 'next';
import { TopicPage } from '@/components/topic-page';
import { buildRouteDescription, buildRouteTitle, getDownloadsTopicData } from '@/lib/topic-pages';

export const metadata: Metadata = {
  title: buildRouteTitle('downloads'),
  description: buildRouteDescription('downloads')
};

export default function DownloadsPage() {
  return <TopicPage data={getDownloadsTopicData()} />;
}
