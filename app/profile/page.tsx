import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '../../components/SiteHeader';
import { SiteFooter } from '../../components/SiteFooter';
import { ArrowIcon } from '../../components/ArrowIcon';
import { contactEmail } from '../services/content';

export const metadata: Metadata = {
  title: 'Experience | Ian Magtaas',
  description: 'Ian Magtaas has 12 years building web products end to end.',
  alternates: { canonical: '/profile' }
};

const work = [
  ['Faster delivery', 'Big tasks went from 2-3 weeks to 2-3 days.'],
  ['19 sites', 'Major changes across 19 sites went from about a month to 1-2 days.'],
  ['Publishing for several markets', 'A publishing setup for several markets took lead time from a month to 1-2 days.'],
  ['Repetitive content work', 'AI did the repetitive part, with a person checking the results. Lead time went from a month to under a week.'],
  ['Old system, moved', 'Old parts of a live system moved onto a newer setup, on schedule.'],
  ['Internal tools', 'Built internal tools, then fixed speed and security problems in them.']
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
      <SiteHeader />
      <main id="main-content" className="profile-section">
        <div className="wrap">
          <Link href="/" className="breadcrumb"><ArrowIcon diagonal={false} /> Home</Link>
          <h1>Ian Magtaas</h1>
          <p className="profile-intro">I have 12 years in the industry, building web products end to end. I do the hands-on work myself. I have led teams of up to eight people, and I have worked directly with owners and senior leaders. I am based in Manila.</p>
          <div className="hero-actions">
            <a className="button" href={`mailto:${contactEmail}?subject=Recruiter%20enquiry`}>Recruiter enquiry <ArrowIcon /></a>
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
    </>
  );
}
