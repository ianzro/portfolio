export const contactEmail = 'ianzro@live.com';

export type Offer = {
  slug: string;
  title: string;
  description: string;
  indexTitle: string;
  indexDescription: string;
  evidence: string;
  deliverable: string;
  proofLine?: string;
  checklist: string[];
  subject: string;
  message: string;
  image: { src: string; alt: string; width: number; height: number };
  photo: { src: string; alt: string; width: number; height: number };
  indexImage?: { src: string; alt: string; width: number; height: number };
};

export const rescue: Offer = {
  slug: 'ai-app-rescue',
  title: "Your app, site, or system is broken, and nobody knows how to fix it.",
  description: "I find the problem and fix it. Half-finished work counts. I don't need to have built it.",
  indexTitle: "Fix what's broken",
  indexDescription: "Broken, half-finished, or nobody left who understands it. I find the problem and fix it.",
  evidence: "I've built internal tools, then had to go back and fix the slow parts and the security holes. I've done the same on systems that were already live.",
  deliverable: 'You get a written review of what is broken and what can stay, plus the order I would fix it. If you want me to do the repairs, we agree that after.',
  proofLine: 'Big tasks went from 2-3 weeks to 2-3 days.',
  checklist: [
    'Can a new customer finish the main task?',
    'Can a signed-in user open someone else\'s records?',
    'When a payment or another step fails, can you see that it failed?',
    'Does the main path work on a phone?',
    'Do you know how to restore a backup?',
    'Can your team run it after I hand it over?'
  ],
  image: { src: '/images/rescue-check.webp', alt: 'Sample check showing a path that fails for customers, next to a written fix order', width: 1600, height: 980 },
  photo: { src: '/images/photo-shop.webp', alt: 'Open shop sign hanging in a storefront window', width: 1600, height: 1067 },
  subject: 'Something is broken',
  message: 'Hi Ian,\n\nSomething we use is broken, half-finished, or nobody knows how to fix it.\n\nLink, if there is one:\nWhat is stuck:\nWho needs to use it:\n\n'
};

export const modernization: Offer = {
  slug: 'legacy-modernization',
  title: 'Your old system is slowing the business down.',
  description: 'I move you onto something newer, a piece at a time, while the business keeps running.',
  indexTitle: 'Modernise old systems',
  indexDescription: 'The old system still runs the business, but every change is slow and risky. I move you off it in steps, without stopping day-to-day work.',
  evidence: 'I moved old parts of a live system onto a newer setup. The work finished on schedule.',
  deliverable: 'You get a written review of what should move and what should stay, and a plan that keeps the live system running. The move itself is optional.',
  checklist: [
    'Which part of the system causes the most trouble?',
    'What has to keep working while it changes?',
    'Do you know where the software and the records live?',
    'Can you restore a backup?',
    'Is there a way to undo a failed update?',
    'Can your team run the system after the move?'
  ],
  image: { src: '/images/legacy-map.webp', alt: 'Sample map moving old pieces onto a newer setup while the parts the business still uses stay working', width: 1600, height: 980 },
  photo: { src: '/images/photo-warehouse.webp', alt: 'Warehouse shelves packed with boxes. The kind of operation an old system is often still running.', width: 1600, height: 1067 },
  indexImage: { src: '/images/photo-warehouse.webp', alt: 'Warehouse shelves packed with boxes. The kind of operation an old system is often still running.', width: 1600, height: 1067 },
  subject: 'Old system review',
  message: 'Hi Ian,\n\nOur old system is slowing the business down.\n\nWhat it is used for:\nWhat is stuck:\nWhat has to keep working:\n\n'
};

