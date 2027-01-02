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
  title: 'Finish the app.',
  description: 'Stuck before launch? Find the gaps and get it ready.',
  indexTag: 'Unfinished app',
  indexTitle: 'Finish the app.',
  indexDescription: 'Ready for customers.',
  indexAction: 'App rescue',
  outcomes: ['Fix what fails', 'Check sign-in and payments', 'Hand over a launch-ready app'],
  proof: { before: '2–3 weeks', after: '2–3 days', text: 'Large tasks' },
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
  title: 'Update the system.',
  description: 'Slow or hard to change? Keep what works, upgrade the rest.',
  indexTag: 'Existing system',
  indexTitle: 'Update the system.',
  indexDescription: 'Easier to run.',
  indexAction: 'Modernise',
  outcomes: ['Find the weak parts', 'Change without stopping work', 'Leave it easier to run'],
  proof: { before: '1 month', after: '1–2 days', text: '19 sites' },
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
