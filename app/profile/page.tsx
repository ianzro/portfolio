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
  ['AI-assisted engineering workflows', 'Reduced large-task delivery from around 2–3 weeks to 2–3 days through specifications, agent workflows and automated validation.'],
  ['Enterprise web modernisation', 'Simplified brand management across 19 sites, reducing major changes from about one month to 1–2 days; migrated legacy-hosted components to a modern Drupal estate.'],
  ['AI content automation', 'Architected a production content platform with retrieval, prompt orchestration and evaluation workflows.'],
  ['Multi-brand web architecture', 'Designed shared domain and platform architecture to simplify international launches and SEO configuration.'],
  ['Analytics standardisation', 'Established standardised analytics across 12 brands.'],
  ['Affiliate platform and developer tooling', 'Built commission logic, visual regression tooling and automated delivery workflows.']
];

const career = [
  ['Sep 2026 — Present', 'Principal Web Developer', 'TP ICAP APAC'],
  ['2023 — Aug 2026', 'Team Lead / Senior Developer', 'Silverspin'],
  ['2019 — 2023', 'Architect', 'Silverspin'],
  ['2017 — 2019', 'Full-Stack Software Engineer', 'Silverspin'],
  ['2015 — 2017', 'Software Developer', 'RareJob Philippines']
];

export default function Profile() {
  return <><SiteHeader /><main id="main-content" className="profile-section"><div className="wrap">
    <Link href="/" className="breadcrumb"><ArrowIcon diagonal={false} /> Home</Link>
    <h1>Ian Magtaas</h1>
    <p className="profile-intro">Principal Web Developer and former engineering lead with more than 11 years in software engineering, enterprise platform architecture, applied AI, cloud delivery and technical leadership.</p>
    <div className="hero-actions"><a className="button" href={`mailto:${contactEmail}?subject=Recruiter%20enquiry`}>Recruiter enquiry <ArrowIcon /></a><a href="https://www.linkedin.com/in/ianzro/" target="_blank" rel="noreferrer" className="quiet-link">LinkedIn <ArrowIcon /></a></div>
    <section className="profile-block"><div className="profile-grid">
      <div><h2>Selected professional work</h2><ul className="profile-work-list">{work.map(([title,desc])=><li key={title}><h3>{title}</h3><p>{desc}</p></li>)}</ul></div>
      <div><h2>Career history</h2><ol className="profile-timeline">{career.map(([period,role,company])=><li key={period}><strong>{role}</strong><p>{company} · {period}</p></li>)}</ol>
      <h2 style={{marginTop:30}}>Technical experience</h2><p className="profile-tech">Lovable, Supabase, React, Next.js, PHP, Drupal, WordPress, Go, Python, APIs, Docker, Kubernetes, AWS, Cloudflare, DNS, MCP and AI-assisted engineering.</p></div>
    </div></section>
  </div></main><SiteFooter /></>;
}
