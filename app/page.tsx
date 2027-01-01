import Image from 'next/image';
import Link from 'next/link';
import { SiteHeader } from '../components/SiteHeader';
import { PageSpotlight } from '../components/PageSpotlight';
import { Reveal } from '../components/Reveal';
import { Spotlight } from '../components/Spotlight';

const projects = [
  {
    id: '01',
    label: 'AI / Platform',
    title: 'AI Content Automation Platform',
    meta: 'Python · OpenAI APIs · React · Next.js · Supabase',
    summary: 'Architected an AI-driven content generation platform with retrieval workflows, vector stores, prompt orchestration, and evaluation loops.'
  },
  {
    id: '02',
    label: 'Architecture',
    title: 'Global Multi-Brand Platform Architecture',
    meta: 'WordPress · Gutenberg · PHP · Platform Design',
    summary: 'Designed scalable domain and platform architecture for multi-market launches while reducing operational and SEO configuration complexity.'
  },
  {
    id: '03',
    label: 'Analytics',
    title: 'Snowplow Analytics Standardization',
    meta: 'Snowplow · Event Instrumentation · Observability',
    summary: 'Led platform-wide tracking standardization, replacing fragmented instrumentation with a unified, scalable analytics foundation.'
  },
  {
    id: '04',
    label: 'Engineering',
    title: 'Affiliate Platform & Developer Tooling',
    meta: 'Go · Vue.js · CI/CD · Automation',
    summary: 'Built affiliate growth mechanics, commission logic, visual regression tooling, and automation that improved release safety.'
  }
];

const stack = [
  ['Languages', 'Python', 'Java / Spring Boot', 'Go', 'PHP', 'TypeScript', 'SQL'],
  ['Backend & Platform', 'Distributed Systems', 'Microservices', 'REST APIs', 'Docker', 'Kubernetes', 'AWS'],
  ['AI / Automation', 'Lovable', 'Supabase', 'LLM Apps', 'OpenAI APIs', 'RAG', 'MCP', 'Evaluation'],
  ['Frontend & CMS', 'React', 'Next.js', 'Vue.js', 'WordPress / Gutenberg', 'Drupal', 'Playwright', 'Cloudflare', 'DNS']
];

const timeline = [
  ['Sep 2026 — Present', 'Principal Web Developer', 'TP ICAP APAC'],
  ['2023 — Aug 2026', 'Team Lead / Senior Developer', 'Silverspin'],
  ['2019 — 2023', 'Architect', 'Silverspin'],
  ['2017 — 2019', 'Full-Stack Software Engineer', 'Silverspin'],
  ['2015 — 2017', 'Software Developer', 'RareJob Philippines']
];

