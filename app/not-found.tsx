import Link from 'next/link';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';

export default function NotFound() {
  return (
    <>
      <SiteHeader assessmentHref="/#contact" />
      <main id="main-content" className="profile-section">
        <div className="wrap">
          <h1>That page is not here.</h1>
          <p className="profile-intro">The link may be old. The home page has the work I take on.</p>
          <div className="hero-actions">
            <Link className="button" href="/">Back to the home page</Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
