import { ArrowIcon } from './ArrowIcon';
import { generalInquiry, rescue, modernization, type Offer } from '../app/services/content';

export function Metric({ proof }: { proof: Offer['proof'] }) {
  return (
    <p className="proof-metric">
      <span className="metric-part">{proof.before}</span>
      <span className="metric-part"><ArrowIcon diagonal={false} />{proof.after}</span>
    </p>
  );
}

export function ProofBand() {
  return (
    <>
      <article className="card proof-card">
        <Metric proof={rescue.proof} />
        <p className="proof-label">{rescue.proof.text}</p>
      </article>
      <article className="card proof-card">
        <Metric proof={modernization.proof} />
        <p className="proof-label">{modernization.proof.text}</p>
      </article>
    </>
  );
}

export function ProcessSteps() {
  return (
    <>
      {['Find the gaps', 'Agree the fix', 'Hand over'].map((text, i) => (
        <article key={text} className="card process-card">
          <span>0{i + 1}</span>
          <strong>{text}</strong>
        </article>
      ))}
    </>
  );
}

export function HomeContact() {
  return (
    <section className="card contact-card anchor-section" id="contact">
      <div>
        <h2>Let’s talk.</h2>
      </div>
      <a className="button" href={generalInquiry}>Email Ian <ArrowIcon /></a>
    </section>
  );
}
