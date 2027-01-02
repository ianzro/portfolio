import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  metadataBase: new URL('https://ianzro.com'),
  title: 'Ian Magtaas | Fix broken software and modernise old systems',
  description: 'Your app, site, or system is broken, or an old system is slowing the business down. I review it first. You get a written report and a fix plan.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    title: 'Your app, site, or system is broken, and nobody knows how to fix it.',
    description: 'Whatever it is built on, I find the problem and fix it. I review it first.',
    url: '/',
    siteName: 'Ian Magtaas'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
