export const contactEmail = 'ianzro@live.com';

export type Offer = {
  slug: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  fit: string[];
  deliverables: { title: string; text: string }[];
  proof: { metric: string; text: string };
  checklist: { title: string; text: string }[];
  checklistTitle: string;
  subject: string;
  message: string;
};

export const rescue: Offer = {
  slug: 'ai-app-rescue',
  tag: 'AI app rescue & launch readiness',
  title: 'Finish and launch the app you already built.',
  subtitle: 'Your prototype works. Let’s make it ready for real users.',
  description: 'I audit and finish AI-built apps on Lovable, React, Next.js and Supabase. We identify the highest-risk gaps, then agree on a launch-ready scope without rebuilding what works.',
  fit: [
    'Your prototype works, but key user journeys are incomplete or inconsistent.',
    'Auth, data permissions, integrations or deployment block launch.',
    'You need a technical owner to plan fixes and hand over maintainable code.'
  ],
  deliverables: [
    { title: 'Launch-readiness audit', text: 'A prioritised findings register covering architecture, core flows, integrations, auth and data permissions, dependencies, and deployment.' },
    { title: 'Rescue and completion sprint', text: 'An agreed set of fixes and remaining features, with end-to-end checks on the journeys that matter most.' },
    { title: 'Deployment and handover', text: 'A release checklist, environment and rollback notes, and documentation for your team to maintain the system.' }
  ],
  proof: { metric: '2–3 weeks → 2–3 days', text: 'Reduced delivery time for large engineering tasks with structured AI-assisted workflows, automated testing and contract validation.' },
  checklistTitle: 'A quick launch-readiness checklist',
  checklist: [
    { title: 'Core journeys', text: 'New and existing users can complete the main workflow, including errors and recovery.' },
    { title: 'Auth and permissions', text: 'Users cannot see or change data outside their role; server-side rules are exercised.' },
    { title: 'Integrations', text: 'API failures, timeouts and retries are handled; private keys stay on the server.' },
    { title: 'Testing', text: 'Key journeys are covered by repeatable checks on desktop and mobile.' },
    { title: 'Production configuration', text: 'Environment variables, migrations, logs and monitoring are documented.' },
    { title: 'Release and recovery', text: 'The deployment process, backups and rollback plan are understood.' }
  ],
  subject: 'AI app rescue — project enquiry',
  message: 'Hi Ian,\n\nI have an AI-built application that needs an engineering audit or launch support.\n\nApp / demo link (if available):\nCurrent stack or builder:\nStage / live users (if any):\nWhat is blocking launch:\nTarget timeline:\nBudget range (optional):\n\nCould we discuss the next step?\n'
};

export const modernization: Offer = {
  slug: 'legacy-modernization',
  tag: 'Legacy web modernisation',
  title: 'Modernise the system your business relies on.',
  subtitle: 'Keep the parts that work. Replace the parts that hold you back.',
  description: 'I modernise Drupal, PHP and CMS platforms, integrations, hosting and DNS. We assess dependencies and risks, then agree on a phased migration that protects critical workflows.',
  fit: [
    'Your CMS or PHP application depends on outdated components or hosting.',
    'Releases are slow, upgrades risky, or deployment depends on manual steps.',
    'You need to migrate a component, web estate or hosting setup without disruption.'
  ],
  deliverables: [
    { title: 'Modernisation assessment', text: 'Inventory of components and dependencies, upgrade blockers, operational risks and practical migration options.' },
    { title: 'Phased migration plan', text: 'An agreed scope, target architecture, validation steps, milestones and rollback considerations.' },
    { title: 'Implementation and handover', text: 'Component upgrades or migrations with regression checks, deployment notes and maintainable documentation.' }
  ],
  proof: { metric: '1 month → 1–2 days', text: 'Accelerated large brand and web changes across a 19-site estate by simplifying shared platform management.' },
  checklistTitle: 'A quick migration-readiness checklist',
  checklist: [
    { title: 'Inventory', text: 'Identify dependencies, runtimes, hosting, domains and critical data flows.' },
    { title: 'Risk and value', text: 'Distinguish unsupported or high-risk components from working systems worth keeping.' },
    { title: 'Compatibility', text: 'Validate target versions, data mappings, integrations and deployment requirements.' },
    { title: 'Regression baselines', text: 'Record critical journeys, accessibility, performance and operational checks.' },
    { title: 'Cutover', text: 'Document sequencing, backups, DNS and recovery options.' },
    { title: 'Ownership', text: 'Make sure the receiving team understands the updated system and runbooks.' }
  ],
  subject: 'Legacy platform modernisation — project enquiry',
  message: 'Hi Ian,\n\nI have an existing web system or component that needs modernising.\n\nCurrent platform and hosting:\nStage / live users (if any):\nWhat needs to change:\nBusiness-critical journeys / constraints:\nTarget timeline:\nBudget range (optional):\n\nCould we discuss the next step?\n'
};

export function inquiryLink(offer: Offer) {
  return `mailto:${contactEmail}?subject=${encodeURIComponent(offer.subject)}&body=${encodeURIComponent(offer.message)}`;
}
