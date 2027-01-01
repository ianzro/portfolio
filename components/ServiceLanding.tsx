import { ArrowIcon } from './ArrowIcon';
import Link from 'next/link';
import { contactEmail, inquiryLink, type Offer } from '../app/services/content';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';

export function ServiceLanding({ offer }: { offer: Offer }) {
  return (
    <>
      <SiteHeader assessmentHref="#assessment" />
      <main id="main-content">
        <section className="service-hero">
          <div className="wrap">
            <Link href="/#services" className="breadcrumb">← All services</Link>
            <div className="service-hero-grid">
              <div>
                <p className="eyebrow">{offer.tag}</p>
                <h1 className="display">{offer.title}</h1>
                <p className="service-hero-copy">{offer.description}</p>
                <div className="hero-actions">
                  <a href={inquiryLink(offer)} className="button">Request an assessment <ArrowIcon /></a>
                  <a href="#checklist" className="text-link">Free readiness checklist</a>
                </div>
                <p className="email-note">Opens a prefilled email for you to review and send.</p>
              </div>
              <aside className="fit-panel">
                <h2>Good fit if</h2>
                <ul>{offer.fit.map(item => <li key={item}>{item}</li>)}</ul>
              </aside>
            </div>
          </div>
        </section>
        <section className="service-proof">
          <div className="wrap service-proof-grid">
            <div><p className="eyebrow">Selected professional work</p><p className="proof-value"><span className="metric-part">{offer.proof.metric.split(" → ")[0]}</span><span className="metric-part metric-after"><ArrowIcon diagonal={false} />{offer.proof.metric.split(" → ")[1]}</span></p></div>
            <div className="service-proof-copy"><p>{offer.proof.text} Result from earlier professional work, not a service guarantee.</p><Link href="/#work" className="text-link">See selected work <ArrowIcon /></Link></div>
          </div>
        </section>
        <section className="section">
          <div className="wrap delivery-grid">
            <div>
              <p className="eyebrow">Scope &amp; deliverables</p>
              <h2 className="section-title">Audit first.<br />Implement with clarity.</h2>
              <p className="section-intro">An assessment establishes what needs fixing, what can stay, and the most practical scope for the next engagement.</p>
              <p className="scope-note">A code and configuration review is not a formal security certification.</p>
            </div>
            <div>
              <div className="deliverable-list">
                {offer.deliverables.map((item, index) => <article className="deliverable" key={item.title}><span className="offer-number">0{index + 1}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}
              </div>
              <div className="maintenance"><h3>Need ongoing engineering care?</h3><p>After handover, we can agree on a separate scope for maintenance, dependency updates, regression checks and small improvements. Availability and response expectations are agreed in advance, not a 24/7 support commitment.</p></div>
            </div>
          </div>
        </section>
        <section id="checklist" className="section-tight checklist-section anchor-section">
          <div className="wrap">
            <div className="section-header"><div><p className="eyebrow">Free resource · No email required</p><h2 className="section-title">{offer.checklistTitle}</h2></div><p className="section-intro">Mark what you can confirm. If a few answers are uncertain, an audit is a useful place to start. Your selections stay on this page; nothing is sent or saved.</p></div>
            <ol className="checklist">{offer.checklist.map((item, i) => <li key={item.title}><input type="checkbox" id={`check-${offer.slug}-${i}`} aria-describedby={`check-description-${i}`} /><label htmlFor={`check-${offer.slug}-${i}`}><span className="check-title">{item.title}</span><span id={`check-description-${i}`} className="check-description">{item.text}</span></label></li>)}</ol>
          </div>
        </section>
        <section id="assessment" className="dark-section anchor-section">
          <div className="wrap contact-grid service-contact">
            <div><p className="eyebrow">Start here</p><h2 className="section-title">Tell me about your project.</h2><p className="section-intro">Share what exists today, your biggest blocker and the outcome you need. We can agree on scope after an initial conversation.</p></div>
            <div>
              <a href={inquiryLink(offer)} className="button button-light">Request an assessment <ArrowIcon /></a>
              <p className="contact-note">Opens your email app. No credentials or secrets needed. You can also email <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
