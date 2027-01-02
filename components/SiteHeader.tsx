import Link from 'next/link';
import { ArrowIcon } from './ArrowIcon';
import { MobileNav } from './MobileNav';
import { TrackedCta } from './TrackedCta';

export function SiteHeader({ assessmentHref = '#contact' }: { assessmentHref?: string }) {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link href="/" className="wordmark" aria-label="Ian Magtaas home">Ian Magtaas</Link>
          <div className="header-right">
            <nav aria-label="Main navigation" className="site-nav">
              <Link href="/#work">Work</Link>
              <Link href="/#about">About</Link>
              <Link href="/profile">Experience</Link>
            </nav>
            <TrackedCta className="button button-small header-cta" href={assessmentHref} location="header">
              Email me{assessmentHref.startsWith('#') ? null : <> <ArrowIcon /></>}
            </TrackedCta>
            <MobileNav assessmentHref={assessmentHref} />
          </div>
        </div>
      </header>
    </>
  );
}
