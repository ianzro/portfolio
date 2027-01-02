import { AppLink } from './AppLink';
import { ArrowIcon } from './ArrowIcon';
import { CookieSettingsLink } from './CookieSettingsLink';
import { MailLink } from './MailLink';
import { OutboundLink } from './OutboundLink';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <span>Ian Magtaas, Manila</span>
        <div className="footer-links">
          <AppLink href="/profile">Experience</AppLink>
          <OutboundLink href="https://www.linkedin.com/in/ianzro/">LinkedIn <ArrowIcon /></OutboundLink>
          <MailLink showAddress />
          <CookieSettingsLink />
        </div>
      </div>
    </footer>
  );
}
