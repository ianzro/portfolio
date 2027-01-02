export const contactEmail = 'ianzro@live.com';

export type Offer = {
  slug: string;
  title: string;
  description: string;
  indexTitle: string;
  indexDescription: string;
  evidence: string;
  outcomes: string[];
  proofLine?: string;
  checklist: string[];
  subject: string;
  message: string;
  image: { src: string; alt: string; width: number; height: number };
};

export const rescue: Offer = {
  slug: 'ai-app-rescue',
  title: "Your app, site, or system is broken, and nobody knows how to fix it.",
  description: "Whatever it is built on, I find the problem and fix it. Half-finished work counts too.",
  indexTitle: "Fix what's broken",
  indexDescription: "Your app, site, or system is broken, half-finished, or nobody knows how to fix it. Whatever it's built on, I'll find the problem and fix it.",
  evidence: "I have built internal tools, then fixed the slow parts and the security holes. I have also checked live systems and driven the serious security fixes.",
  outcomes: [
    'A written review of what is broken and what can stay',
    'A fix plan, in the order I would do the work',
    'The repairs themselves, if you want me to do them'
  ],
  proofLine: 'Big tasks went from 2-3 weeks to 2-3 days.',
  checklist: [
    'Can a new customer finish the main task?',
    'Can a signed-in user open someone else\'s records?',
    'When a payment or another step fails, can you see that it failed?',
    'Does the main path work on a phone?',
    'Do you know how to restore a backup?',
    'Can your team run it after I hand it over?'
  ],
  image: { src: '/images/rescue-check.webp', alt: 'Sample check showing a path that fails for customers, next to a written fix order', width: 1400, height: 820 },
  subject: 'Something is broken',
  message: 'Hi Ian,\n\nSomething we use is broken, half-finished, or nobody knows how to fix it.\n\nLink, if there is one:\nWhat is stuck:\nWho needs to use it:\n\n'
};

export const modernization: Offer = {
  slug: 'legacy-modernization',
  title: 'Your old system is slowing the business down.',
  description: 'I move you onto something modern, step by step, without stopping day-to-day work.',
  indexTitle: 'Modernise old systems',
  indexDescription: 'Your old system is slowing the business down. I move you onto something modern, step by step, without stopping day-to-day work.',
  evidence: 'I moved old parts of a live system onto a newer setup, and the work finished on schedule.',
  outcomes: [
    'A written review of what should move and what should stay',
    'A plan that keeps the live system running while the work happens',
    'The move itself, if you want me to do it'
  ],
  checklist: [
    'Which part of the system causes the most trouble?',
    'What has to keep working while it changes?',
    'Do you know where the software and the records live?',
    'Can you restore a backup?',
    'Is there a way to undo a failed update?',
    'Can your team run the system after the move?'
  ],
  image: { src: '/images/legacy-map.webp', alt: 'Sample map moving old pieces onto a newer setup while the parts the business still uses stay working', width: 1400, height: 820 },
  subject: 'Old system review',
  message: 'Hi Ian,\n\nOur old system is slowing the business down.\n\nWhat it is used for:\nWhat is stuck:\nWhat has to keep working:\n\n'
};

export const generalInquiry = `mailto:${contactEmail}?subject=${encodeURIComponent('Software review')}&body=${encodeURIComponent('Hi Ian,\n\nI want help with some software.\n\nWhat I have (app, site, or system):\nWhat is stuck:\n\n')}`;

export function inquiryLink(offer: Offer) {
  return `mailto:${contactEmail}?subject=${encodeURIComponent(offer.subject)}&body=${encodeURIComponent(offer.message)}`;
}
