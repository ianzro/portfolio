import type { Metadata } from 'next';
import { SiteHeader } from '../../components/SiteHeader';
import { SiteFooter } from '../../components/SiteFooter';
import { ArrowIcon } from '../../components/ArrowIcon';
import { AppLink } from '../../components/AppLink';
import { OutboundLink } from '../../components/OutboundLink';
import { SectionView } from '../../components/SectionView';
import { StickyCta } from '../../components/StickyCta';
import { TrackedCta } from '../../components/TrackedCta';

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

const tech = [
  ['PHP', 3, true],
  ['JavaScript', 2, false],
  ['microservices', 1, false],
  ['TypeScript', 3, false],
  ['SQL', 2, false],
  ['React', 3, true],
  ['Twig', 1, false],
  ['Next.js', 3, false],
  ['Java', 2, false],
  ['Go', 3, false],
  ['Vue.js', 2, false],
  ['Drupal', 3, false],
  ['Nginx', 1, false],
  ['Python', 3, false],
  ['Laravel', 2, false],
  ['WordPress', 3, false],
  ['Gutenberg', 1, false],
  ['AWS', 3, true],
  ['REST APIs', 2, false],
  ['Docker', 3, false],
  ['Symfony', 2, false],
  ['Kubernetes', 3, true],
  ['system design', 1, false],
  ['PostgreSQL', 2, false],
  ['LLMs', 3, true],
  ['Nuxt', 2, false],
  ['RAG', 3, false],
  ['Playwright', 2, false],
  ['MCP', 1, false],
  ['OpenAI APIs', 2, false],
  ['GitLab CI/CD', 2, false],
  ['MySQL', 2, false],
  ['Cloudflare', 2, false],
  ['Supabase', 1, false],
  ['OpenShift', 1, false],
  ['LangGraph', 1, false],
  ['vector search', 1, false],
  ['Argo CD', 1, false],
  ['LangChain', 1, false],
  ['Kustomize', 1, false],
  ['LiteLLM', 1, false],
  ['Skaffold', 1, false],
  ['microfrontends', 1, false],
  ['agent harnesses', 1, false],
  ['Snowplow', 1, false],
  ['Lovable', 1, false],
  ['Yii', 1, false],
  ['jQuery', 1, false]
] as const;

export default function Profile() {
  return (
    <>
      <SiteHeader assessmentHref="/#contact" />
      <main id="main-content" className="profile-section">
        <div className="wrap">
          <AppLink href="/" className="breadcrumb"><ArrowIcon diagonal={false} /> Home</AppLink>
          <SectionView name="profile_intro">
            <h1>Ian Magtaas</h1>
            <p className="profile-intro">I do the work myself. I've led teams of up to eight, and I work with owners directly. I'm in Manila.</p>
            <div className="hero-actions">
              <TrackedCta className="button" href="/#contact" location="profile">Tell me what's stuck <ArrowIcon /></TrackedCta>
              <OutboundLink href="https://www.linkedin.com/in/ianzro/" className="quiet-link">LinkedIn <ArrowIcon /></OutboundLink>
            </div>
          </SectionView>
          <SectionView name="profile_work" className="profile-work" aria-label="Selected work">
            {work.map(([title, desc]) => (
              <article className="proof-card" key={title}>
                <h2>{title}</h2>
                <p>{desc}</p>
              </article>
            ))}
          </SectionView>
          <SectionView name="profile_stack">
            <p className="tech-copy">I've spent 12 years across many kinds of technologies. The full details are in my CV.</p>
            <div className="tech-map" aria-label="Technologies">
              {tech.map(([name, weight, mark]) => (
                <span key={name} className={`w${weight}${mark ? ' mark' : ''}`}>{name}</span>
              ))}
            </div>
          </SectionView>
        </div>
      </main>
      <SiteFooter />
      <StickyCta href="/#contact" />
    </>
  );
}
