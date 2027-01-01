import Link from 'next/link';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { ArrowIcon } from '../components/ArrowIcon';
import { HomeContact, ProcessSteps, ProofBand } from '../components/ConsultancyParts';
import { generalInquiry, rescue, modernization } from './services/content';

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="decision-stage">
          <div className="wrap">
            <div className="hero-content">
              <p className="eyebrow">Software support for businesses</p>
              <h1>Keep what works.<br />Fix what doesn’t.</h1>
              <p className="hero-contact">Not sure where to start? <a href={generalInquiry}>Send me a short email.</a></p>
            </div>
            <section id="services" className="decision-panel anchor-section" aria-label="Choose the help you need">
              {[rescue,modernization].map((offer,i)=><Link className="decision-option" href={`/services/${offer.slug}`} key={offer.slug}>
                <p className="eyebrow">0{i+1} · {offer.indexTag}</p>
                <h2>{offer.indexTitle}</h2><p className="decision-copy">{offer.indexDescription}</p>
                <span className="action-link">{offer.indexAction} <ArrowIcon /></span>
              </Link>)}
            </section>
          </div>
        </section>
        <ProofBand />
        <section className="process-section"><div className="wrap"><ProcessSteps /></div></section>
        <HomeContact />
      </main>
      <SiteFooter />
    </>
  );
}
