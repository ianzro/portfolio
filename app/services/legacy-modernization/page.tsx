import type { Metadata } from 'next';
import { ServiceLanding } from '../../../components/ServiceLanding';
import { modernization } from '../content';

export const metadata: Metadata = {
  title: 'Modernise old systems | Ian Magtaas',
  description: 'Your old system is slowing the business down. I move you onto something newer, a piece at a time, while the business keeps running.',
  alternates: { canonical: '/services/legacy-modernization' },
  openGraph: {
    title: 'Modernise old systems',
    description: 'A written review of an old system that is slowing the business down.',
    url: '/services/legacy-modernization',
    images: [{ url: '/images/og.png', width: 1200, height: 630 }]
  }
};
export default function ModernizationPage() { return <ServiceLanding offer={modernization} />; }
