import type { PageMeta } from './types';

export const site = {
  name: 'Zenyra Intelligence',
  email: 'team@zenyra.app',
  originLine: 'Built inside Medicare. Built for what actually happens.',
  bookingUrl: 'https://cal.com/zenyra/30min',
  medicareMasteryUrl: 'https://www.medicaremastery.app/',
};

export const meta: Record<'home' | 'insurance' | 'audit' | 'book', PageMeta> = {
  home: {
    title: 'Zenyra Intelligence — Decision systems for teams that run on numbers',
    description:
      'Sales, call and operations data turned into the next right move. Built by a former Medicare agent. Get a free revenue audit.',
  },
  insurance: {
    title: 'Zenyra for Medicare, Ancillary and Life Agencies',
    description:
      "See where revenue leaks in your agency's sales process. Leaderboards, call scoring, prospecting and an instant free audit.",
  },
  audit: {
    title: 'Free Agency Revenue Leak Audit — Zenyra Intelligence',
    description:
      'Drop in a CSV of submissions and see best hours, product mix, carrier concentration and your top three moves instantly.',
  },
  book: {
    title: 'Book a call — Zenyra Intelligence',
    description: 'Pick a time to talk through your agency or operation with Zenyra Intelligence.',
  },
};
