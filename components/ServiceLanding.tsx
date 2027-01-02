import Link from 'next/link';
import { contactEmail, inquiryLink, type Offer } from '../app/services/content';
import { ArrowIcon } from './ArrowIcon';
import { Metric } from './ConsultancyParts';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';

export function ServiceLanding({ offer }: { offer: Offer }) {
  return (
    <>
      <SiteHeader assessmentHref={inquiryLink(offer)} />
      <main id="main-content">
        <section className="hero service-hero">
          <div className="wrap">
            <Link href="/#services" className="breadcrumb"><ArrowIcon diagonal={false} /> Services</Link>
            <h1 className="service-title">{offer.title}</h1>
            <p className="lead">{offer.description}</p>
            <div className="hero-actions">
              <a href={inquiryLink(offer)} className="button">Request a review <ArrowIcon /></a>
            </div>
          </div>
        </section>

        <section className="wrap bento service-bento">
          {offer.outcomes.map((item, i) => (
            <article className="card outcome-card" key={item}>
              <span>0{i + 1}</span>
              <strong>{item}</strong>
            </article>
          ))}
          <aside className="card proof-card service-proof">
            <Metric proof={offer.proof} />
            <p className="proof-label">{offer.proof.text}</p>
            <Link className="quiet-link" href="/profile">Experience <ArrowIcon /></Link>
          </aside>
          {['Find the gaps', 'Agree the fix', 'Hand over'].map((text, i) => (
            <article key={text} className="card process-card">
              <span>0{i + 1}</span>
              <strong>{text}</strong>
            </article>
          ))}
        </section>

        <section id="checklist" className="wrap checklist-section anchor-section">
          <details className="card checklist-panel">
            <summary><span>Readiness checklist</span><span className="expand-symbol" aria-hidden="true">+</span></summary>
            <div className="checklist-body">
              <p>Not sent or saved.</p>
              <ul className="checklist">{offer.checklist.map((item, i) => (
                <li key={item}>
                  <input type="checkbox" id={`check-${offer.slug}-${i}`} />
                  <label htmlFor={`check-${offer.slug}-${i}`}>{item}</label>
                </li>
              ))}</ul>
            </div>
          </details>
        </section>

        <section id="assessment" className="wrap anchor-section">
          <div className="card contact-card service-contact">
            <div>
              <h2>Tell me about it.</h2>
              <p>Or email <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
            </div>
            <a className="button" href={inquiryLink(offer)}>Request a review <ArrowIcon /></a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
