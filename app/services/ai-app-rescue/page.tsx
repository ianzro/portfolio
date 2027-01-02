import type { Metadata } from 'next';
import { ServiceLanding } from '../../../components/ServiceLanding';
import { rescue } from '../content';

export const metadata: Metadata = {
  title: "Fix what's broken | Ian Magtaas",
  description: "Your app, site, or system is broken, half-finished, or nobody knows how to fix it. Whatever it is built on, I find the problem and fix it.",
  alternates: { canonical: '/services/ai-app-rescue' },
  openGraph: { title: "Fix what's broken", description: 'A written review of software that is broken, half-finished, or hard to fix.', url: '/services/ai-app-rescue' }
};
export default function RescuePage() { return <ServiceLanding offer={rescue} />; }
