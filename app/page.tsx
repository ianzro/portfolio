import { ArrowIcon } from '../components/ArrowIcon';
import Link from 'next/link';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { contactEmail, inquiryLink, modernization, rescue } from './services/content';

const projects = [
  { label: 'AI / Delivery', title: 'AI-assisted engineering workflows', meta: 'Agent harnesses · MCP · Automated testing', summary: 'Reduced delivery time for large engineering tasks from about 2–3 weeks to 2–3 days through structured specifications, agent workflows and repeatable validation.' },
  { label: 'Modernisation', title: 'Enterprise web platform modernisation', meta: 'Drupal · CMS architecture · Legacy migration', summary: 'Simplified shared brand management across 19 sites, reducing large changes and rebrands from about one month to 1–2 days. Migrated legacy-hosted components to a modern Drupal estate.' },
  { label: 'AI / Platform', title: 'AI content automation', meta: 'Python · OpenAI · React · Supabase', summary: 'Architected a production content platform with retrieval workflows, prompt orchestration and evaluation loops.' },
  { label: 'Architecture', title: 'Multi-brand web architecture', meta: 'WordPress · Gutenberg · PHP · Platform design', summary: 'Designed shared domain and platform architecture to simplify international launches and SEO configuration.' },
  { label: 'Analytics', title: 'Analytics standardisation', meta: 'Snowplow · Instrumentation · Observability', summary: 'Replaced fragmented instrumentation with a standardised analytics foundation across 12 brands.' },
  { label: 'Engineering', title: 'Affiliate platform & developer tooling', meta: 'Go · Vue.js · CI/CD · Automation', summary: 'Built commission logic, visual regression tooling and automated workflows to improve release safety.' }
];

const timeline = [
  ['Sep 2026 — Present', 'Principal Web Developer', 'TP ICAP APAC'],
  ['2023 — Aug 2026', 'Team Lead / Senior Developer', 'Silverspin'],
  ['2019 — 2023', 'Architect', 'Silverspin'],
  ['2017 — 2019', 'Full-Stack Software Engineer', 'Silverspin'],
  ['2015 — 2017', 'Software Developer', 'RareJob Philippines']
];

const results = [
  ['11+ years', 'Software engineering experience'],
  ['2–3 days', 'Large-task delivery, down from 2 to 3 weeks'],
  ['19 sites', 'Shared brand and web management'],
  ['12 brands', 'Standardised analytics instrumentation']
];

