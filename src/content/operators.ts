import type { Cta } from './types';

export const operators = {
  hero: {
    eyebrow: 'For vending and route operators',
    headline: 'Know exactly what to buy,',
    headlineAccent: "what to load, and what's selling.",
    subhead:
      "Zenyra reads your machine sales and sends you the shopping list, the restock list and the day's numbers. No typing sales in by hand.",
    primary: { label: 'Book a call', to: '/book' } as Cta,
    secondary: { label: 'See the Rippon Vending story', to: '/work' } as Cta,
  },

  features: {
    heading: "What your machine app doesn't tell you",
    items: [
      { title: 'Exact shopping list', body: "Only what's out or low, minus what's already at home. Sent before you shop." },
      { title: 'Tote list per route', body: 'What goes in each tote for each site, the night before the run.' },
      { title: 'Leaderboards and goals', body: 'Machines, items and sites ranked against monthly goals, by day, week and month.' },
      { title: 'Ask it anything', body: '"What sold best at Site B this week?" Answered from your real numbers, in chat.' },
      { title: 'Trends and baskets', body: 'Best hours, items bought together, and slow sellers worth swapping out.' },
      { title: 'End-of-day digest', body: "Once sales die down, the day's numbers and next moves land on your phone." },
    ],
  },

  story: {
    label: 'Case study · Rippon Vending',
    heading: 'From guessing at the store to an exact list every week',
    body: [
      'Six machines across three sites, restocked by the owner.',
      "Zenyra syncs sales every hour, posts the Monday shopping list and each route's tote list to the team chat automatically, and answers questions from the real numbers.",
    ],
    credit: 'Jor-el R., owner',
    images: [
      { src: '/shots/vending-items.webp', alt: 'Item leaderboard against monthly goals (sales figures blurred)' },
      { src: '/shots/vending-discord.webp', alt: 'Shopping list posted to the team chat' },
    ],
  },

  notVending: {
    heading: 'Not vending?',
    body: 'The same system works for any route, fleet or crew: field service, delivery, cleaning, pest control. If your day runs on stock, stops and numbers, we can build it around you.',
    cta: { label: 'See custom builds', to: '/services' } as Cta,
  },

  closing: {
    heading: 'See what your machine data could tell you.',
    body: "30 minutes, your sales export, and a straight answer on what's worth building.",
    primary: { label: 'Book a call', to: '/book' } as Cta,
  },
};
