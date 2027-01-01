import type { Metadata } from 'next';
import { ServiceLanding } from '../../../components/ServiceLanding';
import { rescue } from '../content';

export const metadata: Metadata = {
  title: 'Finish Your App | App Rescue & Launch Support — Ian Magtaas',
  description: 'Built an app but stuck before launch? Get practical help finding gaps, fixing issues and preparing your software for customers.',
  alternates: { canonical: '/services/ai-app-rescue' },
  openGraph: { title: 'Finish the app you started', description: 'Practical app review, repairs and launch support.', url: '/services/ai-app-rescue' }
};
export default function RescuePage() { return <ServiceLanding offer={rescue} />; }
