import { ArrowIcon } from './ArrowIcon';
import { contactEmail } from '../app/services/content';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <span>Ian Magtaas · Manila, Philippines</span>
        <div className="footer-links">
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          <a href="https://www.linkedin.com/in/ianzro/" target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a>
          <a href={`mailto:${contactEmail}?subject=Recruiter%20enquiry`}>Recruiter enquiries</a>
        </div>
      </div>
    </footer>
  );
}
