import Link from 'next/link';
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
  return <section className="proof-section"><div className="wrap proof-band">
    <p className="eyebrow">Previous engineering work</p>
    <div className="proof-item"><Metric proof={rescue.proof} /><p className="proof-label">Delivery of large software tasks</p></div>
    <div className="proof-item"><Metric proof={modernization.proof} /><p className="proof-label">Changes across 19 websites</p></div>
  </div></section>;
}

export function ProcessSteps() {
  return <div className="process-inner"><p className="eyebrow">How we work</p><div className="process-steps">
    {['Find the gaps', 'Agree what to fix', 'Deliver and hand over'].map((text,i)=><div key={text} className="process-step"><span>0{i+1}</span><strong>{text}</strong></div>)}
  </div></div>;
}

export function HomeContact() {
  return <section className="short-contact anchor-section" id="contact"><div className="wrap short-contact-inner">
    <div><h2>Let’s talk about your project.</h2><p>11+ years building and improving software. <Link href="/profile" style={{textDecoration:'underline',textUnderlineOffset:3}}>View my experience.</Link></p></div>
    <div><a className="button button-contrast" href={generalInquiry}>Tell me what you need <ArrowIcon /></a><p className="email-note">Opens your email app.</p></div>
  </div></section>;
}
