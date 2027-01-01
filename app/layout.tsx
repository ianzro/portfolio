import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://ianzro.com'),
  title: 'Ian Magtaas | AI App Rescue & Legacy Web Modernisation',
  description: 'Independent engineering support for AI-built applications and legacy web platforms. Audit, fix, modernise and launch with a hands-on engineering leader based in Manila.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    title: 'Ian Magtaas | From almost working to production-ready',
    description: 'AI app rescue, launch readiness and legacy web modernisation.',
    url: '/',
    siteName: 'Ian Magtaas'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
