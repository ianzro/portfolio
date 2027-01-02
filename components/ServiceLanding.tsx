import Image from 'next/image';
import Link from 'next/link';
import { contactEmail, inquiryLink, type Offer } from '../app/services/content';
import { ArrowIcon } from './ArrowIcon';
import { ContactForm } from './ContactForm';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';

export function ServiceLanding({ offer }: { offer: Offer }) {
  return (
    <>
      <SiteHeader assessmentHref={inquiryLink(offer)} />
      <main id="main-content">
        <section className="hero service-hero">
          <div className="wrap hero-grid">
            <div>
              <Link href="/#work" className="breadcrumb"><ArrowIcon diagonal={false} /> Work</Link>
              <h1 className="service-title">{offer.title}</h1>
              <p className="lead">{offer.description}</p>
              <div className="hero-actions">
                <a href={inquiryLink(offer)} className="button">Email me about a review <ArrowIcon /></a>
              </div>
            </div>
            <figure className="hero-visual">
              <Image src={offer.image.src} alt={offer.image.alt} width={offer.image.width} height={offer.image.height} priority sizes="(max-width: 900px) 100vw, 560px" />
              <figcaption>Sample visual. Not a client system.</figcaption>
            </figure>
          </div>
        </section>

        <section className="wrap section">
          <p className="section-label">From earlier work</p>
          <p className="section-copy">{offer.evidence}</p>
          {offer.proofLine ? <p className="proof-line">{offer.proofLine}</p> : null}
        </section>

        <section className="wrap section">
          <h2>What you get</h2>
          <ol className="plain-list">
            {offer.outcomes.map((item) => <li key={item}>{item}</li>)}
          </ol>
        </section>

        <section id="checklist" className="wrap section anchor-section">
          <details className="checklist-panel">
            <summary>Questions I would ask first</summary>
            <p className="form-note">Your ticks stay on this page. They are not sent or saved.</p>
            <ul className="checklist">{offer.checklist.map((item, i) => (
              <li key={item}>
                <input type="checkbox" id={`check-${offer.slug}-${i}`} />
                <label htmlFor={`check-${offer.slug}-${i}`}>{item}</label>
              </li>
            ))}</ul>
          </details>
        </section>

        <section id="contact" className="wrap section contact-section anchor-section">
          <div>
            <h2>Send me the short version.</h2>
            <p className="section-copy">Or email <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
          </div>
          <ContactForm subject={offer.subject} />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
