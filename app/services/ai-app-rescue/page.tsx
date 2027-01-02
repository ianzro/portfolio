import type { Metadata } from 'next';
import { ServiceLanding } from '../../../components/ServiceLanding';
import { rescue } from '../content';

export const metadata: Metadata = {
  title: "Fix what's broken | Ian Magtaas",
  description: 'Broken, half-finished, or nobody left who understands it. I find the problem and fix it.',
  alternates: { canonical: '/services/ai-app-rescue' },
  openGraph: {
    title: "Fix what's broken",
    description: 'A written review of software that is broken, half-finished, or hard to fix.',
    url: '/services/ai-app-rescue',
    images: [{ url: '/images/og.png', width: 1200, height: 630 }]
  }
};
export default function RescuePage() { return <ServiceLanding offer={rescue} />; }
