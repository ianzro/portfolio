import { AppLink } from './AppLink';
import { ArrowIcon } from './ArrowIcon';
import { MobileNav } from './MobileNav';
import { TrackedCta } from './TrackedCta';

export function SiteHeader({ assessmentHref = '#contact' }: { assessmentHref?: string }) {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <AppLink href="/" className="wordmark" aria-label="Ian Magtaas home">Ian Magtaas</AppLink>
          <div className="header-right">
            <nav aria-label="Main navigation" className="site-nav">
              <AppLink href="/#work">Work</AppLink>
              <AppLink href="/#about">About</AppLink>
              <AppLink href="/profile">Experience</AppLink>
            </nav>
            <TrackedCta className="button button-small header-cta" href={assessmentHref} location="nav">
              Email me{assessmentHref.startsWith('#') ? null : <> <ArrowIcon /></>}
            </TrackedCta>
            <MobileNav assessmentHref={assessmentHref} />
          </div>
        </div>
      </header>
    </>
  );
}
