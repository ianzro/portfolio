import type { Metadata } from 'next';
import { ServiceLanding } from '../../../components/ServiceLanding';
import { modernization } from '../content';

export const metadata: Metadata = {
  title: 'Legacy Drupal, PHP & Web Platform Modernisation | Ian Magtaas',
  description: 'Audit-first legacy web modernisation, CMS and PHP upgrades, integration migrations, hosting and DNS, with phased validation and handover.',
  alternates: { canonical: '/services/legacy-modernization' },
  openGraph: {
    title: 'Modernise the web platform your business relies on',
    description: 'Audit and phased migration support for legacy Drupal, PHP, CMS, hosting, integrations and DNS.',
    url: '/services/legacy-modernization'
  }
};

export default function ModernizationPage() {
  return <ServiceLanding offer={modernization} />;
}
