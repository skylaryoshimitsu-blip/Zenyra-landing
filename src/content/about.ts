import type { Cta } from './types';

export const about = {
  hero: {
    eyebrow: 'About',
    headline: 'Built inside Medicare.',
    headlineAccent: 'Built for what actually happens.',
  },

  // Founder story, written in Tahj's voice. Edit freely.
  story: [
    "I'm Tahj Williams. I spent nine years on the phones selling Medicare.",
    'Every tool we used was built for somebody else\'s business: generic CRMs, spreadsheets, dashboards nobody opened. So I started building the ones the floor actually needed. A leaderboard agents check between calls. A scorer that grades calls the way a good manager would. A queue that tells you who to call next.',
    'Zenyra Intelligence is the result. The screens matter less than the decisions behind them: what to change this week, who to coach today, what to restock tomorrow.',
  ],
  name: 'Tahj "Golden" Williams, founder',

  principles: {
    heading: 'What we believe',
    items: [
      { title: 'Built from the inside', body: 'Every product starts from how the work is actually done, not how a vendor imagines it.' },
      { title: 'Decisions over dashboards', body: 'A screen is only worth having if it tells someone what to do next.' },
      { title: 'Your data stays yours', body: "Your numbers are used for your reports and nothing else. The free audit doesn't even upload your file." },
    ],
  },

  closing: {
    heading: "Let's talk about your floor.",
    body: '30 minutes, no pitch deck. Just what you run and what we would build first.',
    primary: { label: 'Book a call', to: '/book' } as Cta,
  },
};
