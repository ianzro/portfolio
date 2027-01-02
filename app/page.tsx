import Image from 'next/image';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { ArrowIcon } from '../components/ArrowIcon';
import { ContactForm } from '../components/ContactForm';
import { SectionView } from '../components/SectionView';
import { StickyCta } from '../components/StickyCta';
import { TrackedCta } from '../components/TrackedCta';
import { rescue, modernization } from './services/content';

const steps = [
  ['You email me', 'A link and a sentence about what is stuck is enough.'],
  ['I go through what you have', 'I write down what is broken and what I would fix first.'],
  ['You get a written report and a plan', 'The report says what I found. The plan is the order of the work.'],
  ['We decide the next step', 'If the work is a fit, we agree it. If it is not, I say so.']
];

const proof = [
  ['2-3 weeks to 2-3 days', 'Big tasks that used to take weeks now take a few days.'],
  ['A month to 1-2 days', 'Changes across 19 sites used to take about a month.'],
  ['A month to under a week', 'One team automated repetitive work. A person still checks the results.']
];

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <SectionView name="hero" className="hero">
          <div className="wrap hero-grid">
            <div className="hero-content">
              <h1>Your app, site, or system is broken, and nobody knows how to fix it.</h1>
              <p className="lead">I find the problem and fix it. If an old system is slowing you down, I move you off it while the business keeps running.</p>
              <div className="hero-actions">
                <TrackedCta className="button" href="#contact" location="hero">Tell me what's stuck</TrackedCta>
                <a className="quiet-link" href="#work">See what I take on</a>
              </div>
            </div>
            <figure className="hero-stage">
              <Image
                className="hero-photo"
                src="/images/photo-shop.webp"
                alt="Open shop sign hanging in a storefront window"
                width={1600}
                height={1067}
                priority
                sizes="(max-width: 900px) 100vw, 560px"
              />
              <Image
                className="hero-float"
                src="/images/hero-review-mobile.webp"
                alt="Sample written review listing what is blocking customers and the order of the fix plan"
                width={900}
                height={1100}
                sizes="(max-width: 900px) 100vw, 320px"
              />
            </figure>
          </div>
        </SectionView>

        <SectionView name="proof" className="proof-band" aria-labelledby="proof-heading">
          <div className="wrap section">
            <h2 className="section-label" id="proof-heading">From earlier work</h2>
            <div className="proof-grid">
              {proof.map(([stat, text]) => (
                <article className="proof-item" key={stat}>
                  <strong className="proof-stat">{stat}</strong>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </SectionView>

        <SectionView name="offers" id="work" className="wrap section anchor-section" aria-labelledby="work-heading">
          <p className="section-label">Work</p>
          <h2 id="work-heading">Two jobs I get asked to do</h2>
          <div className="offer-grid">
            {[rescue, modernization].map((offer) => {
              const picture = offer.indexImage ?? offer.image;
              return (
                <article className="offer-card" key={offer.slug}>
                  <Image className={picture.src.includes('/photo-') ? 'is-photo' : undefined} src={picture.src} alt={picture.alt} width={picture.width} height={picture.height} sizes="(max-width: 900px) 100vw, 540px" />
                  <div className="offer-body">
                    <h3>{offer.indexTitle}</h3>
                    <p>{offer.indexDescription}</p>
                    <TrackedCta className="quiet-link" href={`/services/${offer.slug}`} location={`offers_${offer.slug}`}>Read the details <ArrowIcon /></TrackedCta>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="small-offers">
            <article>
              <Image src="/images/workflow-queue.webp" alt="Sample queue where a draft waits for a person to check it" width={1600} height={920} sizes="(max-width: 900px) 100vw, 360px" />
              <h3>Automate repetitive work</h3>
              <p>Your team does the same tasks by hand every week. I set up AI to do the repetitive part, with a person checking the results. One team went from a month of work to under a week.</p>
            </article>
            <article>
              <Image src="/images/publish-board.webp" alt="Sample board showing one change going out across several sites" width={1600} height={980} sizes="(max-width: 900px) 100vw, 360px" />
              <h3>Changes that used to take weeks</h3>
              <p>Updating many websites at once used to take about a month. That work now takes 1-2 days, across 19 sites.</p>
            </article>
          </div>
          <p className="infra-line">I also keep sites safe and running.</p>
        </SectionView>

        <section className="wrap section" aria-labelledby="steps-heading">
          <p className="section-label">First step</p>
          <h2 id="steps-heading">A link and a sentence is enough to start.</h2>
          <ol className="steps">
            {steps.map(([title, text], index) => (
              <li key={title}>
                <span>{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <SectionView name="about" id="about" className="wrap section anchor-section" aria-labelledby="about-heading">
          <div className="about-split">
            <div>
              <p className="section-label">About</p>
              <h2 id="about-heading">Hi, I'm Ian.</h2>
              <p className="section-copy">I've spent 12 years building and fixing the software that businesses run on. I do the work myself. I've led teams of up to eight, and I work with owners directly. I'm in Manila.</p>
              <TrackedCta className="quiet-link" href="/profile" location="about_profile">Fuller work history <ArrowIcon /></TrackedCta>
            </div>
            <Image
              className="about-photo"
              src="/images/ian.png"
              alt="Ian Magtaas"
              width={1122}
              height={1402}
              sizes="(max-width: 900px) 100vw, 420px"
            />
          </div>
        </SectionView>

        <SectionView name="contact" id="contact" className="wrap section contact-section anchor-section" aria-labelledby="contact-heading">
          <div>
            <p className="section-label">Contact</p>
            <h2 id="contact-heading">If the software is holding you up, email me.</h2>
            <p className="section-copy">Tell me what you have and what is stuck. I'll say if I can help.</p>
          </div>
          <ContactForm />
        </SectionView>
      </main>
      <SiteFooter />
      <StickyCta href="#contact" />
    </>
  );
}
