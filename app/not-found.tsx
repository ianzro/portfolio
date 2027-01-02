import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { TrackedCta } from '../components/TrackedCta';

export default function NotFound() {
  return (
    <>
      <SiteHeader assessmentHref="/#contact" />
      <main id="main-content" className="profile-section">
        <div className="wrap">
          <h1>That page is not here.</h1>
          <p className="profile-intro">The link may be old. The home page has the work I take on.</p>
          <div className="hero-actions">
            <TrackedCta className="button" href="/" location="not_found">Back to the home page</TrackedCta>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
