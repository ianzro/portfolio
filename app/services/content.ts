export const contactEmail = 'ianzro@live.com';

export type Offer = {
  slug: string;
  title: string;
  description: string;
  indexTag: string;
  indexTitle: string;
  indexDescription: string;
  indexAction: string;
  outcomes: string[];
  proof: { before: string; after: string; text: string };
  checklist: string[];
  subject: string;
  message: string;
};

export const rescue: Offer = {
  slug: 'ai-app-rescue',
  title: 'Finish the app you started.',
  description: 'Built an app yourself or with AI, but stuck before launch? I help find what is missing and get it ready for customers.',
  indexTag: 'Unfinished app',
  indexTitle: 'My app isn’t ready yet.',
  indexDescription: 'Make it reliable and ready for customers.',
  indexAction: 'Finish my app',
  outcomes: ['Fix the parts that fail or are incomplete', 'Check sign-in, payments and the steps customers rely on', 'Prepare for launch and show your team how to manage it'],
  proof: { before: '2–3 weeks', after: '2–3 days', text: 'Delivery time for large software tasks in previous engineering work.' },
  checklist: [
    'Can new customers sign in and use the main features?',
    'Can people only access the information they should?',
    'Do payments and other connections work, including errors?',
    'Does the app work on phones and computers?',
    'Are backups, release steps and recovery documented?',
    'Can your team maintain the app after launch?'
  ],
  subject: 'App review — project enquiry',
  message: 'Hi Ian,\n\nI have an app that needs help getting ready for customers.\n\nApp or link (if available):\nWhat is not working or missing:\nIs it live? Who uses it?\nWhat would success look like?\nTarget timeline:\nBudget range (optional):\n\nCould we talk about the next step?\n'
};

export const modernization: Offer = {
  slug: 'legacy-modernization',
  title: 'Update the system you rely on.',
  description: 'If your existing software is slow, hard to change or outdated, I help you work out what to keep and what to upgrade.',
  indexTag: 'Existing system',
  indexTitle: 'My system is slowing us down.',
  indexDescription: 'Make it easier to run and maintain.',
  indexAction: 'Improve my system',
  outcomes: ['Identify outdated or unreliable parts', 'Plan changes around day-to-day operations', 'Leave you with software that is easier to run and maintain'],
  proof: { before: '1 month', after: '1–2 days', text: 'Time for major brand and web changes across 19 sites in previous engineering work.' },
  checklist: [
    'Which parts of the system cause the most trouble?',
    'What absolutely needs to keep working during changes?',
    'Do you know where the software and data live?',
    'Can you safely back up and restore important data?',
    'Is there a plan to test and reverse a failed change?',
    'Can your team manage the updated system?'
  ],
  subject: 'Existing software review — project enquiry',
  message: 'Hi Ian,\n\nI have an existing system that needs an update or repair.\n\nSystem or link (if available):\nWhat is not working or needs to change:\nIs it live? Who uses it?\nWhat would success look like?\nTarget timeline:\nBudget range (optional):\n\nCould we talk about the next step?\n'
};

export const generalInquiry = `mailto:${contactEmail}?subject=${encodeURIComponent('Software project enquiry')}&body=${encodeURIComponent('Hi Ian,\n\nI would like help with a software project.\n\nWhat I have today (app or system):\nWhat is not working or missing:\nWhat would success look like?\nTarget timeline:\nBudget range (optional):\n\nCan we discuss the next step?\n')}`;

export function inquiryLink(offer: Offer) {
  return `mailto:${contactEmail}?subject=${encodeURIComponent(offer.subject)}&body=${encodeURIComponent(offer.message)}`;
}
