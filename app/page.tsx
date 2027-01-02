import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { ArrowIcon } from '../components/ArrowIcon';
import Link from 'next/link';
import { HomeContact, ProcessSteps, ProofBand } from '../components/ConsultancyParts';
import { generalInquiry, rescue, modernization } from './services/content';

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="hero">
          <div className="wrap">
            <div className="hero-content">
              <h1>Keep what works.<br />Fix what doesn’t.</h1>
              <p className="lead">Audit first. Then repair or modernise.</p>
              <div className="hero-actions">
                <a className="button" href={generalInquiry}>Talk about your project <ArrowIcon /></a>
              </div>
            </div>
          </div>
        </section>
        <section id="services" className="wrap bento anchor-section" aria-label="Services, proof, and process">
          {[rescue, modernization].map((offer, i) => (
            <Link className="card service-card" href={`/services/${offer.slug}`} key={offer.slug}>
              <p className="eyebrow">0{i + 1} · {offer.indexTag}</p>
              <h2>{offer.indexTitle}</h2>
              <p className="card-copy">{offer.indexDescription}</p>
              <span className="card-arrow" aria-hidden="true"><ArrowIcon /></span>
            </Link>
          ))}
          <ProofBand />
          <ProcessSteps />
          <HomeContact />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