const offerings = [
  {
    number: '01',
    title: 'AI app rescue & launch readiness',
    path: '/services/ai-app-rescue',
    description: 'For founders and teams with AI-built applications that are almost ready. Identify the risky gaps, fix core flows, validate authentication and integrations, and make deployment maintainable.',
    deliverables: ['Code and launch-readiness audit', 'Prioritised completion and remediation', 'Deployment, regression checks and handover'],
    linkLabel: 'Explore AI app rescue'
  },
  {
    number: '02',
    title: 'Legacy web modernisation',
    path: '/services/legacy-modernization',
    description: 'For teams whose existing CMS, PHP web platform, integrations or infrastructure are becoming hard to maintain. Make a phased migration plan that protects critical workflows and retains what still works.',
    deliverables: ['Dependency and infrastructure assessment', 'Upgrade and migration plan', 'Implementation, validation and handover'],
    linkLabel: 'Explore modernisation'
  }
];

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <p className="eyebrow">Independent software engineering</p>
              <h1 className="display">Ship the app.<br />Modernise <span className="hero-highlight">the system.</span></h1>
              <p className="hero-copy">I finish AI-built applications and modernise the business-critical web platforms you already rely on, from assessment through handover.</p>
              <div className="hero-actions">
                <a className="button" href="#contact">Request an assessment <ArrowIcon /></a>
                <a className="text-link" href="#work">Selected work</a>
              </div>
            </div>
            <aside className="offer-index" aria-label="Service pathways">
              <p className="offer-index-label">Two ways I can help</p>
              <Link href="/services/ai-app-rescue">
                <span className="offer-number">01</span>
                <div><h3>Finish an AI-built app</h3><p>Audit what works, resolve the gaps, prepare for real users.</p></div>
                <span className="arrow"><ArrowIcon /></span>
              </Link>
              <Link href="/services/legacy-modernization">
                <span className="offer-number">02</span>
                <div><h3>Modernise a legacy platform</h3><p>Upgrade fragile components without a rewrite by default.</p></div>
                <span className="arrow"><ArrowIcon /></span>
              </Link>
            </aside>
          </div>
        </section>

        <section className="proof-strip" aria-label="Selected professional results">
          <div className="wrap">
            <div className="proof-head"><p className="eyebrow">Selected professional work</p><p>Results from previous engineering roles.</p></div>
            <div className="proof-grid">
              {results.map(([value, caption]) => <div className="proof-item" key={value}><p className="proof-value">{value}</p><p className="proof-caption">{caption}</p></div>)}
            </div>
          </div>
        </section>

        <section id="services" className="section anchor-section">
          <div className="wrap">
            <div className="section-header">
              <div><p className="eyebrow">Two focused offers</p><h2 className="section-title">Technical services.</h2></div>
              <p className="section-intro">One hands-on engineering partner for the difficult work between a promising prototype and a dependable system.</p>
            </div>
            {offerings.map(offer => (
              <article className="offer-row" key={offer.number}>
                <span className="offer-number">{offer.number}</span>
                <div><h3>{offer.title}</h3><p>{offer.description}</p><Link href={offer.path} className="text-link">{offer.linkLabel} <ArrowIcon /></Link></div>
                <div><p className="list-label">Typical scope</p><ul className="plain-list">{offer.deliverables.map(text => <li key={text}>{text}</li>)}</ul></div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-tight process-band">
          <div className="wrap">
            <div className="section-header">
              <div><p className="eyebrow">How I work</p><h2 className="section-title">Audit before implementation.</h2></div>
              <p className="section-intro">Understand the existing system before making changes. Agree on a scope and clear acceptance criteria, then implement.</p>
            </div>
            <div className="process-grid">
              {[
                ['01', 'Assess', 'Review the system, critical user journeys and operational risks. Identify the work worth doing.'],
                ['02', 'Agree & execute', 'Agree on priorities and scope, then deliver fixes or migration work with repeatable validation.'],
                ['03', 'Hand over & maintain', 'Document releases and ownership. Optional ongoing engineering care can be scoped separately.']
              ].map(([n, title, desc]) => <div className="process-step" key={n}><span className="offer-number">{n}</span><h3>{title}</h3><p>{desc}</p></div>)}
            </div>
          </div>
        </section>

        <section id="work" className="section anchor-section">
          <div className="wrap">
            <div className="section-header">
              <div><p className="eyebrow">Selected professional work</p><h2 className="section-title">Selected outcomes.</h2></div>
              <p className="section-intro">Architecture, production AI systems and platform work from previous engineering roles.</p>
            </div>
            <div className="work-list">
              {projects.map(project => <article className="work-row" key={project.title}><p className="work-label">{project.label}</p><div><h3>{project.title}</h3><p className="work-meta">{project.meta}</p></div><p>{project.summary}</p></article>)}
            </div>
          </div>
        </section>

        <section id="about" className="section-tight rule-section anchor-section">
          <div className="wrap about-grid">
            <div>
              <p className="eyebrow">About Ian</p>
              <h2 className="section-title">An engineer who<br />stays close to the code.</h2>
              <p className="about-prose">I’m a Principal Web Developer and former engineering lead with more than 11 years of experience. My background spans architecture, enterprise web platforms, applied AI, security and cloud delivery. I work directly with technical and business stakeholders, from discovery through implementation.</p>
              <p className="tool-line"><strong>Technical areas</strong>Lovable, Supabase, React, Next.js, PHP, Drupal, WordPress, Go, Python, APIs, Docker, Kubernetes, AWS, Cloudflare and DNS.</p>
              <a className="text-link" style={{ marginTop: 22 }} href="https://www.linkedin.com/in/ianzro/" target="_blank" rel="noreferrer">Professional profile on LinkedIn <ArrowIcon /></a>
            </div>
            <div>
              <p className="eyebrow">Career history</p>
              <ol className="timeline">{timeline.map(([period, role, company]) => <li key={period}><span>{period}</span><div><strong>{role}</strong><span>{company}</span></div></li>)}</ol>
            </div>
          </div>
        </section>

        <section id="contact" className="dark-section anchor-section">
          <div className="wrap contact-grid">
            <div><p className="eyebrow">Start here</p><h2 className="section-title">Let’s assess your project.</h2><p className="section-intro">Tell me what exists today and where you’re stuck. Choose your project type to open a short, prefilled email enquiry.</p></div>
            <div className="contact-actions">
              <a href={inquiryLink(rescue)}>AI app assessment <span className="arrow"><ArrowIcon /></span></a>
              <a href={inquiryLink(modernization)}>Legacy platform assessment <span className="arrow"><ArrowIcon /></span></a>
              <a href={`mailto:${contactEmail}`}>Other or recruiter enquiry <span className="arrow"><ArrowIcon /></span></a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
