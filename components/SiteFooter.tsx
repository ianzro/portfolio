import Link from 'next/link';
import { ArrowIcon } from './ArrowIcon';
import { CookieSettingsLink } from './CookieSettingsLink';
import { MailLink } from './MailLink';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <span>Ian Magtaas, Manila</span>
        <div className="footer-links">
          <Link href="/profile">Experience</Link>
          <a href="https://www.linkedin.com/in/ianzro/" target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a>
          <MailLink showAddress />
          <CookieSettingsLink />
        </div>
      </div>
    </footer>
  );
}
