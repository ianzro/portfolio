import Image from 'next/image';
import Link from 'next/link';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { ArrowIcon } from '../components/ArrowIcon';
import { ContactForm } from '../components/ContactForm';
import { generalInquiry, rescue, modernization } from './services/content';

const steps = [
  ['You email me', 'A link and a sentence about what is stuck is enough.'],
  ['I look through what you have', 'I note what is broken, what is slowing you down, and what can stay.'],
  ['You get a written report and a fix plan', 'The report says what I found. The plan says what to fix first.'],
  ['We decide the next step', 'If the work is a fit, we agree the fixes. If it is not, I will say so.']
];

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-content">
              <h1>Your app, site, or system is broken, and nobody knows how to fix it.</h1>
              <p className="lead">Whatever it is built on, I find the problem and fix it. If an old system is slowing the business down, I move that too, without stopping the day-to-day work.</p>
              <div className="hero-actions">
                <a className="button" href={generalInquiry}>Email me about a review <ArrowIcon /></a>
                <a className="quiet-link" href="#work">See the work</a>
              </div>
            </div>
            <figure className="hero-visual">
              <Image
                className="hero-visual-desktop"
                src="/images/hero-review.webp"
                alt="Sample screen with failed sign-in, beside a sample written review and fix plan"
                width={1400}
                height={780}
                priority
                sizes="(max-width: 900px) 100vw, 560px"
              />
              <Image
                className="hero-visual-mobile"
                src="/images/hero-review-mobile.webp"
                alt="Sample written review listing what is blocking customers and the order of the fix plan"
                width={750}
                height={840}
                sizes="100vw"
              />
              <figcaption>Sample screens. Not a client product.</figcaption>
            </figure>
          </div>
        </section>

        <section className="wrap section" aria-labelledby="how-i-work">
          <p className="section-label">How I work</p>
          <h2 id="how-i-work">I look at it first. Then I tell you what I found.</h2>
          <p className="section-copy">I go through what you already have and write down what is broken, or what is slowing the business down. If a rebuild is the wrong move, I will tell you. If I cannot help, I will tell you that too.</p>
        </section>

        <section id="work" className="wrap section anchor-section" aria-labelledby="work-heading">
          <p className="section-label">Work</p>
          <h2 id="work-heading">Two jobs I get asked to do</h2>
          <div className="offer-grid">
            {[rescue, modernization].map((offer) => (
              <article className="offer-card" key={offer.slug}>
                <Image src={offer.image.src} alt={offer.image.alt} width={offer.image.width} height={offer.image.height} sizes="(max-width: 900px) 100vw, 540px" />
                <h3>{offer.indexTitle}</h3>
                <p>{offer.indexDescription}</p>
                <p className="evidence">{offer.evidence}</p>
                <Link className="quiet-link" href={`/services/${offer.slug}`}>Read the details <ArrowIcon /></Link>
              </article>
            ))}
          </div>
          <div className="small-offers">
            <article>
              <Image src="/images/workflow-queue.webp" alt="Sample queue where a draft waits for a person to check it" width={1400} height={720} sizes="(max-width: 900px) 100vw, 360px" />
              <h3>Automate repetitive work</h3>
              <p>Your team does the same tasks by hand every week. I set up AI to do the repetitive part, with a person checking the results. One team went from a month of work to under a week.</p>
            </article>
            <article>
              <Image src="/images/publish-board.webp" alt="Sample board showing one change going out across several sites" width={1400} height={720} sizes="(max-width: 900px) 100vw, 360px" />
              <h3>Changes that used to take weeks</h3>
              <p>Updating many websites at once used to take about a month. That work now takes 1-2 days.</p>
            </article>
          </div>
          <p className="infra-line">I also keep sites safe and running: security checks, updates, and hosting that stays up, so the data stays protected.</p>
        </section>

        <section className="wrap section" aria-labelledby="proof-heading">
          <p className="section-label">Proof</p>
          <h2 id="proof-heading">One result, from earlier work</h2>
          <p className="proof-line">I cut big tasks from 2-3 weeks to 2-3 days.</p>
        </section>

        <section className="wrap section" aria-labelledby="steps-heading">
          <p className="section-label">First engagement</p>
          <h2 id="steps-heading">How a review works</h2>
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

        <section id="about" className="wrap section anchor-section" aria-labelledby="about-heading">
          <p className="section-label">About</p>
          <h2 id="about-heading">Hi, I'm Ian.</h2>
          <p className="section-copy">I have 12 years in the industry, building web products end to end. I do the hands-on work myself.</p>
          <p className="section-copy">I have led teams of up to eight people, and I have worked directly with owners and senior leaders. I cut big tasks from 2-3 weeks to 2-3 days. I also built a skills framework that 160+ developers used. I am based in Manila.</p>
          <Link className="quiet-link" href="/profile">Fuller work history <ArrowIcon /></Link>
        </section>

        <section id="contact" className="wrap section contact-section anchor-section" aria-labelledby="contact-heading">
          <div>
            <p className="section-label">Contact</p>
            <h2 id="contact-heading">If the software is what is holding you up, email me.</h2>
            <p className="section-copy">Tell me what you have and what is stuck. I will tell you if a review is the right next step.</p>
          </div>
          <ContactForm />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
