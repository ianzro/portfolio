import type { Metadata } from 'next';
import { ServiceLanding } from '../../../components/ServiceLanding';
import { modernization } from '../content';

export const metadata: Metadata = {
  title: 'Fix & Upgrade Your Existing Software — Ian Magtaas',
  description: 'Practical help for businesses with outdated, unreliable software. Review the system, plan the right changes and update it around everyday operations.',
  alternates: { canonical: '/services/legacy-modernization' },
  openGraph: { title: 'Update the system you rely on', description: 'Practical software review, repair and upgrades for businesses.', url: '/services/legacy-modernization' }
};
export default function ModernizationPage() { return <ServiceLanding offer={modernization} />; }
