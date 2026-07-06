import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact-form';
import { TopicPage } from '@/components/topic-page';
import { buildRouteDescription, buildRouteTitle, getTopicPageData } from '@/lib/topic-pages';
import { AnimatedSection } from '@/components/animated-section';

export const metadata: Metadata = {
  title: buildRouteTitle('contact'),
  description: buildRouteDescription('contact')
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <TopicPage data={getTopicPageData('contact')} />
      <AnimatedSection className="mt-10">
        <ContactForm />
      </AnimatedSection>
    </div>
  );
}
