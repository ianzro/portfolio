import Link from 'next/link';
import { ArrowIcon } from './ArrowIcon';
import { MobileNav } from './MobileNav';
import { ThemeToggle } from './ThemeToggle';
import { generalInquiry } from '../app/services/content';

export function SiteHeader({ assessmentHref = generalInquiry }: { assessmentHref?: string }) {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link href="/" className="wordmark" aria-label="Ian Magtaas home">Ian Magtaas</Link>
          <div className="header-right">
            <nav aria-label="Main navigation" className="site-nav">
              <Link href="/#services">Services</Link>
              <Link href="/profile">Experience</Link>
            </nav>
            <ThemeToggle />
            <a className="button button-small header-cta" href={assessmentHref}>Talk about your project <ArrowIcon /></a>
            <MobileNav assessmentHref={assessmentHref} />
          </div>
        </div>
      </header>
    </>
  );
}
