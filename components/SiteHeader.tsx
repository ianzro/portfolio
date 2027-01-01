import { ArrowIcon } from './ArrowIcon';
import Link from 'next/link';

export function SiteHeader({ assessmentHref = '/#contact' }: { assessmentHref?: string }) {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link href="/" className="wordmark" aria-label="Ian Magtaas home">
            <span className="wordmark-name">Ian Magtaas</span>
            <span className="wordmark-caption">Engineering consultancy</span>
          </Link>
          <nav aria-label="Main navigation" className="site-nav">
            <Link href="/#services">Services</Link>
            <Link href="/#work">Selected work</Link>
            <Link href="/#about">About</Link>
          </nav>
          <a className="button button-header" href={assessmentHref} aria-label="Request an assessment"><span className="header-cta-desktop">Request assessment</span><span className="header-cta-mobile">Assess project</span><ArrowIcon /></a>
        </div>
      </header>
    </>
  );
}
