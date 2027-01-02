import Image from 'next/image';
import { type Offer } from '../app/services/content';
import { AppLink } from './AppLink';
import { ArrowIcon } from './ArrowIcon';
import { ContactForm } from './ContactForm';
import { MailLink } from './MailLink';
import { SectionView } from './SectionView';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { StickyCta } from './StickyCta';
import { TrackedCta } from './TrackedCta';

export function ServiceLanding({ offer }: { offer: Offer }) {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <SectionView name="hero" className="hero service-hero">
          <div className="wrap hero-grid">
            <div>
              <AppLink href="/#work" className="breadcrumb"><ArrowIcon diagonal={false} /> Work</AppLink>
              <h1 className="service-title">{offer.title}</h1>
              <p className="lead">{offer.description}</p>
              <div className="hero-actions">
                <TrackedCta href="#contact" className="button" location={`service_${offer.slug}`}>Tell me what's stuck</TrackedCta>
              </div>
            </div>
            <figure className="hero-stage">
              <Image
                className="hero-photo"
                src={offer.photo.src}
                alt={offer.photo.alt}
                width={offer.photo.width}
                height={offer.photo.height}
                priority
                sizes="(max-width: 900px) 100vw, 560px"
              />
            </figure>
          </div>
        </SectionView>

        <SectionView name="proof" className="proof-band" aria-labelledby="proof-heading">
          <div className="wrap section">
            <h2 className="section-label" id="proof-heading">From earlier work</h2>
            <p className="section-copy">{offer.evidence}</p>
            {offer.proofLine ? <p className="proof-stat" style={{ marginTop: 16, maxWidth: '18em' }}>{offer.proofLine}</p> : null}
          </div>
        </SectionView>

        <SectionView name="sample_report" className="wrap section" aria-labelledby="sample-heading">
          <p className="section-label">Sample</p>
          <h2 id="sample-heading">A sample of the report I send</h2>
          <figure className="service-visual">
            <Image src={offer.image.src} alt={offer.image.alt} width={offer.image.width} height={offer.image.height} sizes="(max-width: 900px) 100vw, 720px" />
          </figure>
        </SectionView>

        <section className="wrap section">
          <h2>What I send you</h2>
          <p className="section-copy">{offer.deliverable}</p>
        </section>

        <section id="checklist" className="wrap section anchor-section">
          <details className="checklist-panel" open>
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

        <SectionView name="contact" id="contact" className="wrap section contact-section anchor-section">
          <div>
            <h2>Send me the short version.</h2>
            <p className="section-copy">Or <MailLink subject={offer.subject}>email me</MailLink>.</p>
          </div>
          <ContactForm subject={offer.subject} />
        </SectionView>
      </main>
      <SiteFooter />
      <StickyCta href="#contact" />
    </>
  );
}
