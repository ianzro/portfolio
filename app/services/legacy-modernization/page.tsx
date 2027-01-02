import type { Metadata } from 'next';
import { ServiceLanding } from '../../../components/ServiceLanding';
import { modernization } from '../content';

export const metadata: Metadata = {
  title: 'Modernise old systems | Ian Magtaas',
  description: 'Your old system is slowing the business down. I move you onto something modern, step by step, without stopping day-to-day work.',
  alternates: { canonical: '/services/legacy-modernization' },
  openGraph: { title: 'Modernise old systems', description: 'A written review of an old system that is slowing the business down.', url: '/services/legacy-modernization' }
};
export default function ModernizationPage() { return <ServiceLanding offer={modernization} />; }
