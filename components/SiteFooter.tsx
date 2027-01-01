import Link from 'next/link';
import { ArrowIcon } from './ArrowIcon';
import { contactEmail } from '../app/services/content';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <span>Ian Magtaas · Manila, Philippines</span>
        <div className="footer-links">
          <Link href="/profile">Professional profile</Link>
          <a href="https://www.linkedin.com/in/ianzro/" target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a>
          <a href={`mailto:${contactEmail}`}>Email</a>
        </div>
      </div>
    </footer>
  );
}
