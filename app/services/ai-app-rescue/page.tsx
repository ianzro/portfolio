import type { Metadata } from 'next';
import { ServiceLanding } from '../../../components/ServiceLanding';
import { rescue } from '../content';

export const metadata: Metadata = {
  title: 'AI App Rescue, Lovable & Supabase Launch Readiness | Ian Magtaas',
  description: 'Engineering audits, fixes and production launch support for AI-built applications. React, Next.js, Lovable and Supabase.',
  alternates: { canonical: '/services/ai-app-rescue' },
  openGraph: {
    title: 'Finish and launch the AI app you already built',
    description: 'Audit-first AI app rescue and production launch readiness for Lovable, React, Next.js and Supabase.',
    url: '/services/ai-app-rescue'
  }
};

export default function RescuePage() {
  return <ServiceLanding offer={rescue} />;
}