export default function Page() {
  return (
    <PageSpotlight>
    <main className="min-h-screen bg-bg text-text">
      <div className="grid-bg">
        <SiteHeader />
        <section className="mx-auto max-w-6xl px-5 pb-14 pt-9 sm:px-6 lg:pb-20 lg:pt-16">
          <div className="grid gap-8 md:grid-cols-[1.3fr_0.7fr] md:items-center lg:gap-14">
            <div>
              <div className="flex items-center gap-3">
                <Image src="/images/ian.png" alt="" height={48} width={48} className="h-12 w-12 rounded-full border border-line object-cover md:hidden" />
                <div>
                  <p className="text-sm font-semibold text-text">Ian Magtaas</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">Independent engineering support</p>
                </div>
              </div>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl lg:text-7xl">From almost working to <span className="text-accent">production-ready.</span></h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">I help founders and teams audit, finish and launch AI-built apps, or modernise legacy web systems that still need to run reliably.</p>
              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
                <Link className="cta-primary rounded-full bg-accent px-5 py-3 text-sm font-semibold text-black transition hover:scale-[1.02]" href="/services/ai-app-rescue">Finish &amp; launch an AI app ↗</Link>
                <Link className="rounded-full border border-line px-5 py-3 text-sm text-text transition hover:border-accent/50 hover:text-accent" href="/services/legacy-modernization">Modernise a legacy platform ↗</Link>
              </div>
              <Link href="#work" className="mt-5 inline-block text-sm text-muted underline underline-offset-4">Looking for my engineering portfolio? See my work.</Link>
            </div>
            <div className="hidden w-full md:flex md:justify-end">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[365px] overflow-hidden rounded-[2rem] border border-line bg-panel shadow-glow">
                <Image src="/images/ian.png" alt="Ian Magtaas portrait" fill priority sizes="(max-width: 1024px) 40vw, 365px" className="object-cover object-center" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-6 pb-6 pt-16">
                  <p className="text-lg font-semibold text-white">Hands-on engineer &amp; technical lead</p>
                  <p className="mt-1 text-sm text-white/80">Manila, Philippines · Remote collaboration</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              ['11+ years', 'Software engineering'],
              ['2–3 days', 'Large-task delivery, down from 2–3 weeks'],
              ['19 sites', 'Shared brand management'],
              ['12 brands', 'Standardised analytics']
            ].map(([metric, caption]) => (
              <div key={metric} className="rounded-2xl border border-line bg-panel/70 p-4 backdrop-blur sm:p-5">
                <p className="text-xl font-semibold tracking-tight text-text sm:text-2xl">{metric}</p>
                <p className="mt-1 text-xs leading-5 text-muted sm:text-sm">{caption}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section id="services" className="scroll-mt-6">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 md:py-20">
          <p className="text-xs uppercase tracking-[0.25em] text-accent">Services</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-5xl">Which problem are you solving?</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <article className="flex flex-col rounded-3xl border border-accent/30 bg-panel p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">01 · AI app rescue</p>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">You built the prototype. Let’s get it ready for launch.</h3>
              <p className="mt-4 flex-1 leading-7 text-muted">For Lovable, Supabase, React and Next.js apps with rough edges, broken integrations, security gaps or unfinished flows. Keep what works, identify risks, and agree on the work needed to ship.</p>
              <ul className="mt-5 space-y-2 text-sm text-muted"><li>✓ Code and launch-readiness audit</li><li>✓ Priority fixes, permissions and core-flow tests</li><li>✓ Deployment and documented handover</li></ul>
              <Link href="/services/ai-app-rescue" className="cta-primary mt-8 w-fit rounded-full bg-accent px-5 py-3 text-sm font-semibold text-black">Explore AI app rescue ↗</Link>
            </article>
            <article className="flex flex-col rounded-3xl border border-line bg-panel p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">02 · Legacy modernisation</p>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">Modernise the platform your business depends on.</h3>
              <p className="mt-4 flex-1 leading-7 text-muted">For Drupal, PHP and CMS estates, outdated integrations or fragile hosting and DNS setups. Map the dependencies, choose the right migration path, and validate critical journeys.</p>
              <ul className="mt-5 space-y-2 text-sm text-muted"><li>✓ Dependency and infrastructure assessment</li><li>✓ Phased upgrade or migration plan</li><li>✓ Regression testing and handover</li></ul>
              <Link href="/services/legacy-modernization" className="mt-8 w-fit rounded-full border border-line px-5 py-3 text-sm font-semibold text-text hover:border-accent/50">Explore modernisation ↗</Link>
            </article>
          </div>
          <div className="mt-6 rounded-2xl border border-line bg-panel/50 p-5 text-sm leading-7 text-muted">
            <strong className="text-text">Audit first, implementation second.</strong> I assess the existing system before we agree on fixes or a migration scope. The aim is to make the next decision clear, not sell you a rewrite by default.
          </div>
        </div>
      </section>

      <section id="work">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal className="flex items-end justify-between gap-6 border-b border-line pb-6">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-muted">Work</p>
              <h2 className="mt-3 text-3xl font-semibold md:text-5xl">Selected engineering work.</h2>
            </div>
            <p className="hidden max-w-md text-sm text-muted md:block">Production systems spanning AI automation, acquisition platforms, analytics instrumentation, and developer tooling.</p>
          </Reveal>
          <div className="mt-8 grid gap-4">
            {projects.map((project, index) => (
              <Reveal key={project.id} delay={index * 80}>
              <Spotlight className="rounded-3xl">
              <article className="group rounded-3xl border border-line bg-panel/90 p-6 shadow-glow backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-accent/30">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-muted">{project.id} · {project.label}</p>
                    <h3 className="mt-2 text-2xl font-medium transition group-hover:text-accent">{project.title}</h3>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">{project.summary}</p>
                  </div>
                  <p className="text-sm text-muted">{project.meta}</p>
                </div>
              </article>
              </Spotlight>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="stack" className="section-grid">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <Reveal className="">
            <p className="text-sm uppercase tracking-[0.3em] text-muted">Stack</p>
            <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2 className="text-3xl font-semibold md:text-5xl">Tools I’ve built with.</h2>
              <p className="max-w-md text-sm leading-6 text-muted">Not a wishlist — the stack behind shipped systems, platforms, and automation.</p>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
              {stack.map(([category, ...items], index) => (
                <Reveal key={category} delay={index * 80}>
                  <Spotlight className="rounded-3xl h-full">
                  <div className="h-full rounded-3xl border border-line bg-panel/90 p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-accent/30">
                    <p className="text-xs uppercase tracking-[0.25em] text-muted">{category}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {items.map((item) => <span key={item} className="rounded-full border border-line px-3 py-1 text-sm text-muted">{item}</span>)}
                    </div>
                  </div>
                  </Spotlight>
                </Reveal>
              ))}
          </div>
        </div>
      </section>

      <section id="about">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <Spotlight className="rounded-3xl h-full">
              <div className="h-full rounded-3xl border border-line bg-panel/90 p-6 backdrop-blur md:p-10">
                <p className="text-sm uppercase tracking-[0.3em] text-muted">About</p>
                <h2 className="mt-3 text-3xl font-semibold">Hands-on engineering, from discovery to delivery.</h2>
                <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">Principal Web Developer and software architect with more than 11 years of hands-on experience. I work across full-stack engineering, platform architecture, applied AI, security and cloud delivery, partnering with engineers and business stakeholders from discovery through implementation.</p>
              </div>
              </Spotlight>
            </Reveal>
            <Reveal delay={120}>
              <Spotlight className="rounded-3xl h-full">
              <div className="h-full rounded-3xl border border-line bg-panel/90 p-6 backdrop-blur md:p-8">
                <p className="text-sm uppercase tracking-[0.3em] text-muted">Timeline</p>
                <div className="mt-5 space-y-5">
                  {timeline.map(([period, role, company]) => (
                    <div key={`${period}-${role}`} className="border-l border-line pl-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-muted">{period}</p>
                      <p className="mt-1 font-medium">{role}</p>
                      <p className="text-sm text-muted">{company}</p>
                    </div>
                  ))}
                </div>
              </div>
              </Spotlight>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="contact" className="section-grid">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <Reveal>
          <Spotlight className="rounded-3xl">
          <div className="flex flex-col gap-6 rounded-3xl border border-line bg-panel/90 p-6 backdrop-blur md:flex-row md:items-end md:justify-between md:p-10">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-muted">Contact</p>
              <h2 className="mt-3 text-3xl font-semibold md:text-5xl">Have a project or an engineering opportunity?</h2>
              <p className="mt-4 text-muted">Manila, Philippines · Open to remote collaboration</p>
              <p className="mt-3 text-sm leading-6 text-muted">For a project, select the relevant service above. For recruitment or general enquiries, email <a href="mailto:ianzro@live.com" className="underline">ianzro@live.com</a> or connect on LinkedIn.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a className="cta-primary w-fit rounded-full bg-accent px-6 py-3 text-sm font-semibold text-black transition hover:scale-[1.02]" href="mailto:ianzro@live.com?subject=Engineering%20enquiry">Email Ian ↗</a>
              <a
                className="inline-flex w-fit items-center gap-2 rounded-full border border-line px-5 py-3 text-sm text-text transition hover:border-accent/50 hover:text-accent"
                href="https://www.linkedin.com/in/ianzro/"
                target="_blank"
                rel="noreferrer"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A1.97 1.97 0 0 0 3.28 4.97c0 1.08.88 1.94 1.95 1.94h.02a1.95 1.95 0 1 0 0-3.9ZM20 12.88c0-3.45-1.84-5.05-4.3-5.05-1.98 0-2.87 1.09-3.37 1.85V8.5H8.95c.04.78 0 11.5 0 11.5h3.38v-6.42c0-.34.02-.67.12-.91.27-.67.88-1.36 1.9-1.36 1.34 0 1.88 1.02 1.88 2.52V20H20v-7.12Z" />
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
          </Spotlight>
          </Reveal>
        </div>
      </section>
    </main>
    </PageSpotlight>
  );
}
