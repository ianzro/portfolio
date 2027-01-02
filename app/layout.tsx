import type { Metadata } from 'next';
import { Geist, Geist_Mono, Inter_Tight } from 'next/font/google';
import { Analytics } from '../components/Analytics';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono' });
const display = Inter_Tight({ subsets: ['latin'], variable: '--font-display' });

export const metadata: Metadata = {
  metadataBase: new URL('https://ianzro.com'),
  title: 'Ian Magtaas | Fix broken software and modernise old systems',
  description: 'Your app, site, or system is broken, or an old system is slowing the business down. I find the problem and fix it. You get a written report and a fix plan.',
  alternates: { canonical: '/' },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' }
    ],
    apple: '/apple-touch-icon.png'
  },
  openGraph: {
    type: 'website',
    title: 'Your app, site, or system is broken, and nobody knows how to fix it.',
    description: 'I find the problem and fix it. I look at what you have first. You get a written report and a plan.',
    url: '/',
    siteName: 'Ian Magtaas',
    images: [{ url: '/images/og.png', width: 1200, height: 630, alt: 'Ian Magtaas. Your app, site, or system is broken, and nobody knows how to fix it.' }]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${display.variable}`}>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments);}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});"
          }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
