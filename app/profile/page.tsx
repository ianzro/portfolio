import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '../../components/SiteHeader';
import { SiteFooter } from '../../components/SiteFooter';
import { ArrowIcon } from '../../components/ArrowIcon';
import { contactEmail } from '../services/content';

export const metadata: Metadata = {
  title: 'Professional Profile | Ian Magtaas',
  description: 'Principal Web Developer and engineering leader with more than 11 years of software engineering experience, including enterprise platforms and applied AI.',
  alternates: { canonical: '/profile' }
};

const work = [
  ['AI workflows', 'Large tasks from 2–3 weeks to 2–3 days, with specs, agents, and validation.'],
  ['19-site modernisation', 'Major brand changes from 1 month to 1–2 days, plus a Drupal migration.'],
  ['AI content platform', 'Production retrieval, prompt orchestration, and evaluation.'],
  ['Multi-brand architecture', 'Shared domains for international launches and SEO.'],
  ['Analytics', 'Standardised reporting across 12 brands.'],
  ['Platform tooling', 'Commissions, visual regression, and delivery workflows.']
];

const career = [
  ['Sep 2026 — Present', 'Principal Web Developer', 'TP ICAP APAC'],
  ['2023 — Aug 2026', 'Team Lead / Senior Developer', 'Silverspin'],
  ['2019 — 2023', 'Architect', 'Silverspin'],
  ['2017 — 2019', 'Full-Stack Software Engineer', 'Silverspin'],
  ['2015 — 2017', 'Software Developer', 'RareJob Philippines']
];

const tech = ['Lovable', 'Supabase', 'React', 'Next.js', 'PHP', 'Drupal', 'WordPress', 'Go', 'Python', 'APIs', 'Docker', 'Kubernetes', 'AWS', 'Cloudflare', 'MCP'];

export default function Profile() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="profile-section">
        <div className="wrap">
          <Link href="/" className="breadcrumb"><ArrowIcon diagonal={false} /> Home</Link>
          <h1>Ian Magtaas</h1>
          <p className="profile-intro">Principal Web Developer. 11+ years.</p>
          <div className="hero-actions">
            <a className="button" href={`mailto:${contactEmail}?subject=Recruiter%20enquiry`}>Recruiter enquiry <ArrowIcon /></a>
            <a href="https://www.linkedin.com/in/ianzro/" target="_blank" rel="noreferrer" className="quiet-link">LinkedIn <ArrowIcon /></a>
          </div>
          <section className="bento profile-bento" aria-label="Selected work">
            {work.map(([title, desc]) => (
              <article className="card work-card" key={title}>
                <h2>{title}</h2>
                <p>{desc}</p>
              </article>
            ))}
          </section>
          <section className="card career-card">
            <h2>Career</h2>
            <ol className="profile-timeline">
              {career.map(([period, role, company]) => (
                <li key={period}><strong>{role}</strong><p>{company} · {period}</p></li>
              ))}
            </ol>
          </section>
          <section className="tech-row" aria-label="Technical experience">
            {tech.map((item) => <span key={item}>{item}</span>)}
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
