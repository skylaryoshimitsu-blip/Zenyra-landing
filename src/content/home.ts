import type { Card, CaseStudy, Cta } from './types';

export const home = {
  hero: {
    eyebrow: 'Sales and operations intelligence',
    headline: 'Decision systems for teams',
    headlineAccent: 'that run on numbers.',
    subhead:
      'Zenyra Intelligence turns your sales, call and operations data into the next right move. Built by a former Medicare agent who lived the problem.',
    primary: { label: 'Get a free revenue audit', to: '/audit' } as Cta,
    secondary: { label: 'Book a call', to: '/book' } as Cta,
    movesTitle: "Today's moves",
    movesTag: 'Example',
    // True facts only; no client numbers.
    stats: [
      { value: '11', label: 'SalesPlates checked on every scored call' },
      { value: '3', label: 'Next moves from one CSV, in seconds' },
      { value: '0', label: 'Files uploaded. Your audit stays in your browser' },
      { value: '4', label: 'Tools live: Board, Call Scorer, Pipeline, Medicare Mastery' },
    ],
    moves: [
      { title: 'Move two dialers to ancillary from 12–3pm ET', note: 'Your best close window this week', tone: 'amber' },
      { title: 'Coach Agent 4 on the benefits review', note: 'Three calls this week lost at the same step', tone: 'violet' },
      { title: 'Restock Site A tomorrow: 9 items low', note: 'Shopping list sent to your phone', tone: 'mint' },
    ] as const,
  },

  router: {
    heading: 'What do you run?',
    // Operators and Services cards point to /book until their pages ship in Phase 2.
    cards: [
      {
        eyebrow: 'Primary',
        title: 'Insurance agencies',
        body: "Medicare, ancillary and life. See who's producing and why, hear what happens on calls, and fill the calendar.",
        cta: { label: 'See insurance →', to: '/insurance' },
      },
      {
        eyebrow: 'Operators',
        title: 'Vending and route businesses',
        body: 'Exact shopping and restock lists, item and machine leaderboards, and reports that come to you.',
        cta: { label: 'Talk to us →', to: '/book' },
      },
      {
        eyebrow: 'Everyone else',
        title: 'Small and mid-size teams',
        body: 'Custom dashboards, workflow automation, websites and content that posts itself.',
        cta: { label: 'Talk to us →', to: '/book' },
      },
    ] as Card[],
  },

  idea: {
    heading: "The screen isn't the product. The decision is.",
    body: 'Any dashboard can show numbers. Zenyra organizes them so the person in charge knows what to do next, and gets told when it matters.',
    steps: [
      { title: 'Capture', body: 'Pull in sales, calls, submissions or machine data from the tools you already use. No double entry.' },
      { title: 'Rank', body: "Leaderboards, week-over-week, best hours, best products. What's working rises, what's leaking shows." },
      { title: 'Act', body: 'Clear next moves and reports pushed to your phone, chat or inbox, on your schedule.' },
    ],
  },

  products: {
    heading: 'Products',
    items: [
      { eyebrow: 'Board', title: 'Sales leaderboard and team performance', body: '' },
      { eyebrow: 'Call Scorer', title: 'Call grading and coaching', body: '' },
      { eyebrow: 'Pipeline', title: 'Prospecting CRM', body: '' },
      {
        eyebrow: 'Medicare Mastery',
        title: 'Licensing prep and new-agent training',
        body: '',
        live: true,
        cta: { label: 'Enroll now →', to: 'https://www.medicaremastery.app/' },
      },
    ] as Card[],
    servicesHeading: 'Or we build it for you',
    services: [
      'Custom platforms',
      'Automation and AI agents',
      'Analytics and insight reports',
      'Websites and platform design',
      'Marketing automation and content',
    ],
  },

  work: {
    heading: 'Work',
    cases: [
      {
        label: 'Medicare telesales floor',
        title: 'Found the product mix and the hours that were leaving money on the table',
        body: 'A live pilot surfaced an underused ancillary line, a midday close window and heavy reliance on one carrier.',
        image: '/shots/board-leaderboard.webp',
        published: true,
      },
      {
        label: 'Rippon Vending',
        title: '6 machines, 3 sites, and the shopping list writes itself',
        body: "Daily insights, item goals and restock lists posted to the owner's phone before every route.",
        credit: 'Jor-el R., owner',
        image: '/shots/vending-items.webp',
        published: true,
      },
      {
        label: 'DRSCC',
        title: 'Website rebuild for a disaster-relief contractor',
        body: 'Moved the company site off a page builder onto a fast custom build, redesigned page by page.',
        credit: 'Clyde O.',
        image: '/shots/drscc-home.webp',
        published: true,
      },
    ] as CaseStudy[],
  },

  founder: {
    quote:
      'I spent five years on the phones selling Medicare. Every tool we used was built for somebody else\'s business. So I started building the ones the floor actually needed.',
    name: 'Tahj "Golden" Williams, founder',
  },

  closing: {
    heading: 'Find out where revenue is leaking. Free.',
    body: 'Drop in one month of submissions as a CSV and see your report instantly: best hours, product mix, concentration risk and your top three moves. Your file never leaves your browser.',
    primary: { label: 'Start my free audit', to: '/audit' } as Cta,
    secondary: { label: 'Book a call', to: '/book' } as Cta,
  },
};
