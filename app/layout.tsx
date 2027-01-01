import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://ianzro.com'),
  title: 'Ian Magtaas | App Rescue & Software Modernisation',
  description: 'Practical software support for business owners. Finish the app you started, fix unreliable software or upgrade the system you depend on.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    title: 'Keep what works. Fix what doesn’t. | Ian Magtaas',
    description: 'Finish an unfinished app or fix and upgrade your existing software.',
    url: '/',
    siteName: 'Ian Magtaas'
  }
};

const initialTheme = "(function(){var p=null;try{p=localStorage.getItem('ianzro-theme')}catch(e){};if(p!=='light'&&p!=='dark'){p=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=p})()";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: initialTheme }} /></head>
      <body>{children}</body>
    </html>
  );
}
