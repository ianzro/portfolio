import Link from 'next/link';
import { contactEmail, inquiryLink, type Offer } from '../app/services/content';
import { SiteHeader } from './SiteHeader';

export function ServiceLanding({ offer }: { offer: Offer }) {
  return (
    <main className="min-h-screen bg-bg text-text">
      <div className="grid-bg">
        <SiteHeader />
        <section className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-6 md:pb-20 md:pt-20">
          <Link href="/#services" className="text-sm text-muted">← All services</Link>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.24em] text-accent">{offer.tag}</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">{offer.title}</h1>
          <p className="mt-5 max-w-2xl text-xl text-text md:text-2xl">{offer.subtitle}</p>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">{offer.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={inquiryLink(offer)} className="cta-primary rounded-full bg-accent px-6 py-3 text-sm font-semibold text-black">Request an assessment ↗</a>
            <a href="#checklist" className="rounded-full border border-line px-6 py-3 text-sm text-text hover:border-accent/50">Free readiness checklist</a>
          </div>
          <p className="mt-3 text-xs text-muted">Opens a prefilled email so you can review and send it.</p>
        </section>
      </div>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-muted">Who it’s for</p>
            <h2 className="mt-3 text-3xl font-semibold">Does this sound like your project?</h2>
            <ul className="mt-6 space-y-4 text-muted">
              {offer.fit.map(item => <li key={item} className="flex gap-3"><span aria-hidden="true" className="text-accent">✓</span><span>{item}</span></li>)}
            </ul>
          </div>
          <aside className="rounded-3xl border border-accent/30 bg-panel p-6 md:p-8">
            <p className="text-xs uppercase tracking-[0.25em] text-muted">Relevant experience</p>
            <p className="mt-5 text-3xl font-semibold tracking-tight text-accent md:text-4xl">{offer.proof.metric}</p>
            <p className="mt-4 leading-7 text-muted">{offer.proof.text}</p>
            <Link href="/#work" className="mt-6 inline-block text-sm font-semibold text-text underline decoration-accent/50 underline-offset-4">See selected engineering work</Link>
          </aside>
        </div>
      </section>
      <section className="section-grid">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 md:py-20">
          <p className="text-xs uppercase tracking-[0.25em] text-muted">What you get</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Start with an audit. Agree on a scope.</h2>
          <p className="mt-4 max-w-3xl leading-7 text-muted">I review the existing setup before recommending implementation. You get a clear picture of what needs fixing or migrating, what can stay, and what the next engagement should cover.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {offer.deliverables.map((item, index) => (
              <article key={item.title} className="rounded-3xl border border-line bg-panel/90 p-6">
                <p className="text-sm font-semibold text-accent">0{index + 1}</p>
                <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-line bg-panel/70 p-5"><h3 className="font-semibold">Need ongoing engineering care?</h3><p className="mt-2 text-sm leading-6 text-muted">After handover, we can agree on a separate scope for maintenance, dependency updates, regression checks and small improvements. Availability and response expectations are agreed in advance, not a 24/7 support commitment.</p></div>
          <p className="mt-5 text-sm leading-6 text-muted">Findings and fixes depend on the agreed scope; a code and configuration review is not a formal security certification.</p>
        </div>
      </section>
      <section id="checklist" className="scroll-mt-6 mx-auto max-w-6xl px-5 py-14 sm:px-6 md:py-20">
        <p className="text-xs uppercase tracking-[0.25em] text-accent">Free resource · No email required</p>
        <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{offer.checklistTitle}</h2>
        <p className="mt-4 max-w-3xl leading-7 text-muted">Use these questions to assess your own setup. If a few answers are uncertain, an audit is a useful place to start.</p>
        <ol className="mt-8 grid gap-3 md:grid-cols-2">
          {offer.checklist.map(item => (
            <li key={item.title} className="rounded-2xl border border-line bg-panel/70 p-5">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="section-grid">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6">
          <div className="rounded-3xl border border-accent/30 bg-panel p-6 md:p-10">
            <h2 className="text-3xl font-semibold">Let’s work out what your project needs.</h2>
            <p className="mt-4 max-w-2xl leading-7 text-muted">Tell me what you have, what is blocking progress and your target timeline. We can agree on the right scope after an initial conversation. No credentials or secrets are needed in the first message.</p>
            <a href={inquiryLink(offer)} className="cta-primary mt-6 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-semibold text-black">Request an assessment ↗</a>
            <p className="mt-3 text-sm text-muted">Opens your email app. You can also email <a className="underline" href={`mailto:${contactEmail}`}>{contactEmail}</a> directly.</p>
          </div>
          <footer className="mt-8 flex flex-wrap justify-between gap-3 text-sm text-muted"><Link href="/">Ian Magtaas · Engineering portfolio</Link><Link href="/#contact">Recruiter enquiries</Link></footer>
        </div>
      </section>
    </main>
  );
}
