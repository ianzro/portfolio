import Link from 'next/link';
import { contactEmail, inquiryLink, type Offer } from '../app/services/content';
import { ArrowIcon } from './ArrowIcon';
import { Metric, ProcessSteps } from './ConsultancyParts';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';

export function ServiceLanding({ offer }: { offer: Offer }) {
  return (
    <>
      <SiteHeader assessmentHref={inquiryLink(offer)} />
      <main id="main-content">
        <section className="service-hero"><div className="wrap">
          <Link href="/#services" className="breadcrumb"><ArrowIcon diagonal={false} /> All services</Link>
          <h1 className="service-title">{offer.title}</h1>
          <p className="lead">{offer.description}</p>
          <div className="hero-actions"><a href={inquiryLink(offer)} className="button">Request a review <ArrowIcon /></a></div>
          <p className="email-note">Opens a prefilled email for you to review and send.</p>
        </div></section>

        <section className="wrap service-grid">
          <div className="service-outcomes"><h2>How I can help</h2><ul className="outcomes-list">
            {offer.outcomes.map(item=><li key={item}><span className="outcome-check"><svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="m4 10 4 4 8-8" /></svg></span>{item}</li>)}
          </ul></div>
          <aside className="service-proof"><h2>Previous engineering work</h2><Metric proof={offer.proof}/><p className="proof-label">{offer.proof.text}</p><Link className="quiet-link" href="/profile">View my experience <ArrowIcon /></Link></aside>
        </section>

        <section className="service-process"><div className="wrap"><ProcessSteps /><p className="maintenance-note">Ongoing updates and maintenance can be agreed separately.</p></div></section>

        <section id="checklist" className="checklist-section anchor-section"><div className="wrap">
          <details className="checklist-panel"><summary><span>Free readiness checklist (6 questions)</span><span className="expand-symbol" aria-hidden="true">+</span></summary>
            <div className="checklist-body"><p>Check what you know. Your answers are not sent or saved.</p><ul className="checklist">{offer.checklist.map((item,i)=><li key={item}><input type="checkbox" id={`check-${offer.slug}-${i}`} /><label htmlFor={`check-${offer.slug}-${i}`}>{item}</label></li>)}</ul></div>
          </details>
        </div></section>

        <section id="assessment" className="short-contact service-contact anchor-section"><div className="wrap short-contact-inner">
          <div><h2>Tell me about your project.</h2><p>No technical knowledge needed to start.</p></div>
          <div><a className="button button-contrast" href={inquiryLink(offer)}>Request a review <ArrowIcon /></a><p className="email-note">Or email <a style={{textDecoration:'underline'}} href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p></div>
        </div></section>
      </main>
      <SiteFooter />
    </>
  );
}
