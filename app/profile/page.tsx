import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '../../components/SiteHeader';
import { SiteFooter } from '../../components/SiteFooter';
import { ArrowIcon } from '../../components/ArrowIcon';
import { StickyCta } from '../../components/StickyCta';
import { contactEmail } from '../services/content';

export const metadata: Metadata = {
  title: 'Experience | Ian Magtaas',
  description: 'Ian Magtaas has 12 years building and fixing the software that businesses run on.',
  alternates: { canonical: '/profile' }
};

const work = [
  ['2-3 weeks to 2-3 days', 'Big tasks that used to take weeks now take a few days.'],
  ['19 sites, 1-2 days', 'Major changes across 19 sites went from about a month to 1-2 days.'],
  ['A month to under a week', 'AI did the repetitive part of content work, with a person checking the results.'],
  ['Old system, moved', 'Old parts of a live system moved onto a newer setup, on schedule.']
];

const career = [
  ['Sep 2026 to present', 'Principal web developer'],
  ['2023 to Aug 2026', 'Team lead and senior developer'],
  ['2019 to 2023', 'Architect'],
  ['2017 to 2019', 'Software engineer'],
  ['2015 to 2017', 'Software developer']
];

export default function Profile() {
  return (
    <>
      <SiteHeader assessmentHref={`mailto:${contactEmail}?subject=${encodeURIComponent('Software help')}`} />
      <main id="main-content" className="profile-section">
        <div className="wrap">
          <Link href="/" className="breadcrumb"><ArrowIcon diagonal={false} /> Home</Link>
          <h1>Ian Magtaas</h1>
          <p className="profile-intro">I've spent 12 years building and fixing the software that businesses run on. I do the work myself. I've led teams of up to eight, and I work with owners directly. I'm in Manila.</p>
          <div className="hero-actions">
            <a className="button" href={`mailto:${contactEmail}?subject=${encodeURIComponent('Software help')}`}>Tell me what's stuck <ArrowIcon /></a>
            <a href="https://www.linkedin.com/in/ianzro/" target="_blank" rel="noreferrer" className="quiet-link">LinkedIn <ArrowIcon /></a>
          </div>
          <section className="profile-work" aria-label="Selected work">
            {work.map(([title, desc]) => (
              <article key={title}>
                <h2>{title}</h2>
                <p>{desc}</p>
              </article>
            ))}
          </section>
          <section className="career-card">
            <h2>Career</h2>
            <ol className="profile-timeline">
              {career.map(([period, role]) => (
                <li key={period}><strong>{role}</strong><p>{period}</p></li>
              ))}
            </ol>
          </section>
        </div>
      </main>
      <SiteFooter />
      <StickyCta href={`mailto:${contactEmail}?subject=${encodeURIComponent('Software help')}`} />
    </>
  );
}
